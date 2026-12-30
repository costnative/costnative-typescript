// Writes src/schema.ts from the OpenAPI document: node scripts/generate-schema.mjs <spec> <output>.
// openapi-typescript's Node API rather than its CLI, because only the API takes a transform, and the
// CLI types a `format: binary` string as `string`, a type the multipart upload cannot be sent as.
// It becomes a File rather than a Blob: a part goes up under its file's name, which the upload
// endpoint checks by extension, and a nameless Blob would go up as "blob", which it refuses.
// An `x-extensible-enum`, which openapi-typescript passes over, becomes its values or any other
// string: an editor completes them, and a value the API adds later still type-checks.
// The document is trimmed first: an operation marked `x-internal` is for Costnative itself, and a
// workspace the client fills in (OPERATIONS in src/contract.ts) is one a call may leave out. The examples
// are for the reference, and each would stand in the published types as a comment of a whole body.
import { readFile, writeFile } from "node:fs/promises";

import openapiTS, { COMMENT_HEADER, astToString } from "openapi-typescript";
import ts from "typescript";

const [spec, output] = process.argv.slice(2);
if (!spec || !output || process.argv.length !== 4) {
  console.error("usage: node scripts/generate-schema.mjs <spec> <output>");
  process.exit(2);
}

const FILE = ts.factory.createTypeReferenceNode(ts.factory.createIdentifier("File"));
const NULL = ts.factory.createLiteralTypeNode(ts.factory.createNull());
// string & {}, which a union with string literals keeps apart from them; a bare string would absorb them.
const ANY_OTHER_STRING = ts.factory.createParenthesizedType(
  ts.factory.createIntersectionTypeNode([
    ts.factory.createKeywordTypeNode(ts.SyntaxKind.StringKeyword),
    ts.factory.createTypeLiteralNode([]),
  ]),
);

const document = JSON.parse(await readFile(spec, "utf8"));
const VERBS = ["get", "put", "post", "patch", "delete"];
const WORKSPACE = "workspaceId";
const LEFT_OUT = "Left out, ";
const FROM_CLIENT = "Left out, it is the client's `workspaceId`";

const pointer = (ref) => ref.slice(2).split("/").map((part) => part.replaceAll("~1", "/").replaceAll("~0", "~"));
const resolved = (node) => (node?.$ref ? resolved(pointer(node.$ref).reduce((at, part) => at[part], document)) : node);
const withoutExample = ({ example, ...media }) => media;
// The workspace the client fills in comes before what the API does with none at all.
const withDefault = (text = "") =>
  text.includes(LEFT_OUT)
    ? text.replace(LEFT_OUT, () => `${FROM_CLIENT}, and without one `)
    : `${text} ${FROM_CLIENT}.`.trim();
const describe = (node) => ({ ...node, description: withDefault(node.description) });

for (const [path, item] of Object.entries(document.paths)) {
  for (const verb of VERBS.filter((name) => item[name])) {
    const operation = item[verb];
    if (operation["x-internal"]) {
      delete item[verb];
      continue;
    }
    operation.parameters = operation.parameters?.map((parameter) => {
      const node = resolved(parameter);
      const filled = node.in === "query" && node.name === WORKSPACE && (node.required || !path.includes("{"));
      return filled ? { ...describe(node), required: false } : parameter;
    });
    const content = resolved(operation.requestBody)?.content;
    if (content?.["application/json"]) {
      // A body that can also be sent another way is sent as JSON, the one form its type describes.
      operation.requestBody = { ...resolved(operation.requestBody), content: { "application/json": content["application/json"] } };
    }
    for (const sent of [operation.requestBody, ...Object.values(operation.responses ?? {})]) {
      for (const [type, media] of Object.entries(sent?.content ?? {})) {
        sent.content[type] = withoutExample(media);
      }
    }
    const body = resolved(content?.["application/json"]?.schema);
    if (body?.required?.includes(WORKSPACE)) {
      body.required = body.required.filter((name) => name !== WORKSPACE);
      body.properties[WORKSPACE] = describe(body.properties[WORKSPACE]);
    }
  }
  if (!VERBS.some((name) => item[name])) {
    delete document.paths[path];
  }
}

// What only a left out operation names would stand in the types with nothing to use it for.
const used = new Set();
const follow = (node) => {
  if (typeof node !== "object" || node === null) {
    return;
  }
  if (typeof node.$ref === "string" && !used.has(node.$ref)) {
    used.add(node.$ref);
    follow(resolved(node));
  }
  Object.values(node).forEach(follow);
};
follow(document.paths);
for (const [kind, named] of Object.entries(document.components ?? {})) {
  for (const name of Object.keys(named)) {
    if (kind !== "securitySchemes" && !used.has(`#/components/${kind}/${name}`)) {
      delete named[name];
    }
  }
}

const ast = await openapiTS(document, {
  // A request property with a default stays optional: the API applies it, and openapi-typescript
  // otherwise types every property with a default as one the caller must send.
  defaultNonNullable: false,
  transform(schemaObject) {
    if (schemaObject.format === "binary") {
      return schemaObject.nullable ? ts.factory.createUnionTypeNode([FILE, NULL]) : FILE;
    }
    const known = schemaObject["x-extensible-enum"];
    if (known) {
      const values = known.map((value) => ts.factory.createLiteralTypeNode(ts.factory.createStringLiteral(value)));
      return ts.factory.createUnionTypeNode([...values, ANY_OTHER_STRING, ...(schemaObject.nullable ? [NULL] : [])]);
    }
    return undefined;
  },
});
await writeFile(output, `${COMMENT_HEADER}${astToString(ast)}`, "utf8");
