import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import ts from "typescript";

// The names programs are written against, one a line: a release only adds to them. The contract's own
// types stand behind `components`, `operations` and `paths`, which the generated schema.ts declares.
const LOCK = fileURLToPath(new URL("./exports.txt", import.meta.url));
const PACKAGE_ROOT = fileURLToPath(new URL("../", import.meta.url));
const GENERATED = "schema.ts";
const WRITE = "--write";
const ACCEPT_BREAKING = "--accept-breaking";
const WRITE_COMMAND = `node test/exports.test.ts ${WRITE}`;

/** Each entry point of package.json that is a module, by the source file it is built from. */
function entryPoints(): [name: string, source: string][] {
  const manifest = JSON.parse(readFileSync(`${PACKAGE_ROOT}package.json`, "utf8")) as {
    exports: Record<string, string | { types: string }>;
  };
  return Object.entries(manifest.exports).flatMap(([name, target]) =>
    typeof target === "string"
      ? []
      : [[name, `${PACKAGE_ROOT}${target.types.replace("./dist/", "src/").replace(/\.d\.ts$/, ".ts")}`]],
  );
}

/** A member's name. The compiler numbers a symbol such as Symbol.asyncIterator anew in each program. */
const named = ({ name }: ts.Symbol) => name.replace(/^__@(\w+)@\d+$/, "[$1]");

/** Every exported name, and each public member of a class or an interface this package writes as Name.member. */
function exported(): string[] {
  const entries = entryPoints();
  const config = ts.readConfigFile(`${PACKAGE_ROOT}tsconfig.json`, (path) => ts.sys.readFile(path));
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, PACKAGE_ROOT);
  const program = ts.createProgram(entries.map(([, source]) => source), options);
  const checker = program.getTypeChecker();
  const isOwn = (symbol: ts.Symbol) =>
    (symbol.declarations ?? []).some((declaration) => {
      const file = declaration.getSourceFile().fileName;
      return file.startsWith(`${PACKAGE_ROOT}src/`) && !file.endsWith(`/${GENERATED}`);
    });
  const isPublic = (symbol: ts.Symbol) =>
    !(symbol.declarations ?? []).some(
      (declaration) =>
        ts.getCombinedModifierFlags(declaration) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected) ||
        ts.isPrivateIdentifier(ts.getNameOfDeclaration(declaration) ?? declaration),
    );
  const names = new Set<string>();
  for (const [entry, source] of entries) {
    const file = program.getSourceFile(source);
    const module = file && checker.getSymbolAtLocation(file);
    assert.ok(module, `${source} is no module`);
    for (const alias of checker.getExportsOfModule(module)) {
      const symbol = alias.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(alias) : alias;
      const name = entry === "." ? alias.name : `${entry}:${alias.name}`;
      names.add(name);
      if (!isOwn(symbol)) {
        continue;
      }
      if (symbol.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)) {
        for (const member of checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol))) {
          if (isOwn(member) && isPublic(member)) {
            names.add(`${name}.${named(member)}`);
            // A resource of the client, whose calls are what a program is written against.
            const type = checker.getTypeOfSymbol(member);
            if (symbol.flags & ts.SymbolFlags.Class && type.symbol?.flags & ts.SymbolFlags.Class) {
              for (const call of checker.getPropertiesOfType(type).filter((each) => isOwn(each) && isPublic(each))) {
                names.add(`${name}.${named(member)}.${named(call)}`);
              }
            }
          }
        }
      }
      if (symbol.flags & ts.SymbolFlags.Class) {
        for (const member of checker.getPropertiesOfType(checker.getTypeOfSymbol(symbol))) {
          if (isOwn(member) && isPublic(member) && member.name !== "prototype") {
            names.add(`${name}.${named(member)}`);
          }
        }
      }
    }
  }
  return [...names].sort();
}

function changes(locked: string[], now: string[]): { gone: string[]; added: string[] } {
  return { gone: locked.filter((name) => !now.includes(name)), added: now.filter((name) => !locked.includes(name)) };
}

const recorded = () => (existsSync(LOCK) ? readFileSync(LOCK, "utf8").split("\n").filter((line) => line !== "") : []);

if (process.argv.includes(WRITE)) {
  const now = exported();
  const { gone } = changes(recorded(), now);
  if (gone.length > 0 && !process.argv.includes(ACCEPT_BREAKING)) {
    console.error(`${gone.join("\n")}\nthese names are gone; to record that too, add ${ACCEPT_BREAKING}`);
    process.exitCode = 1;
  } else {
    writeFileSync(LOCK, `${now.join("\n")}\n`);
  }
} else {
  describe("the exported names", () => {
    it("are the recorded ones", () => {
      const { gone, added } = changes(recorded(), exported());
      assert.deepEqual(gone, [], "breaks programs written against the released package: these names are gone");
      assert.deepEqual(added, [], `not in test/exports.txt: run ${WRITE_COMMAND}`);
    });

    it("are read with their members", () => {
      const now = exported();
      for (const name of ["Costnative", "paths", "Costnative.folders.get", "Folder", "List.[asyncIterator]", "ClientOptions.apiToken", "CostnativeError.status", "WebhookEvent.data"]) {
        assert.ok(now.includes(name), name);
      }
    });

    it("tell a lost name from a new one", () => {
      assert.deepEqual(changes(["a", "b"], ["a", "c"]), { gone: ["b"], added: ["c"] });
    });
  });
}
