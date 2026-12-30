// Generated from the Public API document. Do not edit.

import { PathClient } from "./client.ts";
import { type CreateOptions, type List, type Query, type RequestOptions, type VersionOptions, type Versioned, Resource } from "./resource.ts";
import type { components } from "./schema.ts";

export type AiUsageItemRequest = components["schemas"]["AiUsageItemRequest"];
export type AiUsageMetricQuery = components["schemas"]["AiUsageMetricQuery"];
export type AiUsageMetricQueryRequest = components["schemas"]["AiUsageMetricQueryRequest"];
export type AiUsageMetrics = components["schemas"]["AiUsageMetrics"];
export type AiUsageMetricsExport = components["schemas"]["AiUsageMetricsExport"];
export type AiUsagePartialSuccess = components["schemas"]["AiUsagePartialSuccess"];
export type AiUsageReceipt = components["schemas"]["AiUsageReceipt"];
export type AllocationCoverage = components["schemas"]["AllocationCoverage"];
export type AllocationCoverageCurrency = components["schemas"]["AllocationCoverageCurrency"];
export type AllocationCoverageGroup = components["schemas"]["AllocationCoverageGroup"];
export type AllocationCoveragePool = components["schemas"]["AllocationCoveragePool"];
export type AllocationCoverageSegment = components["schemas"]["AllocationCoverageSegment"];
export type AllocationCoverageShare = components["schemas"]["AllocationCoverageShare"];
export type AllocationCoverageUndistributed = components["schemas"]["AllocationCoverageUndistributed"];
export type AllocationRule = components["schemas"]["AllocationRule"];
export type AllocationRulePage = components["schemas"]["AllocationRulePage"];
export type AllocationRulePreview = components["schemas"]["AllocationRulePreview"];
export type AllocationRulePreviewClaim = components["schemas"]["AllocationRulePreviewClaim"];
export type AllocationRulePreviewCurrency = components["schemas"]["AllocationRulePreviewCurrency"];
export type AllocationRulePreviewSegmentChange = components["schemas"]["AllocationRulePreviewSegmentChange"];
export type AllocationRulePublicId = components["schemas"]["AllocationRulePublicId"];
export type AmountsWithheldReason = components["schemas"]["AmountsWithheldReason"];
export type AmplitudeMetricMeasure = components["schemas"]["AmplitudeMetricMeasure"];
export type AmplitudeMetricQuery = components["schemas"]["AmplitudeMetricQuery"];
export type AmplitudeMetricQueryRequest = components["schemas"]["AmplitudeMetricQueryRequest"];
export type AmplitudeMetricQueryType = components["schemas"]["AmplitudeMetricQueryType"];
export type Anomaly = components["schemas"]["Anomaly"];
export type AnomalyMainPart = components["schemas"]["AnomalyMainPart"];
export type AnomalyPage = components["schemas"]["AnomalyPage"];
export type AnomalyPublicId = components["schemas"]["AnomalyPublicId"];
export type AnomalyResourceContributor = components["schemas"]["AnomalyResourceContributor"];
export type AnomalySeverity = components["schemas"]["AnomalySeverity"];
export type AnomalySkuContributor = components["schemas"]["AnomalySkuContributor"];
export type AnomalyStatus = components["schemas"]["AnomalyStatus"];
export type AnomalyStatusReason = components["schemas"]["AnomalyStatusReason"];
export type AnomalyType = components["schemas"]["AnomalyType"];
export type ApiError = components["schemas"]["ApiError"];
export type ApiErrorEntry = components["schemas"]["ApiErrorEntry"];
export type ApiTokenCapability = components["schemas"]["ApiTokenCapability"];
export type ApiTokenType = components["schemas"]["ApiTokenType"];
export type AppliedResourceRequest = components["schemas"]["AppliedResourceRequest"];
export type ApplyCostEstimateRequest = components["schemas"]["ApplyCostEstimateRequest"];
export type AuditLogActorType = components["schemas"]["AuditLogActorType"];
export type AuditLogEntry = components["schemas"]["AuditLogEntry"];
export type AuditLogEntryPage = components["schemas"]["AuditLogEntryPage"];
export type AuditLogEntryPublicId = components["schemas"]["AuditLogEntryPublicId"];
export type AuditLogEventName = components["schemas"]["AuditLogEventName"];
export type AuditLogObjectType = components["schemas"]["AuditLogObjectType"];
export type AwsMetricDimension = components["schemas"]["AwsMetricDimension"];
export type AwsMetricDimensionRequest = components["schemas"]["AwsMetricDimensionRequest"];
export type AwsMetricFilter = components["schemas"]["AwsMetricFilter"];
export type AwsMetricFilterOperator = components["schemas"]["AwsMetricFilterOperator"];
export type AwsMetricFilterRequest = components["schemas"]["AwsMetricFilterRequest"];
export type AwsMetricFunction = components["schemas"]["AwsMetricFunction"];
export type AwsMetricQuery = components["schemas"]["AwsMetricQuery"];
export type AwsMetricQueryRequest = components["schemas"]["AwsMetricQueryRequest"];
export type AwsMetricQueryType = components["schemas"]["AwsMetricQueryType"];
export type AwsMetricStat = components["schemas"]["AwsMetricStat"];
export type BigQueryJob = components["schemas"]["BigQueryJob"];
export type BigQueryJobDetail = components["schemas"]["BigQueryJobDetail"];
export type BigQueryJobPage = components["schemas"]["BigQueryJobPage"];
export type BigQueryJobPageMeta = components["schemas"]["BigQueryJobPageMeta"];
export type BigQueryJobProject = components["schemas"]["BigQueryJobProject"];
export type BigQueryJobRow = components["schemas"]["BigQueryJobRow"];
export type BigQueryJobSort = components["schemas"]["BigQueryJobSort"];
export type BigQueryJobStageUsage = components["schemas"]["BigQueryJobStageUsage"];
export type BigQueryJobTotal = components["schemas"]["BigQueryJobTotal"];
export type BigQueryLiveJob = components["schemas"]["BigQueryLiveJob"];
export type BigQueryLiveJobOutcome = components["schemas"]["BigQueryLiveJobOutcome"];
export type BigQueryProjectOutcome = components["schemas"]["BigQueryProjectOutcome"];
export type BigQueryTableMetricQuery = components["schemas"]["BigQueryTableMetricQuery"];
export type BigQueryTableMetricQueryRequest = components["schemas"]["BigQueryTableMetricQueryRequest"];
export type BigQueryTableReference = components["schemas"]["BigQueryTableReference"];
export type BilledResource = components["schemas"]["BilledResource"];
export type BilledResourcePage = components["schemas"]["BilledResourcePage"];
export type BilledResourcePageMeta = components["schemas"]["BilledResourcePageMeta"];
export type BilledResourceSavingsFinding = components["schemas"]["BilledResourceSavingsFinding"];
export type BilledThroughConnection = components["schemas"]["BilledThroughConnection"];
export type BillingInterval = components["schemas"]["BillingInterval"];
export type Budget = components["schemas"]["Budget"];
export type BudgetAlert = components["schemas"]["BudgetAlert"];
export type BudgetAlertBasis = components["schemas"]["BudgetAlertBasis"];
export type BudgetAlertRequest = components["schemas"]["BudgetAlertRequest"];
export type BudgetGrid = components["schemas"]["BudgetGrid"];
export type BudgetGridCell = components["schemas"]["BudgetGridCell"];
export type BudgetGridPeriod = components["schemas"]["BudgetGridPeriod"];
export type BudgetGridRow = components["schemas"]["BudgetGridRow"];
export type BudgetGridRowType = components["schemas"]["BudgetGridRowType"];
export type BudgetIntervalUnit = components["schemas"]["BudgetIntervalUnit"];
export type BudgetLine = components["schemas"]["BudgetLine"];
export type BudgetLineAmount = components["schemas"]["BudgetLineAmount"];
export type BudgetLineAmountRequest = components["schemas"]["BudgetLineAmountRequest"];
export type BudgetLineRequest = components["schemas"]["BudgetLineRequest"];
export type BudgetMeasure = components["schemas"]["BudgetMeasure"];
export type BudgetPage = components["schemas"]["BudgetPage"];
export type BudgetPeriod = components["schemas"]["BudgetPeriod"];
export type BudgetPeriodRequest = components["schemas"]["BudgetPeriodRequest"];
export type BudgetPublicId = components["schemas"]["BudgetPublicId"];
export type BudgetStatus = components["schemas"]["BudgetStatus"];
export type BudgetVersion = components["schemas"]["BudgetVersion"];
export type BudgetVersionDetail = components["schemas"]["BudgetVersionDetail"];
export type BudgetVersionLine = components["schemas"]["BudgetVersionLine"];
export type BudgetVersionPage = components["schemas"]["BudgetVersionPage"];
export type BudgetVersionPublicId = components["schemas"]["BudgetVersionPublicId"];
export type BudgetWidget = components["schemas"]["BudgetWidget"];
export type BudgetWidgetRequest = components["schemas"]["BudgetWidgetRequest"];
export type BulkUpdateCostAlertsRequest = components["schemas"]["BulkUpdateCostAlertsRequest"];
export type BulkUpdateReportSchedulesRequest = components["schemas"]["BulkUpdateReportSchedulesRequest"];
export type BusinessMetric = components["schemas"]["BusinessMetric"];
export type BusinessMetricImport = components["schemas"]["BusinessMetricImport"];
export type BusinessMetricPage = components["schemas"]["BusinessMetricPage"];
export type BusinessMetricPublicId = components["schemas"]["BusinessMetricPublicId"];
export type BusinessMetricSource = components["schemas"]["BusinessMetricSource"];
export type BusinessMetricSourceErrorCode = components["schemas"]["BusinessMetricSourceErrorCode"];
export type BusinessMetricSourceQuery = components["schemas"]["BusinessMetricSourceQuery"];
export type BusinessMetricSourceQueryRequest = components["schemas"]["BusinessMetricSourceQueryRequest"];
export type BusinessMetricSourceStatus = components["schemas"]["BusinessMetricSourceStatus"];
export type BusinessMetricSourceType = components["schemas"]["BusinessMetricSourceType"];
export type BusinessMetricValue = components["schemas"]["BusinessMetricValue"];
export type BusinessMetricValuePage = components["schemas"]["BusinessMetricValuePage"];
export type BusinessMetricValueRequest = components["schemas"]["BusinessMetricValueRequest"];
export type BusinessMetricValuesDeleted = components["schemas"]["BusinessMetricValuesDeleted"];
export type Calculation = components["schemas"]["Calculation"];
export type CalculationData = components["schemas"]["CalculationData"];
export type CalculationDisplay = components["schemas"]["CalculationDisplay"];
export type CalculationInput = components["schemas"]["CalculationInput"];
export type CalculationInputRequest = components["schemas"]["CalculationInputRequest"];
export type CalculationPage = components["schemas"]["CalculationPage"];
export type CalculationPublicId = components["schemas"]["CalculationPublicId"];
export type ChangeDirection = components["schemas"]["ChangeDirection"];
export type ChangeEvent = components["schemas"]["ChangeEvent"];
export type ChangeEventPage = components["schemas"]["ChangeEventPage"];
export type ChangeEventPublicId = components["schemas"]["ChangeEventPublicId"];
export type ChangeEventType = components["schemas"]["ChangeEventType"];
export type ChangeLayout = components["schemas"]["ChangeLayout"];
export type ChartAxis = components["schemas"]["ChartAxis"];
export type ChartPalette = components["schemas"]["ChartPalette"];
export type ChartType = components["schemas"]["ChartType"];
export type ChartValues = components["schemas"]["ChartValues"];
export type ClickHouseCloudMetricQuery = components["schemas"]["ClickHouseCloudMetricQuery"];
export type ClickHouseCloudMetricQueryRequest = components["schemas"]["ClickHouseCloudMetricQueryRequest"];
export type CollectionMonth = components["schemas"]["CollectionMonth"];
export type CollectionPauseReason = components["schemas"]["CollectionPauseReason"];
export type CollectionStatus = components["schemas"]["CollectionStatus"];
export type CollectionStatusSummary = components["schemas"]["CollectionStatusSummary"];
export type CollectionStatusSummaryPage = components["schemas"]["CollectionStatusSummaryPage"];
export type Commitment = components["schemas"]["Commitment"];
export type CommitmentCoverage = components["schemas"]["CommitmentCoverage"];
export type CommitmentDiscountPlacement = components["schemas"]["CommitmentDiscountPlacement"];
export type CommitmentExpiryStatus = components["schemas"]["CommitmentExpiryStatus"];
export type CommitmentFigures = components["schemas"]["CommitmentFigures"];
export type CommitmentGroup = components["schemas"]["CommitmentGroup"];
export type CommitmentGrouping = components["schemas"]["CommitmentGrouping"];
export type CommitmentPage = components["schemas"]["CommitmentPage"];
export type CommitmentPageMeta = components["schemas"]["CommitmentPageMeta"];
export type CommitmentPaymentOption = components["schemas"]["CommitmentPaymentOption"];
export type CommitmentType = components["schemas"]["CommitmentType"];
export type ComparisonMode = components["schemas"]["ComparisonMode"];
export type Connection = components["schemas"]["Connection"];
export type ConnectionAuthenticationMethod = components["schemas"]["ConnectionAuthenticationMethod"];
export type ConnectionCost = components["schemas"]["ConnectionCost"];
export type ConnectionCredentialStatus = components["schemas"]["ConnectionCredentialStatus"];
export type ConnectionPage = components["schemas"]["ConnectionPage"];
export type ConnectionPublicId = components["schemas"]["ConnectionPublicId"];
export type ConnectionStatus = components["schemas"]["ConnectionStatus"];
export type ConnectionSync = components["schemas"]["ConnectionSync"];
export type ConnectionSyncPage = components["schemas"]["ConnectionSyncPage"];
export type ConnectionSyncPublicId = components["schemas"]["ConnectionSyncPublicId"];
export type ConnectionSyncStatus = components["schemas"]["ConnectionSyncStatus"];
export type ConnectionTest = components["schemas"]["ConnectionTest"];
export type CostAdjustment = components["schemas"]["CostAdjustment"];
export type CostAdjustmentPage = components["schemas"]["CostAdjustmentPage"];
export type CostAdjustmentPublicId = components["schemas"]["CostAdjustmentPublicId"];
export type CostAlert = components["schemas"]["CostAlert"];
export type CostAlertComparisonMode = components["schemas"]["CostAlertComparisonMode"];
export type CostAlertCondition = components["schemas"]["CostAlertCondition"];
export type CostAlertConditionRequest = components["schemas"]["CostAlertConditionRequest"];
export type CostAlertFiring = components["schemas"]["CostAlertFiring"];
export type CostAlertFiringCondition = components["schemas"]["CostAlertFiringCondition"];
export type CostAlertFiringMarkedExpected = components["schemas"]["CostAlertFiringMarkedExpected"];
export type CostAlertFiringPage = components["schemas"]["CostAlertFiringPage"];
export type CostAlertFiringPublicId = components["schemas"]["CostAlertFiringPublicId"];
export type CostAlertFiringStatus = components["schemas"]["CostAlertFiringStatus"];
export type CostAlertMeasure = components["schemas"]["CostAlertMeasure"];
export type CostAlertMessageBlock = components["schemas"]["CostAlertMessageBlock"];
export type CostAlertMessageBlockRequest = components["schemas"]["CostAlertMessageBlockRequest"];
export type CostAlertMessageBlockType = components["schemas"]["CostAlertMessageBlockType"];
export type CostAlertNotEvaluatedReason = components["schemas"]["CostAlertNotEvaluatedReason"];
export type CostAlertPage = components["schemas"]["CostAlertPage"];
export type CostAlertPreview = components["schemas"]["CostAlertPreview"];
export type CostAlertPreviewDay = components["schemas"]["CostAlertPreviewDay"];
export type CostAlertPreviewGroup = components["schemas"]["CostAlertPreviewGroup"];
export type CostAlertPreviewGroupDay = components["schemas"]["CostAlertPreviewGroupDay"];
export type CostAlertPreviewMessage = components["schemas"]["CostAlertPreviewMessage"];
export type CostAlertPublicId = components["schemas"]["CostAlertPublicId"];
export type CostAlertSeverity = components["schemas"]["CostAlertSeverity"];
export type CostAlertStatus = components["schemas"]["CostAlertStatus"];
export type CostAlertThreshold = components["schemas"]["CostAlertThreshold"];
export type CostAlertThresholdRequest = components["schemas"]["CostAlertThresholdRequest"];
export type CostAlertToDate = components["schemas"]["CostAlertToDate"];
export type CostAlertType = components["schemas"]["CostAlertType"];
export type CostAlertUnitCost = components["schemas"]["CostAlertUnitCost"];
export type CostAlertUnitCostRequest = components["schemas"]["CostAlertUnitCostRequest"];
export type CostAlertsBulkUpdated = components["schemas"]["CostAlertsBulkUpdated"];
export type CostBasis = components["schemas"]["CostBasis"];
export type CostChange = components["schemas"]["CostChange"];
export type CostChangeComponent = components["schemas"]["CostChangeComponent"];
export type CostChangeCurrency = components["schemas"]["CostChangeCurrency"];
export type CostChangeDimension = components["schemas"]["CostChangeDimension"];
export type CostChangePart = components["schemas"]["CostChangePart"];
export type CostChangeSplit = components["schemas"]["CostChangeSplit"];
export type CostChangeTree = components["schemas"]["CostChangeTree"];
export type CostChangeTreeNode = components["schemas"]["CostChangeTreeNode"];
export type CostChangeTreeStep = components["schemas"]["CostChangeTreeStep"];
export type CostChangeType = components["schemas"]["CostChangeType"];
export type CostData = components["schemas"]["CostData"];
export type CostDataMeta = components["schemas"]["CostDataMeta"];
export type CostDataPoint = components["schemas"]["CostDataPoint"];
export type CostDimensionValue = components["schemas"]["CostDimensionValue"];
export type CostDimensionValuePage = components["schemas"]["CostDimensionValuePage"];
export type CostDimensionValuePageMeta = components["schemas"]["CostDimensionValuePageMeta"];
export type CostEntry = components["schemas"]["CostEntry"];
export type CostEstimate = components["schemas"]["CostEstimate"];
export type CostEstimateActual = components["schemas"]["CostEstimateActual"];
export type CostEstimateChange = components["schemas"]["CostEstimateChange"];
export type CostEstimateOutcome = components["schemas"]["CostEstimateOutcome"];
export type CostEstimatePage = components["schemas"]["CostEstimatePage"];
export type CostEstimatePlanned = components["schemas"]["CostEstimatePlanned"];
export type CostEstimatePublicId = components["schemas"]["CostEstimatePublicId"];
export type CostEstimateResource = components["schemas"]["CostEstimateResource"];
export type CostEstimateResourceMatch = components["schemas"]["CostEstimateResourceMatch"];
export type CostEstimateResourceRequest = components["schemas"]["CostEstimateResourceRequest"];
export type CostEstimateStatus = components["schemas"]["CostEstimateStatus"];
export type CostEstimateTag = components["schemas"]["CostEstimateTag"];
export type CostFilterTranslation = components["schemas"]["CostFilterTranslation"];
export type CostForecast = components["schemas"]["CostForecast"];
export type CostForecastMethod = components["schemas"]["CostForecastMethod"];
export type CostGroupDimension = components["schemas"]["CostGroupDimension"];
export type CostLineTrace = components["schemas"]["CostLineTrace"];
export type CostMeasure = components["schemas"]["CostMeasure"];
export type CostReport = components["schemas"]["CostReport"];
export type CostReportCalculation = components["schemas"]["CostReportCalculation"];
export type CostReportCalculationRequest = components["schemas"]["CostReportCalculationRequest"];
export type CostReportComparison = components["schemas"]["CostReportComparison"];
export type CostReportComparisonRequest = components["schemas"]["CostReportComparisonRequest"];
export type CostReportData = components["schemas"]["CostReportData"];
export type CostReportPage = components["schemas"]["CostReportPage"];
export type CostReportPublicId = components["schemas"]["CostReportPublicId"];
export type CostReportRecordedMonth = components["schemas"]["CostReportRecordedMonth"];
export type CostReportRecordedMonthSummary = components["schemas"]["CostReportRecordedMonthSummary"];
export type CostReportRecordedMonthSummaryPage = components["schemas"]["CostReportRecordedMonthSummaryPage"];
export type CostReportSeries = components["schemas"]["CostReportSeries"];
export type CostReportSeriesRequest = components["schemas"]["CostReportSeriesRequest"];
export type CostReportSettings = components["schemas"]["CostReportSettings"];
export type CostReportSettingsRequest = components["schemas"]["CostReportSettingsRequest"];
export type CostReportSql = components["schemas"]["CostReportSql"];
export type CostReportSqlUnsupported = components["schemas"]["CostReportSqlUnsupported"];
export type CostReportUnitCost = components["schemas"]["CostReportUnitCost"];
export type CostReportUnitCostRequest = components["schemas"]["CostReportUnitCostRequest"];
export type CostReportWidget = components["schemas"]["CostReportWidget"];
export type CostReportWidgetRequest = components["schemas"]["CostReportWidgetRequest"];
export type CostRunRate = components["schemas"]["CostRunRate"];
export type CostRunRateMethod = components["schemas"]["CostRunRateMethod"];
export type CostSummary = components["schemas"]["CostSummary"];
export type CreateAllocationRuleRequest = components["schemas"]["CreateAllocationRuleRequest"];
export type CreateBudgetRequest = components["schemas"]["CreateBudgetRequest"];
export type CreateBudgetVersionRequest = components["schemas"]["CreateBudgetVersionRequest"];
export type CreateBusinessMetricRequest = components["schemas"]["CreateBusinessMetricRequest"];
export type CreateCalculationRequest = components["schemas"]["CreateCalculationRequest"];
export type CreateConnectionRequest = components["schemas"]["CreateConnectionRequest"];
export type CreateCostAdjustmentRequest = components["schemas"]["CreateCostAdjustmentRequest"];
export type CreateCostAlertRequest = components["schemas"]["CreateCostAlertRequest"];
export type CreateCostReportRequest = components["schemas"]["CreateCostReportRequest"];
export type CreateDashboardRequest = components["schemas"]["CreateDashboardRequest"];
export type CreateDashboardWidgetRequest = components["schemas"]["CreateDashboardWidgetRequest"];
export type CreateFolderRequest = components["schemas"]["CreateFolderRequest"];
export type CreateLookupTableRequest = components["schemas"]["CreateLookupTableRequest"];
export type CreateNoteRequest = components["schemas"]["CreateNoteRequest"];
export type CreateNotificationChannelRequest = components["schemas"]["CreateNotificationChannelRequest"];
export type CreateReportScheduleRequest = components["schemas"]["CreateReportScheduleRequest"];
export type CreateSavedFilterRequest = components["schemas"]["CreateSavedFilterRequest"];
export type CreateSavingsDeclineRuleRequest = components["schemas"]["CreateSavingsDeclineRuleRequest"];
export type CreateSavingsViewRequest = components["schemas"]["CreateSavingsViewRequest"];
export type CreateSegmentRequest = components["schemas"]["CreateSegmentRequest"];
export type CreateTeamRequest = components["schemas"]["CreateTeamRequest"];
export type CreateVirtualTagRequest = components["schemas"]["CreateVirtualTagRequest"];
export type CreateWorkspaceConnectionRequest = components["schemas"]["CreateWorkspaceConnectionRequest"];
export type CreateWorkspaceRequest = components["schemas"]["CreateWorkspaceRequest"];
export type CsvColumnMapping = components["schemas"]["CsvColumnMapping"];
export type CsvColumnMappingRequest = components["schemas"]["CsvColumnMappingRequest"];
export type CsvDateFormat = components["schemas"]["CsvDateFormat"];
export type CsvEncoding = components["schemas"]["CsvEncoding"];
export type Currency = components["schemas"]["Currency"];
export type CurrencyAmount = components["schemas"]["CurrencyAmount"];
export type CurrencyConversion = components["schemas"]["CurrencyConversion"];
export type CurrencyConversionSummary = components["schemas"]["CurrencyConversionSummary"];
export type CurrencyPage = components["schemas"]["CurrencyPage"];
export type CursorMetricQuery = components["schemas"]["CursorMetricQuery"];
export type CursorMetricQueryRequest = components["schemas"]["CursorMetricQueryRequest"];
export type CustomCostBatchPublicId = components["schemas"]["CustomCostBatchPublicId"];
export type CustomCostError = components["schemas"]["CustomCostError"];
export type CustomCostErrorCode = components["schemas"]["CustomCostErrorCode"];
export type CustomCostSubmission = components["schemas"]["CustomCostSubmission"];
export type CustomCostUpload = components["schemas"]["CustomCostUpload"];
export type CustomCostUploadFormat = components["schemas"]["CustomCostUploadFormat"];
export type CustomCostUploadInvoice = components["schemas"]["CustomCostUploadInvoice"];
export type CustomCostUploadLinePlacements = components["schemas"]["CustomCostUploadLinePlacements"];
export type CustomCostUploadPage = components["schemas"]["CustomCostUploadPage"];
export type CustomCostUploadPublicId = components["schemas"]["CustomCostUploadPublicId"];
export type CustomCostUploadStatus = components["schemas"]["CustomCostUploadStatus"];
export type CustomCostUploadVatBreakdown = components["schemas"]["CustomCostUploadVatBreakdown"];
export type CustomProviderSetup = components["schemas"]["CustomProviderSetup"];
export type CustomProviderSetupRequest = components["schemas"]["CustomProviderSetupRequest"];
export type Dashboard = components["schemas"]["Dashboard"];
export type DashboardPage = components["schemas"]["DashboardPage"];
export type DashboardPublicId = components["schemas"]["DashboardPublicId"];
export type DashboardRestored = components["schemas"]["DashboardRestored"];
export type DashboardVersion = components["schemas"]["DashboardVersion"];
export type DashboardVersionPage = components["schemas"]["DashboardVersionPage"];
export type DashboardVersionPublicId = components["schemas"]["DashboardVersionPublicId"];
export type DashboardWidget = components["schemas"]["DashboardWidget"];
export type DashboardWidgetPublicId = components["schemas"]["DashboardWidgetPublicId"];
export type DataProcessingAgreementPublicId = components["schemas"]["DataProcessingAgreementPublicId"];
export type DataProcessingAgreementStatus = components["schemas"]["DataProcessingAgreementStatus"];
export type DatadogMetricQuery = components["schemas"]["DatadogMetricQuery"];
export type DatadogMetricQueryRequest = components["schemas"]["DatadogMetricQueryRequest"];
export type DatadogMetricQueryType = components["schemas"]["DatadogMetricQueryType"];
export type DateRange = components["schemas"]["DateRange"];
export type DayOfWeek = components["schemas"]["DayOfWeek"];
export type DeclineSavingsFindingRequest = components["schemas"]["DeclineSavingsFindingRequest"];
export type DeliveryCadence = components["schemas"]["DeliveryCadence"];
export type DeliveryPeriod = components["schemas"]["DeliveryPeriod"];
export type EInvoiceType = components["schemas"]["EInvoiceType"];
export type EmailChannel = components["schemas"]["EmailChannel"];
export type EmailChannelRequest = components["schemas"]["EmailChannelRequest"];
export type Event = components["schemas"]["Event"];
export type EventPage = components["schemas"]["EventPage"];
export type EventPublicId = components["schemas"]["EventPublicId"];
export type EventType = components["schemas"]["EventType"];
export type ExchangeRate = components["schemas"]["ExchangeRate"];
export type ExchangeRateMethod = components["schemas"]["ExchangeRateMethod"];
export type ExchangeRatePage = components["schemas"]["ExchangeRatePage"];
export type ExchangeRatePolicy = components["schemas"]["ExchangeRatePolicy"];
export type ExchangeRatePolicyPublicId = components["schemas"]["ExchangeRatePolicyPublicId"];
export type ExchangeRatePolicyStatus = components["schemas"]["ExchangeRatePolicyStatus"];
export type Folder = components["schemas"]["Folder"];
export type FolderPage = components["schemas"]["FolderPage"];
export type FolderPublicId = components["schemas"]["FolderPublicId"];
export type ForecastAccuracy = components["schemas"]["ForecastAccuracy"];
export type ForecastAccuracyMonth = components["schemas"]["ForecastAccuracyMonth"];
export type ForecastExcludedDay = components["schemas"]["ForecastExcludedDay"];
export type ForecastMonth = components["schemas"]["ForecastMonth"];
export type GcpMetricAligner = components["schemas"]["GcpMetricAligner"];
export type GcpMetricQuery = components["schemas"]["GcpMetricQuery"];
export type GcpMetricQueryRequest = components["schemas"]["GcpMetricQueryRequest"];
export type GcpMetricQueryType = components["schemas"]["GcpMetricQueryType"];
export type GcpMetricReducer = components["schemas"]["GcpMetricReducer"];
export type GitHubMetricQuery = components["schemas"]["GitHubMetricQuery"];
export type GitHubMetricQueryRequest = components["schemas"]["GitHubMetricQueryRequest"];
export type GoogleSheetsMetricQuery = components["schemas"]["GoogleSheetsMetricQuery"];
export type GoogleSheetsMetricQueryRequest = components["schemas"]["GoogleSheetsMetricQueryRequest"];
export type Granularity = components["schemas"]["Granularity"];
export type IdleCapacitySpread = components["schemas"]["IdleCapacitySpread"];
export type ImplementSavingsFindingRequest = components["schemas"]["ImplementSavingsFindingRequest"];
export type ImportBusinessMetricValuesRequest = components["schemas"]["ImportBusinessMetricValuesRequest"];
export type InvitationEmailStatus = components["schemas"]["InvitationEmailStatus"];
export type InvitationRole = components["schemas"]["InvitationRole"];
export type InviteUserRequest = components["schemas"]["InviteUserRequest"];
export type KpiFigure = components["schemas"]["KpiFigure"];
export type KubernetesEfficiency = components["schemas"]["KubernetesEfficiency"];
export type KubernetesEfficiencyHistory = components["schemas"]["KubernetesEfficiencyHistory"];
export type KubernetesEfficiencyPoint = components["schemas"]["KubernetesEfficiencyPoint"];
export type KubernetesEfficiencyRow = components["schemas"]["KubernetesEfficiencyRow"];
export type KubernetesEfficiencyTotal = components["schemas"]["KubernetesEfficiencyTotal"];
export type KubernetesRequestQuantity = components["schemas"]["KubernetesRequestQuantity"];
export type KubernetesRequests = components["schemas"]["KubernetesRequests"];
export type LangfuseMetricFeature = components["schemas"]["LangfuseMetricFeature"];
export type LangfuseMetricMeasure = components["schemas"]["LangfuseMetricMeasure"];
export type LangfuseMetricQuery = components["schemas"]["LangfuseMetricQuery"];
export type LangfuseMetricQueryRequest = components["schemas"]["LangfuseMetricQueryRequest"];
export type LiteLlmMetricQuery = components["schemas"]["LiteLlmMetricQuery"];
export type LiteLlmMetricQueryRequest = components["schemas"]["LiteLlmMetricQueryRequest"];
export type LookupTable = components["schemas"]["LookupTable"];
export type LookupTableColumn = components["schemas"]["LookupTableColumn"];
export type LookupTableColumnRequest = components["schemas"]["LookupTableColumnRequest"];
export type LookupTableEntry = components["schemas"]["LookupTableEntry"];
export type LookupTableEntryRequest = components["schemas"]["LookupTableEntryRequest"];
export type LookupTableKeyField = components["schemas"]["LookupTableKeyField"];
export type LookupTablePage = components["schemas"]["LookupTablePage"];
export type LookupTablePattern = components["schemas"]["LookupTablePattern"];
export type LookupTablePatternRequest = components["schemas"]["LookupTablePatternRequest"];
export type LookupTablePublicId = components["schemas"]["LookupTablePublicId"];
export type LookupTableValueSource = components["schemas"]["LookupTableValueSource"];
export type MarkCostAlertFiringExpectedRequest = components["schemas"]["MarkCostAlertFiringExpectedRequest"];
export type Me = components["schemas"]["Me"];
export type MessageLanguage = components["schemas"]["MessageLanguage"];
export type MetricGapFill = components["schemas"]["MetricGapFill"];
export type MetricGranularity = components["schemas"]["MetricGranularity"];
export type MetricRollUp = components["schemas"]["MetricRollUp"];
export type MetricSourceAggregation = components["schemas"]["MetricSourceAggregation"];
export type MetronomeMetricGroupBy = components["schemas"]["MetronomeMetricGroupBy"];
export type MetronomeMetricQuery = components["schemas"]["MetronomeMetricQuery"];
export type MetronomeMetricQueryRequest = components["schemas"]["MetronomeMetricQueryRequest"];
export type MetronomeMetricQueryType = components["schemas"]["MetronomeMetricQueryType"];
export type MissingRange = components["schemas"]["MissingRange"];
export type MonthSettlement = components["schemas"]["MonthSettlement"];
export type NextDelivery = components["schemas"]["NextDelivery"];
export type NotCollectingReason = components["schemas"]["NotCollectingReason"];
export type Note = components["schemas"]["Note"];
export type NoteCategory = components["schemas"]["NoteCategory"];
export type NoteContextEntry = components["schemas"]["NoteContextEntry"];
export type NoteCostReport = components["schemas"]["NoteCostReport"];
export type NotePage = components["schemas"]["NotePage"];
export type NotePublicId = components["schemas"]["NotePublicId"];
export type NoteSource = components["schemas"]["NoteSource"];
export type NotificationChannel = components["schemas"]["NotificationChannel"];
export type NotificationChannelPage = components["schemas"]["NotificationChannelPage"];
export type NotificationChannelPublicId = components["schemas"]["NotificationChannelPublicId"];
export type NotificationChannelType = components["schemas"]["NotificationChannelType"];
export type NotificationDeliveryStatus = components["schemas"]["NotificationDeliveryStatus"];
export type ObjectAccess = components["schemas"]["ObjectAccess"];
export type ObjectAccessLevel = components["schemas"]["ObjectAccessLevel"];
export type ObjectGrantEntry = components["schemas"]["ObjectGrantEntry"];
export type ObjectGrantPrincipal = components["schemas"]["ObjectGrantPrincipal"];
export type ObjectGrantPrincipalType = components["schemas"]["ObjectGrantPrincipalType"];
export type OnDemandScope = components["schemas"]["OnDemandScope"];
export type OrganizationPlan = components["schemas"]["OrganizationPlan"];
export type OrganizationPublicId = components["schemas"]["OrganizationPublicId"];
export type OrganizationRole = components["schemas"]["OrganizationRole"];
export type PaginationLinks = components["schemas"]["PaginationLinks"];
export type ParquetFilesMetricQuery = components["schemas"]["ParquetFilesMetricQuery"];
export type ParquetFilesMetricQueryRequest = components["schemas"]["ParquetFilesMetricQueryRequest"];
export type Plan = components["schemas"]["Plan"];
export type PlanCode = components["schemas"]["PlanCode"];
export type PlanFeature = components["schemas"]["PlanFeature"];
export type PlanLimit = components["schemas"]["PlanLimit"];
export type PlanPrice = components["schemas"]["PlanPrice"];
export type PreviewAllocationRuleRequest = components["schemas"]["PreviewAllocationRuleRequest"];
export type PreviewCostAlertRequest = components["schemas"]["PreviewCostAlertRequest"];
export type PreviewCostReportRequest = components["schemas"]["PreviewCostReportRequest"];
export type PreviewReportScheduleRequest = components["schemas"]["PreviewReportScheduleRequest"];
export type PreviewVirtualTagRequest = components["schemas"]["PreviewVirtualTagRequest"];
export type Provider = components["schemas"]["Provider"];
export type ProviderAuthenticationMethod = components["schemas"]["ProviderAuthenticationMethod"];
export type ProviderCategory = components["schemas"]["ProviderCategory"];
export type ProviderField = components["schemas"]["ProviderField"];
export type ProviderFieldCondition = components["schemas"]["ProviderFieldCondition"];
export type ProviderKey = components["schemas"]["ProviderKey"];
export type ProviderPage = components["schemas"]["ProviderPage"];
export type ProviderTotal = components["schemas"]["ProviderTotal"];
export type ProviderTotalStatus = components["schemas"]["ProviderTotalStatus"];
export type ProviderTrustIdentity = components["schemas"]["ProviderTrustIdentity"];
export type ProviderType = components["schemas"]["ProviderType"];
export type ProviderUnstatedCost = components["schemas"]["ProviderUnstatedCost"];
export type RecordedMonthConnectionReadAgain = components["schemas"]["RecordedMonthConnectionReadAgain"];
export type RecordedMonthLaterChanges = components["schemas"]["RecordedMonthLaterChanges"];
export type RecordedMonthRestatement = components["schemas"]["RecordedMonthRestatement"];
export type RecordedMonthRow = components["schemas"]["RecordedMonthRow"];
export type RecordedMonthRuleChange = components["schemas"]["RecordedMonthRuleChange"];
export type RemediationAction = components["schemas"]["RemediationAction"];
export type RemediationFamily = components["schemas"]["RemediationFamily"];
export type RemediationStepType = components["schemas"]["RemediationStepType"];
export type ReportBreakdownItem = components["schemas"]["ReportBreakdownItem"];
export type ReportCalculationFigure = components["schemas"]["ReportCalculationFigure"];
export type ReportChangePoint = components["schemas"]["ReportChangePoint"];
export type ReportChangesUnavailableReason = components["schemas"]["ReportChangesUnavailableReason"];
export type ReportComparison = components["schemas"]["ReportComparison"];
export type ReportComparisonPoint = components["schemas"]["ReportComparisonPoint"];
export type ReportForecast = components["schemas"]["ReportForecast"];
export type ReportForecastPoint = components["schemas"]["ReportForecastPoint"];
export type ReportForecastTotal = components["schemas"]["ReportForecastTotal"];
export type ReportFormulaGroup = components["schemas"]["ReportFormulaGroup"];
export type ReportFormulaLine = components["schemas"]["ReportFormulaLine"];
export type ReportFormulaPoint = components["schemas"]["ReportFormulaPoint"];
export type ReportFormulaResult = components["schemas"]["ReportFormulaResult"];
export type ReportGroup = components["schemas"]["ReportGroup"];
export type ReportGroupForecast = components["schemas"]["ReportGroupForecast"];
export type ReportGrouping = components["schemas"]["ReportGrouping"];
export type ReportGroupingRequest = components["schemas"]["ReportGroupingRequest"];
export type ReportMonthEndForecast = components["schemas"]["ReportMonthEndForecast"];
export type ReportMonthEndGroup = components["schemas"]["ReportMonthEndGroup"];
export type ReportRuleType = components["schemas"]["ReportRuleType"];
export type ReportSchedule = components["schemas"]["ReportSchedule"];
export type ReportScheduleBlock = components["schemas"]["ReportScheduleBlock"];
export type ReportScheduleBlockRequest = components["schemas"]["ReportScheduleBlockRequest"];
export type ReportScheduleBlockType = components["schemas"]["ReportScheduleBlockType"];
export type ReportScheduleDelivery = components["schemas"]["ReportScheduleDelivery"];
export type ReportScheduleFrequency = components["schemas"]["ReportScheduleFrequency"];
export type ReportSchedulePage = components["schemas"]["ReportSchedulePage"];
export type ReportSchedulePreview = components["schemas"]["ReportSchedulePreview"];
export type ReportSchedulePreviewBlock = components["schemas"]["ReportSchedulePreviewBlock"];
export type ReportSchedulePreviewBlockType = components["schemas"]["ReportSchedulePreviewBlockType"];
export type ReportSchedulePreviewFigures = components["schemas"]["ReportSchedulePreviewFigures"];
export type ReportSchedulePublicId = components["schemas"]["ReportSchedulePublicId"];
export type ReportScheduleRun = components["schemas"]["ReportScheduleRun"];
export type ReportScheduleRunPage = components["schemas"]["ReportScheduleRunPage"];
export type ReportScheduleRunPublicId = components["schemas"]["ReportScheduleRunPublicId"];
export type ReportScheduleRunResent = components["schemas"]["ReportScheduleRunResent"];
export type ReportSchedulesBulkUpdated = components["schemas"]["ReportSchedulesBulkUpdated"];
export type ReportSeriesFigure = components["schemas"]["ReportSeriesFigure"];
export type ReportSeriesPoint = components["schemas"]["ReportSeriesPoint"];
export type ReportSeriesType = components["schemas"]["ReportSeriesType"];
export type ReportSummary = components["schemas"]["ReportSummary"];
export type ReportUnitCost = components["schemas"]["ReportUnitCost"];
export type ReportUnitCostPoint = components["schemas"]["ReportUnitCostPoint"];
export type ResendReportScheduleRunRequest = components["schemas"]["ResendReportScheduleRunRequest"];
export type ResourceEfficiency = components["schemas"]["ResourceEfficiency"];
export type Restatement = components["schemas"]["Restatement"];
export type SavedDateRange = components["schemas"]["SavedDateRange"];
export type SavedFilter = components["schemas"]["SavedFilter"];
export type SavedFilterPage = components["schemas"]["SavedFilterPage"];
export type SavedFilterPublicId = components["schemas"]["SavedFilterPublicId"];
export type SavingsDeclineRule = components["schemas"]["SavingsDeclineRule"];
export type SavingsDeclineRulePage = components["schemas"]["SavingsDeclineRulePage"];
export type SavingsDeclineRulePublicId = components["schemas"]["SavingsDeclineRulePublicId"];
export type SavingsFinding = components["schemas"]["SavingsFinding"];
export type SavingsFindingPage = components["schemas"]["SavingsFindingPage"];
export type SavingsFindingPublicId = components["schemas"]["SavingsFindingPublicId"];
export type SavingsFindingRating = components["schemas"]["SavingsFindingRating"];
export type SavingsFindingRemediation = components["schemas"]["SavingsFindingRemediation"];
export type SavingsFindingRemediationStep = components["schemas"]["SavingsFindingRemediationStep"];
export type SavingsFindingSort = components["schemas"]["SavingsFindingSort"];
export type SavingsFindingSource = components["schemas"]["SavingsFindingSource"];
export type SavingsFindingStage = components["schemas"]["SavingsFindingStage"];
export type SavingsFindingStatus = components["schemas"]["SavingsFindingStatus"];
export type SavingsFindingType = components["schemas"]["SavingsFindingType"];
export type SavingsMeasurement = components["schemas"]["SavingsMeasurement"];
export type SavingsVerificationOutcome = components["schemas"]["SavingsVerificationOutcome"];
export type SavingsView = components["schemas"]["SavingsView"];
export type SavingsViewPage = components["schemas"]["SavingsViewPage"];
export type SavingsViewPublicId = components["schemas"]["SavingsViewPublicId"];
export type SavingsViewWidget = components["schemas"]["SavingsViewWidget"];
export type SavingsViewWidgetRequest = components["schemas"]["SavingsViewWidgetRequest"];
export type Segment = components["schemas"]["Segment"];
export type SegmentPage = components["schemas"]["SegmentPage"];
export type SegmentPublicId = components["schemas"]["SegmentPublicId"];
export type SegmentSplit = components["schemas"]["SegmentSplit"];
export type SegmentSplitJoinField = components["schemas"]["SegmentSplitJoinField"];
export type SegmentSplitJoinKey = components["schemas"]["SegmentSplitJoinKey"];
export type SegmentSplitJoinKeyRequest = components["schemas"]["SegmentSplitJoinKeyRequest"];
export type SegmentSplitMethod = components["schemas"]["SegmentSplitMethod"];
export type SegmentSplitRequest = components["schemas"]["SegmentSplitRequest"];
export type SegmentSplitTarget = components["schemas"]["SegmentSplitTarget"];
export type SegmentSplitTargetRequest = components["schemas"]["SegmentSplitTargetRequest"];
export type SendAiUsageRequest = components["schemas"]["SendAiUsageRequest"];
export type ServiceCost = components["schemas"]["ServiceCost"];
export type SetBusinessMetricSourceRequest = components["schemas"]["SetBusinessMetricSourceRequest"];
export type SetObjectAccessRequest = components["schemas"]["SetObjectAccessRequest"];
export type SetTagPolicyRequest = components["schemas"]["SetTagPolicyRequest"];
export type SetTeamMemberRequest = components["schemas"]["SetTeamMemberRequest"];
export type SetTeamWorkspaceAccessRequest = components["schemas"]["SetTeamWorkspaceAccessRequest"];
export type SharedCostDisplay = components["schemas"]["SharedCostDisplay"];
export type SignedDataProcessingAgreement = components["schemas"]["SignedDataProcessingAgreement"];
export type SkippedWidget = components["schemas"]["SkippedWidget"];
export type SlackChannel = components["schemas"]["SlackChannel"];
export type SlackChannelRequest = components["schemas"]["SlackChannelRequest"];
export type SnowflakeMetricQuery = components["schemas"]["SnowflakeMetricQuery"];
export type SnowflakeMetricQueryRequest = components["schemas"]["SnowflakeMetricQueryRequest"];
export type SortDirection = components["schemas"]["SortDirection"];
export type SpendAvailability = components["schemas"]["SpendAvailability"];
export type SqlDialect = components["schemas"]["SqlDialect"];
export type SubmitCostEstimateRequest = components["schemas"]["SubmitCostEstimateRequest"];
export type SubmitCustomCostsRequest = components["schemas"]["SubmitCustomCostsRequest"];
export type SubscriptionStatus = components["schemas"]["SubscriptionStatus"];
export type SyncConnectionRequest = components["schemas"]["SyncConnectionRequest"];
export type SyncFailureReason = components["schemas"]["SyncFailureReason"];
export type SyncRunStatus = components["schemas"]["SyncRunStatus"];
export type TagKey = components["schemas"]["TagKey"];
export type TagKeyPage = components["schemas"]["TagKeyPage"];
export type TagKeyPublicId = components["schemas"]["TagKeyPublicId"];
export type TagKeyVisibility = components["schemas"]["TagKeyVisibility"];
export type TagPolicy = components["schemas"]["TagPolicy"];
export type TagPolicyAllowedValues = components["schemas"]["TagPolicyAllowedValues"];
export type TagPolicyAllowedValuesRequest = components["schemas"]["TagPolicyAllowedValuesRequest"];
export type TagPolicyRule = components["schemas"]["TagPolicyRule"];
export type TagPolicyRuleRequest = components["schemas"]["TagPolicyRuleRequest"];
export type Team = components["schemas"]["Team"];
export type TeamMember = components["schemas"]["TeamMember"];
export type TeamMemberPage = components["schemas"]["TeamMemberPage"];
export type TeamPage = components["schemas"]["TeamPage"];
export type TeamPublicId = components["schemas"]["TeamPublicId"];
export type TeamReportDefaults = components["schemas"]["TeamReportDefaults"];
export type TeamReportDefaultsRequest = components["schemas"]["TeamReportDefaultsRequest"];
export type TeamRole = components["schemas"]["TeamRole"];
export type TeamVisibility = components["schemas"]["TeamVisibility"];
export type TeamWorkspaceAccess = components["schemas"]["TeamWorkspaceAccess"];
export type TeamWorkspaceAccessPage = components["schemas"]["TeamWorkspaceAccessPage"];
export type TeamsChannel = components["schemas"]["TeamsChannel"];
export type TeamsChannelRequest = components["schemas"]["TeamsChannelRequest"];
export type TextWidget = components["schemas"]["TextWidget"];
export type TextWidgetRequest = components["schemas"]["TextWidgetRequest"];
export type TraceCandidateRule = components["schemas"]["TraceCandidateRule"];
export type TraceCostLineRequest = components["schemas"]["TraceCostLineRequest"];
export type TracedAllocation = components["schemas"]["TracedAllocation"];
export type TracedCostLine = components["schemas"]["TracedCostLine"];
export type TracedLookupColumn = components["schemas"]["TracedLookupColumn"];
export type TracedMetricPool = components["schemas"]["TracedMetricPool"];
export type TracedMetricPoolReason = components["schemas"]["TracedMetricPoolReason"];
export type TracedMetricShare = components["schemas"]["TracedMetricShare"];
export type TracedVirtualTag = components["schemas"]["TracedVirtualTag"];
export type TranslateCostFilterRequest = components["schemas"]["TranslateCostFilterRequest"];
export type TsugaMetricAggregate = components["schemas"]["TsugaMetricAggregate"];
export type TsugaMetricQuery = components["schemas"]["TsugaMetricQuery"];
export type TsugaMetricQueryRequest = components["schemas"]["TsugaMetricQueryRequest"];
export type TsugaMetricSignal = components["schemas"]["TsugaMetricSignal"];
export type TsugaMetricTimeAggregate = components["schemas"]["TsugaMetricTimeAggregate"];
export type UnitCostLabelCondition = components["schemas"]["UnitCostLabelCondition"];
export type UnitCostLabelConditionRequest = components["schemas"]["UnitCostLabelConditionRequest"];
export type UnitCostMethod = components["schemas"]["UnitCostMethod"];
export type UnitCostTargetStatus = components["schemas"]["UnitCostTargetStatus"];
export type UnitQuantity = components["schemas"]["UnitQuantity"];
export type UnreadCommitmentConnection = components["schemas"]["UnreadCommitmentConnection"];
export type UpdateAllocationRuleRequest = components["schemas"]["UpdateAllocationRuleRequest"];
export type UpdateAnomalyRequest = components["schemas"]["UpdateAnomalyRequest"];
export type UpdateBudgetRequest = components["schemas"]["UpdateBudgetRequest"];
export type UpdateBudgetWidgetRequest = components["schemas"]["UpdateBudgetWidgetRequest"];
export type UpdateBusinessMetricRequest = components["schemas"]["UpdateBusinessMetricRequest"];
export type UpdateCalculationRequest = components["schemas"]["UpdateCalculationRequest"];
export type UpdateConnectionRequest = components["schemas"]["UpdateConnectionRequest"];
export type UpdateCostAdjustmentRequest = components["schemas"]["UpdateCostAdjustmentRequest"];
export type UpdateCostAlertConditionRequest = components["schemas"]["UpdateCostAlertConditionRequest"];
export type UpdateCostAlertRequest = components["schemas"]["UpdateCostAlertRequest"];
export type UpdateCostAlertUnitCostRequest = components["schemas"]["UpdateCostAlertUnitCostRequest"];
export type UpdateCostReportRequest = components["schemas"]["UpdateCostReportRequest"];
export type UpdateCostReportSettingsRequest = components["schemas"]["UpdateCostReportSettingsRequest"];
export type UpdateCostReportUnitCostRequest = components["schemas"]["UpdateCostReportUnitCostRequest"];
export type UpdateCostReportWidgetRequest = components["schemas"]["UpdateCostReportWidgetRequest"];
export type UpdateDashboardRequest = components["schemas"]["UpdateDashboardRequest"];
export type UpdateDashboardWidgetRequest = components["schemas"]["UpdateDashboardWidgetRequest"];
export type UpdateEmailChannelRequest = components["schemas"]["UpdateEmailChannelRequest"];
export type UpdateFolderRequest = components["schemas"]["UpdateFolderRequest"];
export type UpdateLookupTableRequest = components["schemas"]["UpdateLookupTableRequest"];
export type UpdateNoteRequest = components["schemas"]["UpdateNoteRequest"];
export type UpdateNotificationChannelRequest = components["schemas"]["UpdateNotificationChannelRequest"];
export type UpdateReportScheduleRequest = components["schemas"]["UpdateReportScheduleRequest"];
export type UpdateSavedFilterRequest = components["schemas"]["UpdateSavedFilterRequest"];
export type UpdateSavingsFindingRequest = components["schemas"]["UpdateSavingsFindingRequest"];
export type UpdateSavingsViewRequest = components["schemas"]["UpdateSavingsViewRequest"];
export type UpdateSavingsViewWidgetRequest = components["schemas"]["UpdateSavingsViewWidgetRequest"];
export type UpdateSegmentRequest = components["schemas"]["UpdateSegmentRequest"];
export type UpdateSlackChannelRequest = components["schemas"]["UpdateSlackChannelRequest"];
export type UpdateTagKeyRequest = components["schemas"]["UpdateTagKeyRequest"];
export type UpdateTeamMemberRequest = components["schemas"]["UpdateTeamMemberRequest"];
export type UpdateTeamReportDefaultsRequest = components["schemas"]["UpdateTeamReportDefaultsRequest"];
export type UpdateTeamRequest = components["schemas"]["UpdateTeamRequest"];
export type UpdateTeamWorkspaceAccessRequest = components["schemas"]["UpdateTeamWorkspaceAccessRequest"];
export type UpdateTeamsChannelRequest = components["schemas"]["UpdateTeamsChannelRequest"];
export type UpdateTextWidgetRequest = components["schemas"]["UpdateTextWidgetRequest"];
export type UpdateVirtualTagRequest = components["schemas"]["UpdateVirtualTagRequest"];
export type UpdateWebhookChannelRequest = components["schemas"]["UpdateWebhookChannelRequest"];
export type UpdateWidgetChangesOptionsRequest = components["schemas"]["UpdateWidgetChangesOptionsRequest"];
export type UpdateWidgetChartOptionsRequest = components["schemas"]["UpdateWidgetChartOptionsRequest"];
export type UpdateWidgetKpiOptionsRequest = components["schemas"]["UpdateWidgetKpiOptionsRequest"];
export type UpdateWidgetOptionsRequest = components["schemas"]["UpdateWidgetOptionsRequest"];
export type UpdateWidgetPositionRequest = components["schemas"]["UpdateWidgetPositionRequest"];
export type UpdateWidgetRangeRequest = components["schemas"]["UpdateWidgetRangeRequest"];
export type UpdateWidgetTableOptionsRequest = components["schemas"]["UpdateWidgetTableOptionsRequest"];
export type UpdateWorkspaceConnectionRequest = components["schemas"]["UpdateWorkspaceConnectionRequest"];
export type UpdateWorkspaceReportDefaultsRequest = components["schemas"]["UpdateWorkspaceReportDefaultsRequest"];
export type UpdateWorkspaceRequest = components["schemas"]["UpdateWorkspaceRequest"];
export type UploadCustomCostsRequest = components["schemas"]["UploadCustomCostsRequest"];
export type Usage = components["schemas"]["Usage"];
export type UsageHistoryEntry = components["schemas"]["UsageHistoryEntry"];
export type User = components["schemas"]["User"];
export type UserPage = components["schemas"]["UserPage"];
export type UserPublicId = components["schemas"]["UserPublicId"];
export type UserStatus = components["schemas"]["UserStatus"];
export type VirtualTag = components["schemas"]["VirtualTag"];
export type VirtualTagPage = components["schemas"]["VirtualTagPage"];
export type VirtualTagPreview = components["schemas"]["VirtualTagPreview"];
export type VirtualTagPreviewValue = components["schemas"]["VirtualTagPreviewValue"];
export type VirtualTagPublicId = components["schemas"]["VirtualTagPublicId"];
export type VirtualTagRule = components["schemas"]["VirtualTagRule"];
export type VirtualTagRuleClaim = components["schemas"]["VirtualTagRuleClaim"];
export type VirtualTagRuleOverlap = components["schemas"]["VirtualTagRuleOverlap"];
export type VirtualTagRuleRequest = components["schemas"]["VirtualTagRuleRequest"];
export type VirtualTagValueMapping = components["schemas"]["VirtualTagValueMapping"];
export type VirtualTagValueMappingRequest = components["schemas"]["VirtualTagValueMappingRequest"];
export type VirtualTagValueSource = components["schemas"]["VirtualTagValueSource"];
export type WebhookChannel = components["schemas"]["WebhookChannel"];
export type WebhookChannelRequest = components["schemas"]["WebhookChannelRequest"];
export type WeekOfMonth = components["schemas"]["WeekOfMonth"];
export type WidgetChangesOptions = components["schemas"]["WidgetChangesOptions"];
export type WidgetChangesOptionsRequest = components["schemas"]["WidgetChangesOptionsRequest"];
export type WidgetChartOptions = components["schemas"]["WidgetChartOptions"];
export type WidgetChartOptionsRequest = components["schemas"]["WidgetChartOptionsRequest"];
export type WidgetDisplay = components["schemas"]["WidgetDisplay"];
export type WidgetKpiOptions = components["schemas"]["WidgetKpiOptions"];
export type WidgetKpiOptionsRequest = components["schemas"]["WidgetKpiOptionsRequest"];
export type WidgetOptions = components["schemas"]["WidgetOptions"];
export type WidgetOptionsRequest = components["schemas"]["WidgetOptionsRequest"];
export type WidgetPosition = components["schemas"]["WidgetPosition"];
export type WidgetPositionRequest = components["schemas"]["WidgetPositionRequest"];
export type WidgetRange = components["schemas"]["WidgetRange"];
export type WidgetRangeRequest = components["schemas"]["WidgetRangeRequest"];
export type WidgetSkipReason = components["schemas"]["WidgetSkipReason"];
export type WidgetTableOptions = components["schemas"]["WidgetTableOptions"];
export type WidgetTableOptionsRequest = components["schemas"]["WidgetTableOptionsRequest"];
export type WidgetTableSort = components["schemas"]["WidgetTableSort"];
export type WidgetTableView = components["schemas"]["WidgetTableView"];
export type WidgetType = components["schemas"]["WidgetType"];
export type WidgetUnavailableReason = components["schemas"]["WidgetUnavailableReason"];
export type Workspace = components["schemas"]["Workspace"];
export type WorkspaceAccessLevel = components["schemas"]["WorkspaceAccessLevel"];
export type WorkspaceComparisonMode = components["schemas"]["WorkspaceComparisonMode"];
export type WorkspaceConnection = components["schemas"]["WorkspaceConnection"];
export type WorkspaceConnectionPage = components["schemas"]["WorkspaceConnectionPage"];
export type WorkspaceConnectionPublicId = components["schemas"]["WorkspaceConnectionPublicId"];
export type WorkspaceConversionMethod = components["schemas"]["WorkspaceConversionMethod"];
export type WorkspacePage = components["schemas"]["WorkspacePage"];
export type WorkspacePublicId = components["schemas"]["WorkspacePublicId"];
export type WorkspaceReportDefaults = components["schemas"]["WorkspaceReportDefaults"];
export type WorkspaceReportDefaultsRequest = components["schemas"]["WorkspaceReportDefaultsRequest"];

class AiUsageResource extends Resource {
  /**
   * Send AI usage.
   *
   * Adds the tokens your own application used to the token's workspace, by day, feature, team, customer and
   * environment. The cost is yours when you send one, and otherwise the tokens at the maker's list price. A model
   * without a known price has no cost. Both are estimates and never part of a bill, report or budget. A request
   * sent twice counts once, so give each call its own time. A label longer than 256 characters or holding an @ is
   * stored empty. It takes a workspace token: an organization token is refused with 403.
   *
   * Needs a token with `sendAiUsage` on the workspace.
   *
   * It sends `POST /v1/ai-usage`.
   */
  send(body: SendAiUsageRequest, options?: RequestOptions): Promise<AiUsageReceipt> {
    return this._send("POST", "/v1/ai-usage", { body, options });
  }

  /**
   * Send AI usage metrics.
   *
   * Accepts an OpenTelemetry metrics export (OTLP over HTTP, protobuf or JSON, optionally gzip-compressed) from
   * Claude Code or Codex and adds its tokens and estimated cost to the token's workspace, by day. Point the tool's
   * metrics exporter at this URL. It counts `claude_code.token.usage`, `claude_code.cost.usage` and
   * `codex.turn.token_usage`, and ignores every other metric. Codex sends no cost, so its tokens are estimated at
   * the model's list price, and have no estimate where a price is missing. It keeps only the model and the team,
   * and from Claude Code alone also the query source, agent, skill, repository name and reasoning effort. A
   * request sent twice counts once. Data points it refuses, such as cumulative ones or ones older than seven days,
   * are named in `partialSuccess`. Codex's `total` and `reasoning_output` repeat its other token types and are
   * skipped without being named. The answer comes in the format of the request, protobuf or JSON. It takes a
   * workspace token: an organization token is refused with 403.
   *
   * Needs a token with `sendAiUsage` on the workspace.
   *
   * It sends `POST /v1/ai-usage/otlp/v1/metrics`.
   */
  sendMetrics(body: AiUsageMetricsExport = {}, options?: RequestOptions): Promise<AiUsageMetrics> {
    return this._send("POST", "/v1/ai-usage/otlp/v1/metrics", { body, options });
  }
}

class AllocationResource extends Resource {
  /**
   * Get allocation coverage.
   *
   * Answers the cost the saved rules allocate in the window, per currency and segment, on billed or effective
   * cost, whichever `costBasis` names or the workspace's reports default to.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/allocation/coverage`.
   */
  getCoverage(query: Query<"GetAllocationCoverage"> = {}, options?: RequestOptions): Promise<AllocationCoverage> {
    return this._send("GET", "/v1/allocation/coverage", { query, options });
  }

  /**
   * Trace a cost line.
   *
   * What the workspace's virtual tags and allocation rules make of one cost line you type: each virtual tag's
   * value and the tag key, rule or default that gave it, the rule and segment that claim the line, and each lookup
   * table column's value with the tag, entry, pattern or default that gave it, and, for a pool split by a business
   * metric, the line's group and each segment's share of it or why it stays undistributed. With
   * `draftVirtualTagId` it also traces the draft of that tag the console saved, which needs `manageTags`; with
   * `candidateRule` it says whether an unsaved rule would claim the line at its priority, which needs what the
   * rule preview needs of its filter. It reads no cost but the quantity a split by measured usage needs, and
   * writes nothing. 409 when `draftVirtualTagId` names a tag without a draft.
   *
   * Needs a token with `viewCostAllocation` on the workspace for every line, `manageTags` too to trace a tag's
   * draft (draftVirtualTagId), and `viewCosts` too to try an unsaved rule (candidateRule).
   *
   * It sends `POST /v1/allocation/trace`.
   */
  traceCostLine(body: TraceCostLineRequest, options?: RequestOptions): Promise<CostLineTrace> {
    return this._send("POST", "/v1/allocation/trace", { body, options });
  }
}

class AllocationRulesResource extends Resource {
  /**
   * List allocation rules.
   *
   * Returns the workspace's rules in compiled precedence order, paged. The order is the meaning of the set, so
   * reading every page in turn is also the export.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/allocation-rules`.
   */
  list(query: Query<"ListAllocationRules"> = {}, options?: RequestOptions): List<AllocationRulePage> {
    return this._list("/v1/allocation-rules", { query, options });
  }

  /**
   * Create an allocation rule.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `POST /v1/allocation-rules`.
   */
  create(body: CreateAllocationRuleRequest, options?: CreateOptions): Promise<Versioned<AllocationRule>> {
    return this._sendVersioned("POST", "/v1/allocation-rules", { body, options });
  }

  /**
   * Get an allocation rule.
   *
   * Returns one allocation rule as the list of rules answers it.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/allocation-rules/{allocationRuleId}`.
   *
   * @param allocationRuleId The allocation rule's ID.
   */
  get(allocationRuleId: string, options?: RequestOptions): Promise<Versioned<AllocationRule>> {
    return this._sendVersioned("GET", "/v1/allocation-rules/{allocationRuleId}", { ids: { allocationRuleId }, options });
  }

  /**
   * Update allocation rule.
   *
   * Changes the fields the body names, and a field left out keeps its value. A rule always has each of them, so
   * null is refused. isEnabled turns the rule on or off in one write with the other fields. Rules are read at
   * query time, so a change restates every past month at once.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `PATCH /v1/allocation-rules/{allocationRuleId}`.
   *
   * @param allocationRuleId The allocation rule's ID.
   */
  update(allocationRuleId: string, body: UpdateAllocationRuleRequest = {}, options?: VersionOptions): Promise<Versioned<AllocationRule>> {
    return this._sendVersioned("PATCH", "/v1/allocation-rules/{allocationRuleId}", { ids: { allocationRuleId }, body, options });
  }

  /**
   * Delete an allocation rule.
   *
   * Allocation is evaluated at query time, so removing a rule restates every past month immediately.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `DELETE /v1/allocation-rules/{allocationRuleId}`.
   *
   * @param allocationRuleId The allocation rule's ID.
   */
  delete(allocationRuleId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/allocation-rules/{allocationRuleId}", { ids: { allocationRuleId }, options });
  }

  /**
   * Preview an allocation rule.
   *
   * Computes what the rule would move without creating it, on billed cost, so compare its percentages with the
   * allocation coverage of `costBasis` `billed`. Allocation is evaluated at query time, so enabling a rule
   * restates history immediately. With `allocationRuleId` it previews an edit of that rule, which answers 404 when
   * the workspace has no such rule. It reads the workspace's committed cost, so it needs `viewCosts` as a cost
   * read does.
   *
   * Needs a token with `viewCosts` and `viewCostAllocation` on the workspace.
   *
   * It sends `POST /v1/allocation-rules/preview`.
   */
  preview(body: PreviewAllocationRuleRequest, options?: RequestOptions): Promise<AllocationRulePreview> {
    return this._send("POST", "/v1/allocation-rules/preview", { body, options });
  }
}

class AnomaliesResource extends Resource {
  /**
   * Get anomaly.
   *
   * Returns one detected cost anomaly as the list of anomalies answers it. An anomaly the token may not read
   * answers 404, as one that does not exist does.
   *
   * Needs a token with `viewAnomalies`; a workspace token reads one of its own workspace only.
   *
   * It sends `GET /v1/anomalies/{anomalyId}`.
   *
   * @param anomalyId The anomaly's ID.
   */
  get(anomalyId: string, options?: RequestOptions): Promise<Versioned<Anomaly>> {
    return this._sendVersioned("GET", "/v1/anomalies/{anomalyId}", { ids: { anomalyId }, options });
  }

  /**
   * Update anomaly.
   *
   * Sets the status of an anomaly, whatever it is now: acknowledges, archives, ignores or reopens it, and answers
   * it as it is then. Setting a status clears the `statusReason` of an anomaly Costnative archived, and
   * acknowledging an acknowledged one sets a new `acknowledgedAt`. Detection no longer changes the status
   * afterwards. A body without a status changes nothing.
   *
   * Needs a token with `acknowledgeAnomaly` on the workspace.
   *
   * It sends `PATCH /v1/anomalies/{anomalyId}`.
   *
   * @param anomalyId The anomaly's ID.
   */
  update(anomalyId: string, body: UpdateAnomalyRequest = {}, options?: VersionOptions): Promise<Versioned<Anomaly>> {
    return this._sendVersioned("PATCH", "/v1/anomalies/{anomalyId}", { ids: { anomalyId }, body, options });
  }

  /**
   * List anomalies.
   *
   * Returns detected cost anomalies, newest charge date first. With workspaceId, only that workspace's; an unknown
   * workspaceId, or one of connectionIds not linked to it, answers 404, and a workspace the token may not view
   * anomalies in answers 403. An unknown ID in connectionIds answers 404.
   *
   * Needs a token with `viewAnomalies`; a workspace token lists its own workspace only.
   *
   * It sends `GET /v1/anomalies`.
   */
  list(query: Query<"ListAnomalies"> = {}, options?: RequestOptions): List<AnomalyPage> {
    return this._list("/v1/anomalies", { query, options });
  }
}

class AuditLogsResource extends Resource {
  /**
   * List audit log.
   *
   * Returns the organization's audit log, newest first: what members, API tokens and the system changed.
   *
   * Needs an organization token with `viewAuditLog`.
   *
   * It sends `GET /v1/audit-logs`.
   */
  list(query: Query<"ListAuditLogs"> = {}, options?: RequestOptions): List<AuditLogEntryPage> {
    return this._list("/v1/audit-logs", { query, options });
  }
}

class BigqueryResource extends Resource {
  /**
   * Get BigQuery job.
   *
   * Returns one finished query job with what it cost and, only where its connection turned statements on, its
   * statement, the tables it read and its stages, read from Google for this request and neither stored nor logged.
   * A job not kept for a project the workspace reads answers 404.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/bigquery/jobs/{jobId}`.
   *
   * @param jobId The job's ID.
   */
  getJob(jobId: string, query: Query<"GetBigQueryJob">, options?: RequestOptions): Promise<BigQueryJobDetail> {
    return this._send("GET", "/v1/bigquery/jobs/{jobId}", { ids: { jobId }, query, options });
  }

  /**
   * List BigQuery jobs.
   *
   * Returns the finished query jobs of the Google Cloud projects the workspace's connections name for their
   * BigQuery jobs, with each job's share of the day's billed query cost and the slot-hours it used per tebibyte
   * billed, job by job or grouped by a label. The rows are ordered by sort, highest first, and jobs that tie are
   * newest first. It lists at most 500 rows over its pages, and meta totals every job, the failed or stopped ones,
   * and the query cost no job explains.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/bigquery/jobs`.
   */
  listJobs(query: Query<"ListBigQueryJobs"> = {}, options?: RequestOptions): List<BigQueryJobPage> {
    return this._list("/v1/bigquery/jobs", { query, options });
  }
}

class BilledResourcesResource extends Resource {
  /**
   * List the resources on the bill.
   *
   * Returns the resources the workspace's bills charged over its last 30 days, today included, the largest cost
   * first, each with its cost, its first and last billed day, its owner, whether it meets the workspace's tag
   * policy and its open savings findings. Resources that cost nothing to run are not on a bill, and neither is the
   * resource of a charge that names none, such as tax or support. The cost is effective cost with tax and without
   * credits and refunds, whatever the workspace's report default is. `meta` names the days and the cost read. A
   * resource billed in two accounts, or in two currencies that are not converted, is one item for each.
   * `savingsFindings` is null for a token that may not view findings.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/billed-resources`.
   */
  list(query: Query<"ListBilledResources"> = {}, options?: RequestOptions): List<BilledResourcePage> {
    return this._list("/v1/billed-resources", { query, options });
  }
}

class BudgetsResource extends Resource {
  /**
   * List budget versions.
   *
   * Returns the saved versions of the budget's amounts, oldest first. Get budget version answers the amounts of
   * one.
   *
   * Needs a token with `viewBudgets` on the workspace.
   *
   * It sends `GET /v1/budgets/{budgetId}/versions`.
   *
   * @param budgetId The budget's ID.
   */
  listVersions(budgetId: string, query: Query<"ListBudgetVersions"> = {}, options?: RequestOptions): List<BudgetVersionPage> {
    return this._list("/v1/budgets/{budgetId}/versions", { ids: { budgetId }, query, options });
  }

  /**
   * Create budget version.
   *
   * Saves the budget's amounts as they stand, its periods and its lines', as a named version, and returns that
   * version. It keeps its amounts until it is activated; the active version, if any, stays active. A budget holds
   * at most 12 versions, which List budget versions answers.
   *
   * Needs a token with `updateBudget` on the workspace.
   *
   * It sends `POST /v1/budgets/{budgetId}/versions`.
   *
   * @param budgetId The budget's ID.
   */
  createVersion(budgetId: string, body: CreateBudgetVersionRequest, options?: CreateOptions & VersionOptions): Promise<Versioned<BudgetVersionDetail>> {
    return this._sendVersioned("POST", "/v1/budgets/{budgetId}/versions", { ids: { budgetId }, body, options });
  }

  /**
   * Get budget version.
   *
   * Returns a saved version with the amounts it keeps, its periods and its lines', which activating it copies into
   * the budget.
   *
   * Needs a token with `viewBudgets` on the workspace.
   *
   * It sends `GET /v1/budgets/{budgetId}/versions/{versionId}`.
   *
   * @param budgetId The budget's ID.
   * @param versionId The version's ID.
   */
  getVersion(budgetId: string, versionId: string, options?: RequestOptions): Promise<Versioned<BudgetVersionDetail>> {
    return this._sendVersioned("GET", "/v1/budgets/{budgetId}/versions/{versionId}", { ids: { budgetId, versionId }, options });
  }

  /**
   * Delete budget version.
   *
   * Deletes a saved version; the budget's amounts stay as they are, even when the version was the active one.
   *
   * Needs a token with `updateBudget` on the workspace.
   *
   * It sends `DELETE /v1/budgets/{budgetId}/versions/{versionId}`.
   *
   * @param budgetId The budget's ID.
   * @param versionId The version's ID.
   */
  deleteVersion(budgetId: string, versionId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/budgets/{budgetId}/versions/{versionId}", { ids: { budgetId, versionId }, options });
  }

  /**
   * Activate budget version.
   *
   * Copies a saved version's amounts into the budget and makes it the active version, so later amount edits
   * rewrite it. A budget stores at most 6,000 line amounts, its lines times its periods, and a version that would
   * store more is refused with 400. A fired threshold the new amounts no longer reach is armed again, as an amount
   * edit does. The budget's spend needs viewCosts on the workspace, as reading it does.
   *
   * Needs a token with `updateBudget` on the workspace.
   *
   * It sends `POST /v1/budgets/{budgetId}/versions/{versionId}/activate`.
   *
   * @param budgetId The budget's ID.
   * @param versionId The version's ID.
   */
  activateVersion(budgetId: string, versionId: string, options?: VersionOptions): Promise<Versioned<Budget>> {
    return this._sendVersioned("POST", "/v1/budgets/{budgetId}/versions/{versionId}/activate", { ids: { budgetId, versionId }, options });
  }

  /**
   * Get budget grid.
   *
   * Returns a cost budget's budget, actual spend through today, forecast and variance for its total, each line and
   * everything else, for up to 12 periods, in the live amounts or a saved version's. The forecast is the total's
   * alone, for the current period and later ones ending within six months, and its two bounds hold about four of
   * five outcomes; more than three months ahead they are a rough guide. The actual cost, forecast and variance
   * need viewCosts on the workspace: without it they are null and spendAvailability is restricted. A usage budget
   * has no grid and is refused with 400. Without startDate it shows the latest periods, none of a budget that
   * ended more than six periods ago.
   *
   * Needs a token with `viewBudgets` on the workspace.
   *
   * It sends `GET /v1/budgets/{budgetId}/grid`.
   *
   * @param budgetId The budget's ID.
   */
  getGrid(budgetId: string, query: Query<"GetBudgetGrid"> = {}, options?: RequestOptions): Promise<Versioned<BudgetGrid>> {
    return this._sendVersioned("GET", "/v1/budgets/{budgetId}/grid", { ids: { budgetId }, query, options });
  }

  /**
   * List budgets.
   *
   * Returns all budgets, newest first, optionally filtered by workspace. A budget's spend, status and whether a
   * threshold fired need viewCosts on its workspace: without it spendAvailability is restricted.
   *
   * Needs a token with `viewBudgets`; a workspace token lists its own workspace only.
   *
   * It sends `GET /v1/budgets`.
   */
  list(query: Query<"ListBudgets"> = {}, options?: RequestOptions): List<BudgetPage> {
    return this._list("/v1/budgets", { query, options });
  }

  /**
   * Create budget.
   *
   * Creates a budget over a workspace, a segment or a saved cost report: a start date, a cadence of N days, weeks,
   * months or years, and one amount for every period or an amount per period, with optional alert thresholds on
   * the spend so far or on the forecast for the period's end, and notification channels. A usage budget (measure
   * usage) counts one usage unit on a saved cost report's rows instead of money, and takes no forecast threshold;
   * a report holds at most one cost and one usage budget. A cost budget can split by one cost dimension into up to
   * 50 lines, each one value of it with its own amounts, owning team and channels; everything else is each
   * period's amount minus its lines. With isOpenEnded false the budget ends after its last stored period. A
   * workspace or segment cost budget counts the costBasis chosen, effective when left out. Its spend, status and
   * whether a threshold fired need viewCosts on the workspace: without it spendAvailability is restricted.
   *
   * Needs a token with `createBudget` on the workspace.
   *
   * It sends `POST /v1/budgets`.
   */
  create(body: CreateBudgetRequest, options?: CreateOptions): Promise<Versioned<Budget>> {
    return this._sendVersioned("POST", "/v1/budgets", { body, options });
  }

  /**
   * Get budget.
   *
   * Returns a specific budget with current spend. Its spend, status and whether a threshold fired need viewCosts
   * on the workspace: without it spendAvailability is restricted.
   *
   * Needs a token with `viewBudgets` on the workspace.
   *
   * It sends `GET /v1/budgets/{budgetId}`.
   *
   * @param budgetId The budget's ID.
   */
  get(budgetId: string, options?: RequestOptions): Promise<Versioned<Budget>> {
    return this._sendVersioned("GET", "/v1/budgets/{budgetId}", { ids: { budgetId }, options });
  }

  /**
   * Update budget.
   *
   * Changes the fields the body names, in place. A field left out keeps its value. A null segmentId or
   * costReportId returns the budget to the whole workspace, a null splitBy removes the split with every line,
   * empty lines remove them all, and a null messageNote or notifyUserId removes it. The workspace, currency, start
   * date, cadence and measure are fixed once created, and a usage budget keeps a cost report. Alerts replace the
   * thresholds: one kept at the same percent and basis keeps whether it fired this period. Lines replace the lines
   * by value: a kept value keeps whether it fired this period and its amounts in saved versions. Its spend, status
   * and whether a threshold fired need viewCosts on the workspace: without it spendAvailability is restricted.
   *
   * Needs a token with `updateBudget` on the workspace.
   *
   * It sends `PATCH /v1/budgets/{budgetId}`.
   *
   * @param budgetId The budget's ID.
   */
  update(budgetId: string, body: UpdateBudgetRequest = {}, options?: VersionOptions): Promise<Versioned<Budget>> {
    return this._sendVersioned("PATCH", "/v1/budgets/{budgetId}", { ids: { budgetId }, body, options });
  }

  /**
   * Delete budget.
   *
   * Deletes a budget and its alert configuration.
   *
   * Needs a token with `deleteBudget` on the workspace.
   *
   * It sends `DELETE /v1/budgets/{budgetId}`.
   *
   * @param budgetId The budget's ID.
   */
  delete(budgetId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/budgets/{budgetId}", { ids: { budgetId }, options });
  }
}

class BusinessMetricsResource extends Resource {
  /**
   * List business metrics.
   *
   * Returns a workspace's business metrics, by name.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/business-metrics`.
   */
  list(query: Query<"ListBusinessMetrics"> = {}, options?: RequestOptions): List<BusinessMetricPage> {
    return this._list("/v1/business-metrics", { query, options });
  }

  /**
   * Create business metric.
   *
   * Creates a business metric whose values, by the day or by the UTC hour, a cost report divides cost by. A
   * workspace holds a bounded number of metrics: past it, the request is refused with 422 limit_exceeded.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `POST /v1/business-metrics`.
   */
  create(body: CreateBusinessMetricRequest, options?: CreateOptions): Promise<Versioned<BusinessMetric>> {
    return this._sendVersioned("POST", "/v1/business-metrics", { body, options });
  }

  /**
   * Get business metric.
   *
   * Returns one business metric.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/business-metrics/{businessMetricId}`.
   *
   * @param businessMetricId The business metric's ID.
   */
  get(businessMetricId: string, options?: RequestOptions): Promise<Versioned<BusinessMetric>> {
    return this._sendVersioned("GET", "/v1/business-metrics/{businessMetricId}", { ids: { businessMetricId }, options });
  }

  /**
   * Update business metric.
   *
   * Changes the fields the body names, and a field left out keeps its value. A metric always has each of them, so
   * null is refused. Its label columns and its granularity stay as they were created. The unit stays too while a
   * shared segment measures its cost in it: 409.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `PATCH /v1/business-metrics/{businessMetricId}`.
   *
   * @param businessMetricId The business metric's ID.
   */
  update(businessMetricId: string, body: UpdateBusinessMetricRequest = {}, options?: VersionOptions): Promise<Versioned<BusinessMetric>> {
    return this._sendVersioned("PATCH", "/v1/business-metrics/{businessMetricId}", { ids: { businessMetricId }, body, options });
  }

  /**
   * Delete business metric.
   *
   * Deletes a business metric and its values. A report charting its unit cost goes back to cost alone. Refused
   * with 409 while a shared segment splits its cost by the metric.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `DELETE /v1/business-metrics/{businessMetricId}`.
   *
   * @param businessMetricId The business metric's ID.
   */
  delete(businessMetricId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/business-metrics/{businessMetricId}", { ids: { businessMetricId }, options });
  }

  /**
   * List business metric values.
   *
   * Returns a business metric's values between two days, both included, by day, or by hour for a metric kept by
   * the hour, earliest first and then by labels. `hour` is refused with 400 for a metric by the day.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/business-metrics/{businessMetricId}/values`.
   *
   * @param businessMetricId The business metric's ID.
   */
  listValues(businessMetricId: string, query: Query<"ListBusinessMetricValues"> = {}, options?: RequestOptions): List<BusinessMetricValuePage> {
    return this._list("/v1/business-metrics/{businessMetricId}/values", { ids: { businessMetricId }, query, options });
  }

  /**
   * Import business metric values.
   *
   * Stores dated values, each replacing the amount the metric holds for its day and labels, so a repeated request
   * changes nothing. A metric by the hour takes the UTC hour of each value and rolls each day up from its hours;
   * it keeps the days for good and the hours for 62 days, so an hour of a day whose hours are gone is refused
   * whole with 422 business_rule_violation. An organization stores a bounded number of values across all its
   * metrics: a request that would add past it is refused whole with 422 limit_exceeded, and one that only replaces
   * stored values always passes. A metric that a source fills, a connection or the workspace's AI usage, takes no
   * import: 409.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `POST /v1/business-metrics/{businessMetricId}/values`.
   *
   * @param businessMetricId The business metric's ID.
   */
  importValues(businessMetricId: string, body: ImportBusinessMetricValuesRequest, options?: RequestOptions): Promise<BusinessMetricImport> {
    return this._send("POST", "/v1/business-metrics/{businessMetricId}/values", { ids: { businessMetricId }, body, options });
  }

  /**
   * Delete business metric values.
   *
   * Deletes every value of a business metric from startDate through endDate, both included and both required, and
   * answers how many daily values went. A metric by the hour loses the UTC hours of those days with them. Deleted
   * values are gone: a report reads those days as the metric's gap fill says. A metric that a source fills, a
   * connection or the workspace's AI usage, keeps its values: 409.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `DELETE /v1/business-metrics/{businessMetricId}/values`.
   *
   * @param businessMetricId The business metric's ID.
   */
  deleteValues(businessMetricId: string, query: Query<"DeleteBusinessMetricValues">, options?: RequestOptions): Promise<BusinessMetricValuesDeleted> {
    return this._send("DELETE", "/v1/business-metrics/{businessMetricId}/values", { ids: { businessMetricId }, query, options });
  }

  /**
   * Set business metric source.
   *
   * Fills a business metric every day, in place of any source it has: from one of the organization's connections
   * or from the AI usage the workspace's own tools report, as type says. Before anything is saved, the source's
   * last seven closed days are read to check the query, which can take up to 90 seconds for a connection; nothing
   * is stored by the check. A provider that does not answer it in that time is answered 503, and nothing is saved.
   * A saved source reads the metric's history from the start and then every day, and the metric takes no import
   * while it stands. Sending the query the metric already reads answers the stored source and reads nothing. Each
   * check of a connection is one of the 30 connection checks an organization runs an hour, which credential tests
   * share, so a client that repeats a request answered 503 spends one more. 201 when the metric had no source, 200
   * when it had one.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace to set a source, and `viewCosts` too where it is
   * the workspace's AI usage. It also needs an organization token with `manageConnections` to read a connection,
   * or to replace a source that reads one.
   *
   * It sends `PUT /v1/business-metrics/{businessMetricId}/source`.
   *
   * @param businessMetricId The business metric's ID.
   */
  setSource(businessMetricId: string, body: SetBusinessMetricSourceRequest, options?: RequestOptions): Promise<BusinessMetricSource> {
    return this._send("PUT", "/v1/business-metrics/{businessMetricId}/source", { ids: { businessMetricId }, body, options });
  }

  /**
   * Remove business metric source.
   *
   * Stops filling a business metric from its connection or the workspace's AI usage. Its values stay, and imports
   * are accepted again. A metric with no source answers 204 too.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace. It also needs an organization token with
   * `manageConnections` to remove a source that reads a connection.
   *
   * It sends `DELETE /v1/business-metrics/{businessMetricId}/source`.
   *
   * @param businessMetricId The business metric's ID.
   */
  removeSource(businessMetricId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/business-metrics/{businessMetricId}/source", { ids: { businessMetricId }, options });
  }
}

class CalculationsResource extends Resource {
  /**
   * List calculations.
   *
   * Returns a workspace's calculations by name.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/calculations`.
   */
  list(query: Query<"ListCalculations"> = {}, options?: RequestOptions): List<CalculationPage> {
    return this._list("/v1/calculations", { query, options });
  }

  /**
   * Create calculation.
   *
   * Creates a calculation, a figure such as a cache hit rate that any cost report of the workspace reads over its
   * own rows. A workspace holds a bounded number of calculations: past it, the request is refused with 422
   * limit_exceeded.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `POST /v1/calculations`.
   */
  create(body: CreateCalculationRequest, options?: CreateOptions): Promise<Versioned<Calculation>> {
    return this._sendVersioned("POST", "/v1/calculations", { body, options });
  }

  /**
   * Get calculation.
   *
   * Returns a calculation's definition.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/calculations/{calculationId}`.
   *
   * @param calculationId The calculation's ID.
   */
  get(calculationId: string, options?: RequestOptions): Promise<Versioned<Calculation>> {
    return this._sendVersioned("GET", "/v1/calculations/{calculationId}", { ids: { calculationId }, options });
  }

  /**
   * Update calculation.
   *
   * Changes the fields the body names. A field left out keeps its value and a null description clears it. The
   * inputs are replaced whole, and the result is checked as one definition. A share link shows its report's
   * calculations as they are saved, so changing the figure of one a live link shows reads cost.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace. It also needs `viewCosts` to change what a live
   * share link shows.
   *
   * It sends `PATCH /v1/calculations/{calculationId}`.
   *
   * @param calculationId The calculation's ID.
   */
  update(calculationId: string, body: UpdateCalculationRequest = {}, options?: VersionOptions): Promise<Versioned<Calculation>> {
    return this._sendVersioned("PATCH", "/v1/calculations/{calculationId}", { ids: { calculationId }, body, options });
  }

  /**
   * Delete calculation.
   *
   * Deletes a calculation. Refused with 409 in_use, naming them, while cost reports or dashboards read it.
   *
   * Needs a token with `manageBusinessMetrics` on the workspace.
   *
   * It sends `DELETE /v1/calculations/{calculationId}`.
   *
   * @param calculationId The calculation's ID.
   */
  delete(calculationId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/calculations/{calculationId}", { ids: { calculationId }, options });
  }
}

class ChangeEventsResource extends Resource {
  /**
   * List change events.
   *
   * Returns the changes the workspace's connections reported whose UTC day falls in the range, newest first:
   * production deployments and merged pull requests from GitHub, and commitments starting or ending on the bill. A
   * commitment's events list only where the workspace reads its whole connection, because a commitment discounts
   * accounts beyond the one holding it. The pages hold at most the range's 2,000 newest events; a shorter range
   * reaches older ones.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/change-events`.
   */
  list(query: Query<"ListChangeEvents">, options?: RequestOptions): List<ChangeEventPage> {
    return this._list("/v1/change-events", { query, options });
  }
}

class CommitmentsResource extends Resource {
  /**
   * Get commitment coverage.
   *
   * Returns how much of the workspace's eligible usage commitments covered, the effective savings rate and the
   * commitment left unused over a window, per bin, provider and group and in total, at amortized cost in the
   * workspace's target currency.
   *
   * Needs a token with `viewCosts` on the workspace. It also needs `viewCostReports` to read cost through a saved
   * filter.
   *
   * It sends `GET /v1/commitments/coverage`.
   */
  getCoverage(query: Query<"GetCommitmentCoverage"> = {}, options?: RequestOptions): Promise<CommitmentCoverage> {
    return this._send("GET", "/v1/commitments/coverage", { query, options });
  }

  /**
   * List commitments.
   *
   * Returns the reservations, savings plans and committed use discounts held through the workspace's connections,
   * narrowed to the accounts the workspace reads of each, by end date, earliest first and those without an end
   * last. It holds at most 5,000: those still running, soonest end first, before those that have ended.
   * `meta.unreadConnections` names the Azure connections whose provider refused to list theirs, with what to
   * grant.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/commitments`.
   */
  list(query: Query<"ListCommitments"> = {}, options?: RequestOptions): List<CommitmentPage> {
    return this._list("/v1/commitments", { query, options });
  }
}

class ConnectionsResource extends Resource {
  /**
   * List connections.
   *
   * Returns the organization's connections, by name.
   *
   * Needs a token with `viewConnections`; a workspace token lists its own workspace only.
   *
   * It sends `GET /v1/connections`.
   */
  list(query: Query<"ListConnections"> = {}, options?: RequestOptions): List<ConnectionPage> {
    return this._list("/v1/connections", { query, options });
  }

  /**
   * Create connection.
   *
   * Connects a new cloud provider, platform or custom source for cost monitoring.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `POST /v1/connections`.
   */
  create(body: CreateConnectionRequest, options?: CreateOptions): Promise<Versioned<Connection>> {
    return this._sendVersioned("POST", "/v1/connections", { body, options });
  }

  /**
   * Get connection.
   *
   * Returns one connection as the list of connections answers it. A connection the token may not read answers 404,
   * as one that does not exist does. A workspace token gets no `ETag`, because it cannot change a connection.
   *
   * Needs a token with `viewConnections`; a workspace token reads one of its own workspace only.
   *
   * It sends `GET /v1/connections/{connectionId}`.
   *
   * @param connectionId The connection's ID.
   */
  get(connectionId: string, options?: RequestOptions): Promise<Versioned<Connection>> {
    return this._sendVersioned("GET", "/v1/connections/{connectionId}", { ids: { connectionId }, options });
  }

  /**
   * Update connection.
   *
   * Changes the fields the body names, in place. A field left out keeps its value, a null description, accountId
   * or settings removes it, and settings, credentials or customProvider replace what is stored whole. A change
   * that another write to the connection overtook, or whose credentials or settings changed while the new
   * credentials or export location were verified, answers 409 concurrency_conflict and changes nothing. No answer
   * shows a connection's credentials.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `PATCH /v1/connections/{connectionId}`.
   *
   * @param connectionId The connection's ID.
   */
  update(connectionId: string, body: UpdateConnectionRequest = {}, options?: VersionOptions): Promise<Versioned<Connection>> {
    return this._sendVersioned("PATCH", "/v1/connections/{connectionId}", { ids: { connectionId }, body, options });
  }

  /**
   * Delete connection.
   *
   * Removes a connection: its stored credentials are deleted, every workspace stops counting it at once, and the
   * cost data it imported is then erased. Reports, budgets and alerts stay. This cannot be undone. Refused with
   * 409 concurrency_conflict when another write to the connection overtook the delete.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `DELETE /v1/connections/{connectionId}`.
   *
   * @param connectionId The connection's ID.
   */
  delete(connectionId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/connections/{connectionId}", { ids: { connectionId }, options });
  }

  /**
   * Get connection collection status.
   *
   * Returns one connection's status with its months, newest first, back to the plan's history horizon: each
   * month's rows, billed amount per currency, the latest restatement and the comparison with the provider's own
   * total, and the days (or months) no committed collection covered. Missing means nothing was collected, not that
   * the provider had no cost. Amounts are null, with amountsWithheldReason set, unless the token manages
   * connections or reads the whole connection's cost; a connection without a provider total says so in
   * providerTotal.status rather than showing 0. A connection without a collection status, as a Kubernetes cluster
   * and a metric source have none, answers 404.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/connections/{connectionId}/collection-status`.
   *
   * @param connectionId The connection's ID.
   */
  getCollectionStatus(connectionId: string, options?: RequestOptions): Promise<CollectionStatus> {
    return this._send("GET", "/v1/connections/{connectionId}/collection-status", { ids: { connectionId }, options });
  }

  /**
   * List collection status.
   *
   * Returns every connection of the organization that brings in cost, by name, with how its cost arrives
   * (cadence), when it last imported, the day its data covers through, when its next delivery is due and whether
   * it is late. Once it is late, Costnative sends the notice "Connection out of date". One fed by uploads has no
   * next delivery until its uploads have a rhythm, and one that is not collecting has none. Kubernetes clusters
   * are not listed.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/connections/collection-status`.
   */
  listCollectionStatus(query: Query<"ListCollectionStatus"> = {}, options?: RequestOptions): List<CollectionStatusSummaryPage> {
    return this._list("/v1/connections/collection-status", { query, options });
  }

  /**
   * List connection syncs.
   *
   * Returns the connection's newest 100 syncs that have ended, newest first, paged. A sync with status
   * partiallyCompleted published incomplete data: rejectedRowCount rows could not be imported.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/connections/{connectionId}/syncs`.
   *
   * @param connectionId The connection's ID.
   */
  listSyncs(connectionId: string, query: Query<"ListConnectionSyncs"> = {}, options?: RequestOptions): List<ConnectionSyncPage> {
    return this._list("/v1/connections/{connectionId}/syncs", { ids: { connectionId }, query, options });
  }

  /**
   * Sync connection.
   *
   * Starts a collection of the connection's cost. With isFullSync it collects all the history your plan reaches
   * back to. The answer is the sync as it was asked for: its `status` is `pending`, and it has no ID until it
   * ends. The connection's `status` is `syncing` until then, and the ended sync is the first of its syncs.
   *
   * Needs an organization token with `syncConnections`.
   *
   * It sends `POST /v1/connections/{connectionId}/syncs`.
   *
   * @param connectionId The connection's ID.
   */
  sync(connectionId: string, body: SyncConnectionRequest = {}, options?: RequestOptions): Promise<ConnectionSync> {
    return this._send("POST", "/v1/connections/{connectionId}/syncs", { ids: { connectionId }, body, options });
  }

  /**
   * Test connection.
   *
   * Validates credentials and connectivity to the provider. A test whose provider's credentials or settings
   * changed while it ran answers 409 concurrency_conflict and records nothing. A connection is tested at most once
   * a minute with the same credentials and settings; a test sooner answers 429 rate_limit_exceeded with
   * Retry-After and asks the provider nothing.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `POST /v1/connections/{connectionId}/test`.
   *
   * @param connectionId The connection's ID.
   */
  test(connectionId: string, options?: RequestOptions): Promise<ConnectionTest> {
    return this._send("POST", "/v1/connections/{connectionId}/test", { ids: { connectionId }, options });
  }

  /**
   * List uploads.
   *
   * Returns a custom provider's uploads, newest first, each with the days it covers and what it billed.
   * billedTotals and invoice are null unless the token has manageConnections, or viewCosts in workspaces that
   * together read the whole connection. amountsWithheldReason is then partOfConnection.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/connections/{connectionId}/custom-cost-uploads`.
   *
   * @param connectionId The connection's ID.
   */
  listCustomCostUploads(connectionId: string, query: Query<"ListCustomCostUploads"> = {}, options?: RequestOptions): List<CustomCostUploadPage> {
    return this._list("/v1/connections/{connectionId}/custom-cost-uploads", { ids: { connectionId }, query, options });
  }

  /**
   * Upload cost files.
   *
   * Uploads one run of a FOCUS cost export to a custom provider: every file of the run in a repeated multipart
   * field `file`, each .csv or .csv.gz with the same header, up to 90 MB together. The upload is accepted as
   * pending and processed in the background; if any row is invalid nothing is committed and the upload fails with
   * its errors. A row that conflicts with another line, or whose day a later upload already replaced, is left out
   * while the rest are saved, and the upload is then partiallyCompleted. A completed upload replaces the
   * provider's cost for every day from its first charge to its last. Its rows count toward the organization's
   * monthly volume, one row for each day a cost is spread over, and the upload is checked whole before any day is
   * committed: one that would pass a monthly volume limit set for the organization, or is processed while cost
   * collection is paused, fails and commits nothing. An organization has at most 5 uploads waiting or being
   * processed at once, one deleted before it finished counting for 5 minutes after the delete; a further upload,
   * or one sent once its custom connections have committed the day's cost records or bytes, is refused with 429
   * and nothing is stored. A provider created with `customProvider.uploadFormat` `eInvoice` takes one e-invoice
   * per upload instead: an XRechnung, ZUGFeRD or Factur-X invoice of profile EN 16931 or above, as an .xml file or
   * a PDF that embeds it, up to 20 MiB. It is read when it is received, and refused with its reason if it cannot
   * be. Its lines become the cost; its VAT is shown in the upload's invoice and never counted. A provider collects
   * one seller's invoices: the seller of its first. The identical invoice sent again answers 200 with its first
   * upload, another document under the same number 409, and a corrected invoice (384) replaces the invoice it
   * names, which must be an upload of the provider. One corrected invoice stands for an invoice: a second
   * correction of it, or a document a correction replaced sent again, is refused with 422 naming the correction
   * that stands, and a later change is a corrected invoice naming that one. An invoice that another connection of
   * the organization already holds is refused with 422 naming its upload. A Hetzner import, a provider created
   * with `customProvider.uploadFormat` `hetznerStatement` and its `hetznerCustomerNumber`, takes one Hetzner usage
   * statement per upload instead: the .csv file its detailed usage page downloads, up to 90 MB. It is read with
   * the import's customer number when it is received, and refused naming the format if it is not a statement. Its
   * lines are added as cost at their net amounts and change no other day. The same statement sent again answers
   * 200 with its first upload, and one sharing lines with another live statement upload of the import 409. A
   * provider created with `customProvider.uploadFormat` `mappedCsv` takes cost CSVs in another layout, received as
   * a FOCUS run is and read through the provider's `customProvider.columnMapping`, which names which column fills
   * each cost field, the fixed values, the columns kept as tags, and the file's delimiter, decimal separator, date
   * format and encoding (utf-8 or windows-1252). An upload to such a provider before it has a `columnMapping` is
   * refused with 400 naming it. Each upload keeps the mapping it arrived with, so a later change to it applies
   * from the next upload on.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `POST /v1/connections/{connectionId}/custom-cost-uploads`.
   *
   * @param connectionId The connection's ID.
   */
  uploadCustomCosts(connectionId: string, body: UploadCustomCostsRequest, options?: RequestOptions): Promise<CustomCostUpload> {
    return this._send("POST", "/v1/connections/{connectionId}/custom-cost-uploads", { ids: { connectionId }, body, options });
  }

  /**
   * Get upload.
   *
   * Returns one upload with its status and, when rows were refused or left out, the first errors of its report.
   * billedTotals and invoice are null unless the token has manageConnections, or viewCosts in workspaces that
   * together read the whole connection. amountsWithheldReason is then partOfConnection.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/connections/{connectionId}/custom-cost-uploads/{customCostUploadId}`.
   *
   * @param connectionId The connection's ID.
   * @param customCostUploadId The custom cost upload's ID.
   */
  getCustomCostUpload(connectionId: string, customCostUploadId: string, options?: RequestOptions): Promise<CustomCostUpload> {
    return this._send("GET", "/v1/connections/{connectionId}/custom-cost-uploads/{customCostUploadId}", { ids: { connectionId, customCostUploadId }, options });
  }

  /**
   * Delete upload.
   *
   * Deletes an upload and removes the cost it still contributes. Days a later upload replaced keep that upload's
   * cost.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `DELETE /v1/connections/{connectionId}/custom-cost-uploads/{customCostUploadId}`.
   *
   * @param connectionId The connection's ID.
   * @param customCostUploadId The custom cost upload's ID.
   */
  deleteCustomCostUpload(connectionId: string, customCostUploadId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/connections/{connectionId}/custom-cost-uploads/{customCostUploadId}", { ids: { connectionId, customCostUploadId }, options });
  }

  /**
   * Submit costs batch.
   *
   * Submits a batch of cost records to a custom provider. A batch that another submission or upload for the same
   * custom provider overtook while it ran answers 409 concurrency_conflict and commits nothing; send it again.
   * Submitted costs count toward the organization's monthly volume, one row for each day a cost is spread over,
   * and the batch is checked whole: one that would pass a monthly volume limit set for the organization commits
   * nothing. Each entry becomes one daily record per day of its charge period; a request may become at most 7,500
   * records and, counting a spread entry once per day, 10,000,000 bytes of entries, and is refused with 400
   * otherwise.
   *
   * Needs an organization token with `syncConnections` for every request, and `manageConnections` as well when it
   * replaces lines (replaceLines: true), which removes their earlier days.
   *
   * It sends `POST /v1/connections/{connectionId}/custom-costs`.
   *
   * @param connectionId The connection's ID.
   */
  submitCustomCosts(connectionId: string, body: SubmitCustomCostsRequest, options?: CreateOptions): Promise<CustomCostSubmission> {
    return this._send("POST", "/v1/connections/{connectionId}/custom-costs", { ids: { connectionId }, body, options });
  }
}

class CostAdjustmentsResource extends Resource {
  /**
   * List cost adjustments.
   *
   * Returns the organization's own discounts and markups on effective cost, in the order they are tried in: a cost
   * line takes the first that matches it and no second.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/cost-adjustments`.
   */
  list(query: Query<"ListCostAdjustments"> = {}, options?: RequestOptions): List<CostAdjustmentPage> {
    return this._list("/v1/cost-adjustments", { query, options });
  }

  /**
   * Create cost adjustment.
   *
   * States a discount or markup the provider's bill leaves out, in percent of effective cost over one provider or
   * one connection. Every read of effective cost counts it at once, past months included, and billed, list and
   * contracted cost never move. priority gives its place in the order they are tried in, the lowest first, and
   * without one it is tried after those already there. The others keep their priority, so several can be created
   * at once in any order, each with its own. An organization holds at most 20.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `POST /v1/cost-adjustments`.
   */
  create(body: CreateCostAdjustmentRequest, options?: CreateOptions): Promise<Versioned<CostAdjustment>> {
    return this._sendVersioned("POST", "/v1/cost-adjustments", { body, options });
  }

  /**
   * Get cost adjustment.
   *
   * Returns one of the organization's cost adjustments.
   *
   * Needs an organization token with `viewConnections`.
   *
   * It sends `GET /v1/cost-adjustments/{costAdjustmentId}`.
   *
   * @param costAdjustmentId The cost adjustment's ID.
   */
  get(costAdjustmentId: string, options?: RequestOptions): Promise<Versioned<CostAdjustment>> {
    return this._sendVersioned("GET", "/v1/cost-adjustments/{costAdjustmentId}", { ids: { costAdjustmentId }, options });
  }

  /**
   * Update cost adjustment.
   *
   * Changes the terms the body names, and a term left out keeps its value. serviceNames and accountIds are each
   * replaced whole, and null covers every one. A connection takes the place of the provider the adjustment covers
   * and a provider that of the connection, so null for one is taken only beside the other. priority moves it in
   * the order they are tried in, the lowest first, and the others keep theirs. Every read of effective cost counts
   * the new terms at once, past months included.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `PATCH /v1/cost-adjustments/{costAdjustmentId}`.
   *
   * @param costAdjustmentId The cost adjustment's ID.
   */
  update(costAdjustmentId: string, body: UpdateCostAdjustmentRequest = {}, options?: VersionOptions): Promise<Versioned<CostAdjustment>> {
    return this._sendVersioned("PATCH", "/v1/cost-adjustments/{costAdjustmentId}", { ids: { costAdjustmentId }, body, options });
  }

  /**
   * Delete cost adjustment.
   *
   * Deletes an adjustment, so the effective cost it changed reads as the provider's again at once, past months
   * included.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `DELETE /v1/cost-adjustments/{costAdjustmentId}`.
   *
   * @param costAdjustmentId The cost adjustment's ID.
   */
  delete(costAdjustmentId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/cost-adjustments/{costAdjustmentId}", { ids: { costAdjustmentId }, options });
  }
}

class CostAlertsResource extends Resource {
  /**
   * Bulk update cost alerts.
   *
   * Changes the fields the body names on up to 100 cost alerts of a workspace, all or none, each as an update of
   * that alert alone changes it. It names at least one field.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `POST /v1/cost-alerts/bulk`.
   */
  bulkUpdate(body: BulkUpdateCostAlertsRequest, options?: RequestOptions): Promise<CostAlertsBulkUpdated> {
    return this._send("POST", "/v1/cost-alerts/bulk", { body, options });
  }

  /**
   * Get cost alert access.
   *
   * Returns whether the cost alert is restricted and who its grants name. A restricted cost alert is reached only
   * by the members, teams or organization a grant names, at Can view, Can edit or Can manage, and by the
   * organization's Owners and service tokens; workspace access still bounds every grant. Needs Can manage on the
   * cost alert.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `GET /v1/cost-alerts/{costAlertId}/access`.
   *
   * @param costAlertId The cost alert's ID.
   */
  getAccess(costAlertId: string, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("GET", "/v1/cost-alerts/{costAlertId}/access", { ids: { costAlertId }, options });
  }

  /**
   * Set cost alert access.
   *
   * Restricts the cost alert to the grants sent, replacing every grant it held, or lifts its restriction when
   * `isRestricted` is false, which takes no grants. The grants of a member's token name that member at
   * `canManage`; without that grant the answer is 400 validation_failed, whose errors[0] is
   * object_access_own_grant_missing with the member's ID in `userId`, and nothing is changed. Each member and team
   * named must be an active member or a team of the organization. Needs Can manage on the cost alert.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `PUT /v1/cost-alerts/{costAlertId}/access`.
   *
   * @param costAlertId The cost alert's ID.
   */
  setAccess(costAlertId: string, body: SetObjectAccessRequest, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("PUT", "/v1/cost-alerts/{costAlertId}/access", { ids: { costAlertId }, body, options });
  }

  /**
   * List cost alerts.
   *
   * Returns the cost alerts of a workspace, newest first.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/cost-alerts`.
   */
  list(query: Query<"ListCostAlerts"> = {}, options?: RequestOptions): List<CostAlertPage> {
    return this._list("/v1/cost-alerts", { query, options });
  }

  /**
   * Create cost alert.
   *
   * Creates a new cost alert and returns it as stored. Without viewCosts on the workspace the status reads
   * withheld and notEvaluatedReason and updatedAt null. `type` says what the alert watches. A `cost` alert
   * measures what its `condition` says and takes `threshold.amount`, or `threshold.percent` where the condition
   * compares. A condition on `grossMargin` takes `threshold.percent`, and where it compares also
   * `threshold.percentagePoints`. One on `commitmentCoverage` takes `threshold.percent`. One on `usage` counts
   * `condition.usageUnit`, and its `threshold.amount` is a quantity of that unit. A `tagCoverage` alert is set off
   * once the workspace's tag coverage falls below `threshold.percent`. An `anomaly` alert scores each value of
   * `groupBy`, which it requires, on the last settled day against its own daily pattern as anomaly detection
   * scores spend, and is set off once the cost is above the usual daily cost by at least `threshold.amount`, where
   * 0 tells every value that stands out.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `POST /v1/cost-alerts`.
   */
  create(body: CreateCostAlertRequest, options?: CreateOptions): Promise<Versioned<CostAlert>> {
    return this._sendVersioned("POST", "/v1/cost-alerts", { body, options });
  }

  /**
   * Get cost alert.
   *
   * Returns a specific cost alert.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/cost-alerts/{costAlertId}`.
   *
   * @param costAlertId The cost alert's ID.
   */
  get(costAlertId: string, options?: RequestOptions): Promise<Versioned<CostAlert>> {
    return this._sendVersioned("GET", "/v1/cost-alerts/{costAlertId}", { ids: { costAlertId }, options });
  }

  /**
   * Update cost alert.
   *
   * Changes the fields the body names and returns the alert as stored. A field left out keeps its value, those of
   * `condition` and `unitCost` too, while `threshold` is replaced whole, and null empties one an alert need not
   * have. isEnabled pauses or resumes the alert, resumesAt ends the pause by itself and isArchived archives or
   * restores it, in one write with the other fields. The status reads withheld, unless it is paused, and
   * notEvaluatedReason and updatedAt null, without viewCosts on the workspace. `type` says what the alert watches.
   * A `cost` alert measures what its `condition` says and takes `threshold.amount`, or `threshold.percent` where
   * the condition compares. A condition on `grossMargin` takes `threshold.percent`, and where it compares also
   * `threshold.percentagePoints`. One on `commitmentCoverage` takes `threshold.percent`. One on `usage` counts
   * `condition.usageUnit`, and its `threshold.amount` is a quantity of that unit. A `tagCoverage` alert is set off
   * once the workspace's tag coverage falls below `threshold.percent`. An `anomaly` alert scores each value of
   * `groupBy`, which it requires, on the last settled day against its own daily pattern as anomaly detection
   * scores spend, and is set off once the cost is above the usual daily cost by at least `threshold.amount`, where
   * 0 tells every value that stands out.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `PATCH /v1/cost-alerts/{costAlertId}`.
   *
   * @param costAlertId The cost alert's ID.
   */
  update(costAlertId: string, body: UpdateCostAlertRequest = {}, options?: VersionOptions): Promise<Versioned<CostAlert>> {
    return this._sendVersioned("PATCH", "/v1/cost-alerts/{costAlertId}", { ids: { costAlertId }, body, options });
  }

  /**
   * Delete cost alert.
   *
   * Deletes a cost alert.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `DELETE /v1/cost-alerts/{costAlertId}`.
   *
   * @param costAlertId The cost alert's ID.
   */
  delete(costAlertId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/cost-alerts/{costAlertId}", { ids: { costAlertId }, options });
  }

  /**
   * Duplicate cost alert.
   *
   * Creates a paused copy of a cost alert named "Copy of" it, with its threshold, scope, condition, grouping,
   * severity and channels and none of its history, and returns the copy. Without viewCosts on the workspace its
   * notEvaluatedReason and updatedAt read null.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `POST /v1/cost-alerts/{costAlertId}/duplicate`.
   *
   * @param costAlertId The cost alert's ID.
   */
  duplicate(costAlertId: string, options?: CreateOptions): Promise<Versioned<CostAlert>> {
    return this._sendVersioned("POST", "/v1/cost-alerts/{costAlertId}/duplicate", { ids: { costAlertId }, options });
  }

  /**
   * List cost alert firings.
   *
   * Lists the times a cost alert was set off, newest first.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/cost-alerts/{costAlertId}/firings`.
   *
   * @param costAlertId The cost alert's ID.
   */
  listFirings(costAlertId: string, query: Query<"ListCostAlertFirings"> = {}, options?: RequestOptions): List<CostAlertFiringPage> {
    return this._list("/v1/cost-alerts/{costAlertId}/firings", { ids: { costAlertId }, query, options });
  }

  /**
   * Mark cost alert firing expected.
   *
   * Acknowledges a firing of a cost alert and leaves a note saying it was expected, dated the last settled day the
   * firing measured, on the reports that chart the alert's filter, at most ten; an alert no report charts, such as
   * a tag coverage alert, is marked with no note. The alert itself is left as it is. With expectedUntilDate the
   * note is left on the whole workspace instead and keeps the alert quiet through that day. Refused with 409
   * conflict when the firing was acknowledged before, unless expectedUntilDate gives a new day once the last one
   * has passed. If-Match takes the alert's ETag, since a firing has none of its own.
   *
   * Needs a token with `manageCostAlerts` and `updateCostReport` on the workspace.
   *
   * It sends `POST /v1/cost-alerts/{costAlertId}/firings/{costAlertFiringId}/mark-expected`.
   *
   * @param costAlertId The cost alert's ID.
   * @param costAlertFiringId The cost alert firing's ID.
   */
  markFiringExpected(costAlertId: string, costAlertFiringId: string, body: MarkCostAlertFiringExpectedRequest = {}, options?: VersionOptions): Promise<Versioned<CostAlertFiringMarkedExpected>> {
    return this._sendVersioned("POST", "/v1/cost-alerts/{costAlertId}/firings/{costAlertFiringId}/mark-expected", { ids: { costAlertId, costAlertFiringId }, body, options });
  }

  /**
   * Preview cost alert.
   *
   * Replays an unsaved alert over the last settled days, 45 unless `dayCount` says otherwise and at most 90, and
   * returns the days it would have fired, the days it stayed silent while already firing, and the notifications it
   * would have sent, one per crossing. It reads today's cost, so cost that arrives late can change a past day, and
   * a day it cannot state in the workspace's currency is unmeasured, never zero. Nothing is saved. A `tagCoverage`
   * alert is refused, and so is a condition on `grossMargin` or `commitmentCoverage` and one that compares two
   * costs per unit. A grouped condition is replayed per group over its eight largest groups, listed in `groups`;
   * `hasGroupsLeftOut` says whether more groups exist, which a created alert evaluates too. `message` is the
   * message the latest notifying day, or `messageDate`, would have sent through the channel kind `channelType`
   * names (email unless set), in English, from that day's figures; null when no day notifies. `type` says what the
   * alert watches. A `cost` alert measures what its `condition` says and takes `threshold.amount`, or
   * `threshold.percent` where the condition compares. A condition on `grossMargin` takes `threshold.percent`, and
   * where it compares also `threshold.percentagePoints`. One on `commitmentCoverage` takes `threshold.percent`.
   * One on `usage` counts `condition.usageUnit`, and its `threshold.amount` is a quantity of that unit. A
   * `tagCoverage` alert is set off once the workspace's tag coverage falls below `threshold.percent`. An `anomaly`
   * alert scores each value of `groupBy`, which it requires, on the last settled day against its own daily pattern
   * as anomaly detection scores spend, and is set off once the cost is above the usual daily cost by at least
   * `threshold.amount`, where 0 tells every value that stands out.
   *
   * Needs a token with `viewCosts` on the workspace. It also needs `viewCostReports` to read cost through a saved
   * filter.
   *
   * It sends `POST /v1/cost-alerts/preview`.
   */
  preview(body: PreviewCostAlertRequest, options?: RequestOptions): Promise<CostAlertPreview> {
    return this._send("POST", "/v1/cost-alerts/preview", { body, options });
  }

  /**
   * Send cost alert test.
   *
   * Queues the alert's message for its channels now, marked a test, with its current figures. The test of a
   * `tagCoverage` or `anomaly` alert states its threshold alone. Nothing is recorded, neither an event nor a
   * state, so the next crossing sets the alert off as before. 409 when the alert has no channel. An organization
   * may send 5 tests an hour; the next is 429.
   *
   * Needs a token with `manageCostAlerts` on the workspace.
   *
   * It sends `POST /v1/cost-alerts/{costAlertId}/test`.
   *
   * @param costAlertId The cost alert's ID.
   */
  sendTest(costAlertId: string, options?: RequestOptions): Promise<void> {
    return this._send("POST", "/v1/cost-alerts/{costAlertId}/test", { ids: { costAlertId }, options });
  }
}

class CostEstimatesResource extends Resource {
  /**
   * Apply cost estimate.
   *
   * Records that the change an estimate was posted for was applied, today in the workspace's time zone, naming the
   * estimate by the reference it was posted under, so CI needs no read access. Each created or replaced resource
   * names the one to three ids it got; an address the estimate does not name as created or replaced is ignored. An
   * estimate posted with a tag is measured by the tag, so every resource ID sent for it is ignored. The same apply
   * again answers the estimate unchanged. The 30 days before the apply date and the 30 from it are measured once
   * cost data covers them. The answer is the estimate, whose outcome, actual and resources read null without
   * viewCosts on the workspace. A reference no estimate was posted for answers 404. The body is at most 5 MiB.
   *
   * Needs a token with `submitCostEstimates` on the workspace.
   *
   * It sends `POST /v1/cost-estimates/apply`.
   */
  apply(body: ApplyCostEstimateRequest = {}, options?: RequestOptions): Promise<CostEstimate> {
    return this._send("POST", "/v1/cost-estimates/apply", { body, options });
  }

  /**
   * Get cost estimate.
   *
   * Returns one estimate with each resource's planned and, once reconciled, measured monthly cost and whether the
   * reconciliation found it.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/cost-estimates/{costEstimateId}`.
   *
   * @param costEstimateId The cost estimate's ID.
   */
  get(costEstimateId: string, options?: RequestOptions): Promise<CostEstimate> {
    return this._send("GET", "/v1/cost-estimates/{costEstimateId}", { ids: { costEstimateId }, options });
  }

  /**
   * List cost estimates.
   *
   * Returns the workspace's estimates newest first, each with its planned and measured totals and without its
   * resources.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/cost-estimates`.
   */
  list(query: Query<"ListCostEstimates"> = {}, options?: RequestOptions): List<CostEstimatePage> {
    return this._list("/v1/cost-estimates", { query, options });
  }

  /**
   * Submit cost estimate.
   *
   * Posts a planned change's monthly cost estimate for a pull request of a repository, or a named plan, as CI does
   * on every push. The first post for a reference creates the estimate (201); a later one replaces it whole (200)
   * until the change is applied, after which a post answers 409. An estimate that is neither posted again nor
   * applied for 90 days expires, and a later post opens it again. Costnative stores the figures as posted and
   * prices nothing itself; a null monthly cost is one the estimator could not price, never zero. The answer is the
   * estimate. The token CI posts with may hold submitCostEstimates alone and read no cost: without viewCosts on
   * the workspace outcome, actual and resources read null. A workspace holds at most 1,000 proposed or applied
   * estimates. The body is at most 5 MiB.
   *
   * Needs a token with `submitCostEstimates` on the workspace.
   *
   * It sends `POST /v1/cost-estimates`.
   */
  submit(body: SubmitCostEstimateRequest, options?: CreateOptions): Promise<CostEstimate> {
    return this._send("POST", "/v1/cost-estimates", { body, options });
  }
}

class CostFiltersResource extends Resource {
  /**
   * Translate a cost filter.
   *
   * Reads a cost filter written as its JSON document or as CQL text, such as costs.provider = 'aws' AND
   * costs.region LIKE 'eu-%', and returns both canonical spellings without saving anything. A filter that does not
   * parse returns 400 with the position of the error. Every filter parameter and field of this API accepts either
   * spelling; CQL is described in the documentation's guide Filter with CQL.
   *
   * Needs a token with `viewCosts`.
   *
   * It sends `POST /v1/cost-filters/translate`.
   */
  translate(body: TranslateCostFilterRequest = {}, options?: RequestOptions): Promise<CostFilterTranslation> {
    return this._send("POST", "/v1/cost-filters/translate", { body, options });
  }
}

class CostReportsResource extends Resource {
  /**
   * Get cost report access.
   *
   * Returns whether the cost report is restricted and who its grants name. A restricted cost report is reached
   * only by the members, teams or organization a grant names, at Can view, Can edit or Can manage, and by the
   * organization's Owners and service tokens; workspace access still bounds every grant. Needs Can manage on the
   * cost report.
   *
   * Needs a token with `updateCostReport` on the workspace.
   *
   * It sends `GET /v1/cost-reports/{costReportId}/access`.
   *
   * @param costReportId The cost report's ID.
   */
  getAccess(costReportId: string, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("GET", "/v1/cost-reports/{costReportId}/access", { ids: { costReportId }, options });
  }

  /**
   * Set cost report access.
   *
   * Restricts the cost report to the grants sent, replacing every grant it held, or lifts its restriction when
   * `isRestricted` is false, which takes no grants. The grants of a member's token name that member at
   * `canManage`; without that grant the answer is 400 validation_failed, whose errors[0] is
   * object_access_own_grant_missing with the member's ID in `userId`, and nothing is changed. Each member and team
   * named must be an active member or a team of the organization. Needs Can manage on the cost report. A
   * dashboard's share link leaves a restricted report out, so lifting the restriction of one on a dashboard with a
   * live link reads cost.
   *
   * Needs a token with `updateCostReport` on the workspace. It also needs `viewCosts` to change what a live share
   * link shows.
   *
   * It sends `PUT /v1/cost-reports/{costReportId}/access`.
   *
   * @param costReportId The cost report's ID.
   */
  setAccess(costReportId: string, body: SetObjectAccessRequest, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("PUT", "/v1/cost-reports/{costReportId}/access", { ids: { costReportId }, body, options });
  }

  /**
   * List a cost report's recorded months.
   *
   * Returns the months the saved report recorded, to compare a closed month with what it reads now, newest first,
   * within the plan's history: on its workspace's record day (`recordDay`, the 16th unless an Owner sets another)
   * each saved report keeps a copy of the previous month, its total and breakdown as the report read it then:
   * `totalCost` where the report measured cost, `totalQuantity` where it measured usage or a count. The live
   * figures keep following the providers' corrections; the record never changes. It is a copy to read the report
   * against, not a period lock.
   *
   * Needs a token with `viewCosts` and `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/cost-reports/{costReportId}/recorded-months`.
   *
   * @param costReportId The cost report's ID.
   */
  listRecordedMonths(costReportId: string, query: Query<"ListCostReportRecordedMonths"> = {}, options?: RequestOptions): List<CostReportRecordedMonthSummaryPage> {
    return this._list("/v1/cost-reports/{costReportId}/recorded-months", { ids: { costReportId }, query, options });
  }

  /**
   * Get a cost report's recorded month.
   *
   * Returns one month (YYYY-MM) the saved report recorded: what it measured, its total, currency, conversion notes
   * and breakdown as the report read it on the record day, the cost the total leaves out because no exchange rate
   * converted it (unconverted), the connections whose bill Costnative still re-reads for the month
   * (connectionsReadAgain, each with the last day it does), and what has changed since (laterChanges): connections
   * whose provider restated it after the record, allocation rules, segments and virtual tags created, changed or
   * deleted after it, cost adjustments that changed its effective cost since (none in a report of billed cost),
   * and whether the report's own definition changed. The live total is the report's own read of the month. 404
   * when the month was not recorded or lies before the plan's history.
   *
   * Needs a token with `viewCosts` and `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/cost-reports/{costReportId}/recorded-months/{month}`.
   *
   * @param costReportId The cost report's ID.
   * @param month The calendar month, `YYYY-MM`. Any other form is refused with 400.
   */
  getRecordedMonth(costReportId: string, month: string, options?: RequestOptions): Promise<CostReportRecordedMonth> {
    return this._send("GET", "/v1/cost-reports/{costReportId}/recorded-months/{month}", { ids: { costReportId, month }, options });
  }

  /**
   * List cost reports.
   *
   * Returns a workspace's cost reports, or those of one folder. The workspace's default report comes first, then
   * the newest. A restricted report this token may not open is left out.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/cost-reports`.
   */
  list(query: Query<"ListCostReports"> = {}, options?: RequestOptions): List<CostReportPage> {
    return this._list("/v1/cost-reports", { query, options });
  }

  /**
   * Create cost report.
   *
   * Creates a new cost report configuration.
   *
   * Needs a token with `createCostReport` on the workspace.
   *
   * It sends `POST /v1/cost-reports`.
   */
  create(body: CreateCostReportRequest, options?: CreateOptions): Promise<Versioned<CostReport>> {
    return this._sendVersioned("POST", "/v1/cost-reports", { body, options });
  }

  /**
   * Get cost report.
   *
   * Returns a specific cost report configuration.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/cost-reports/{costReportId}`.
   *
   * @param costReportId The cost report's ID.
   */
  get(costReportId: string, options?: RequestOptions): Promise<Versioned<CostReport>> {
    return this._sendVersioned("GET", "/v1/cost-reports/{costReportId}", { ids: { costReportId }, options });
  }

  /**
   * Update cost report.
   *
   * Changes the fields the body names. A field left out keeps its value, one left out of settings included, and
   * null empties the fields that can be empty. groupBy, calculations, settings.comparison and the lists inside
   * settings are replaced whole. An empty list empties groupBy, calculations and settings.series, for which null
   * is refused. The workspace's default report, All costs, keeps its name, filter and folder: a new name, filter,
   * folder or saved filter for it is refused with 422, while its range, grouping, chart and settings save. A share
   * link shows the report as it is saved, so changing what a live one shows reads cost.
   *
   * Needs a token with `updateCostReport` on the workspace. It also needs `viewCosts` to change what a live share
   * link shows.
   *
   * It sends `PATCH /v1/cost-reports/{costReportId}`.
   *
   * @param costReportId The cost report's ID.
   */
  update(costReportId: string, body: UpdateCostReportRequest = {}, options?: VersionOptions): Promise<Versioned<CostReport>> {
    return this._sendVersioned("PATCH", "/v1/cost-reports/{costReportId}", { ids: { costReportId }, body, options });
  }

  /**
   * Delete cost report.
   *
   * Deletes a cost report, removes the dashboard widgets that show it and turns off its report schedules. Refused
   * with 409 in_use, naming the budgets, while a budget measures it, and with 422 for the workspace's default
   * report.
   *
   * Needs a token with `deleteCostReport` on the workspace.
   *
   * It sends `DELETE /v1/cost-reports/{costReportId}`.
   *
   * @param costReportId The cost report's ID.
   */
  delete(costReportId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/cost-reports/{costReportId}", { ids: { costReportId }, options });
  }

  /**
   * Get cost report data.
   *
   * Returns the computed cost data for a saved report, with the calculations it reads: the read for a report's
   * figures as they are now. A breakdown row's `percent` is its share of the window's total cost; with conversion
   * off over several currencies, of the total in its own currency. With `includeEstimates=true`, each series group
   * and breakdown row also carries `estimatedCost`, its unbilled-day estimates: each source billed by the month
   * carries its last billed month's cost per day onto each later day up to yesterday until the next bill replaces
   * them, and the summary carries their sum as `totalEstimatedCost`. They are read apart: `cost`, `percent`,
   * `totalCost` and every comparison figure stay billed, a slice of estimates alone reads `cost` 0, and a slice
   * with nothing estimated reads `estimatedCost` 0. With it, the combinations rank by billed and estimated cost
   * together and the forecast counts the estimates as cost so far, so both can differ from the read without it.
   * Omitted or false, the read is billed alone whatever `settings.showEstimates` says, and the response leaves
   * both fields out. With it, `estimatedCost` is left out too when no source in the window has a day to estimate,
   * as under `measure` `usage` or `count`, and `totalEstimatedCost` when `totalCost` is null or when, with the
   * workspace's conversion off, an estimate is in a currency other than `totalCost`'s.
   *
   * Needs a token with `viewCosts` on the workspace for every report, `viewCostReports` too for a report that
   * charts a business metric, and to read its calculations, which are left out without it, and `viewBudgets` too
   * for a report that charts a budget.
   *
   * It sends `GET /v1/cost-reports/{costReportId}/data`.
   *
   * @param costReportId The cost report's ID.
   */
  getData(costReportId: string, query: Query<"GetCostReportData"> = {}, options?: RequestOptions): Promise<CostReportData> {
    return this._send("GET", "/v1/cost-reports/{costReportId}/data", { ids: { costReportId }, query, options });
  }

  /**
   * Get cost report SQL.
   *
   * Returns the SQL behind a report, to rebuild its figures in your own warehouse, over the bucket export's FOCUS
   * columns in one warehouse's syntax, reading `FROM focus_costs`, the table to replace with your own, for the
   * window the report's data read resolves today. Amounts are summed per billing currency, and a virtual tag is
   * read from the export's `x_VirtualTags` column. A report using a setting the export cannot express, such as a
   * segment, or charting further series or a formula, gets no SQL and names each such setting in `unsupported`.
   * The SQL is the report's own cost: its comparison, forecast, change points and calculations are not part of it.
   *
   * Needs a token with `viewCosts` on the workspace for every report, and `viewCostReports` too for a report that
   * charts a business metric.
   *
   * It sends `GET /v1/cost-reports/{costReportId}/sql`.
   *
   * @param costReportId The cost report's ID.
   */
  getSql(costReportId: string, query: Query<"GetCostReportSql">, options?: RequestOptions): Promise<CostReportSql> {
    return this._send("GET", "/v1/cost-reports/{costReportId}/sql", { ids: { costReportId }, query, options });
  }

  /**
   * Preview cost report data.
   *
   * Returns the data a cost report with this definition would read, without saving it, to check a definition or to
   * read figures no saved report has: the same answer as Get cost report data on the report Create cost report
   * saves from the same fields. It takes every field of Create cost report but `name` and `folderId`, which only a
   * saved report has. A definition create refuses is refused the same way, but for one it reads: a `waterfall`
   * without a comparison, which is read as if no chart type were named. Calculations differ twice: a token without
   * `viewCostReports` is refused a definition that names one, which create saves and the saved report's data
   * leaves out, and one with an input this token may not read answers its `errorMessage` in place of a figure,
   * where create refuses it. With `includeEstimates=true`, each series group and breakdown row also carries
   * `estimatedCost`, its unbilled-day estimates: each source billed by the month carries its last billed month's
   * cost per day onto each later day up to yesterday until the next bill replaces them, and the summary carries
   * their sum as `totalEstimatedCost`. They are read apart: `cost`, `percent`, `totalCost` and every comparison
   * figure stay billed, a slice of estimates alone reads `cost` 0, and a slice with nothing estimated reads
   * `estimatedCost` 0. With it, the combinations rank by billed and estimated cost together and the forecast
   * counts the estimates as cost so far, so both can differ from the read without it. Omitted or false, the read
   * is billed alone whatever `settings.showEstimates` says, and the response leaves both fields out. With it,
   * `estimatedCost` is left out too when no source in the window has a day to estimate, as under `measure` `usage`
   * or `count`, and `totalEstimatedCost` when `totalCost` is null or when, with the workspace's conversion off, an
   * estimate is in a currency other than `totalCost`'s.
   *
   * Needs a token with `viewCosts` on the workspace for every definition, `viewCostReports` too for a definition
   * that charts a business metric, names a calculation or is read through a saved filter, and `viewBudgets` too
   * for a definition that charts a budget.
   *
   * It sends `POST /v1/cost-reports/preview`.
   */
  preview(body: PreviewCostReportRequest = {}, query: Query<"PreviewCostReport"> = {}, options?: RequestOptions): Promise<CostReportData> {
    return this._send("POST", "/v1/cost-reports/preview", { body, query, options });
  }

  /**
   * Get calculation data.
   *
   * Returns one calculation over a cost report's own rows, in the report's window and bin, whether or not the
   * report shows it: each input sums the rows the report reads narrowed by its filter. When this token may not
   * read an input, `errorMessage` says so and there is no figure. The read itself does not fail.
   *
   * Needs a token with `viewCosts` and `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/cost-reports/{costReportId}/calculations/{calculationId}/data`.
   *
   * @param costReportId The cost report's ID.
   * @param calculationId The calculation's ID.
   */
  getCalculationData(costReportId: string, calculationId: string, options?: RequestOptions): Promise<CalculationData> {
    return this._send("GET", "/v1/cost-reports/{costReportId}/calculations/{calculationId}/data", { ids: { costReportId, calculationId }, options });
  }
}

class CostsResource extends Resource {
  /**
   * Get cost change.
   *
   * Explains one calendar month's cost against the same-length period before it, by service, resource, account or
   * segment. For each billing currency it gives the totals, the largest changes with their type (`added`,
   * `removed`, `increased` or `decreased`) and `otherChange`, all the rest added together. The changes add up to
   * the total change. Each change also carries its split: more or less use, a different price per unit, a
   * different mix and the part that could not be split, which add up to that change but for the rounding of each
   * to eight decimal places. usageChange, rateChange and mixChange are null together where nothing could be split,
   * such as cost whose source states no SKU or no quantity, and unsplitChange then holds the whole change.
   * rateChange follows what was paid per unit, so discounts, commitments and free tiers move it as much as a list
   * price does. Amounts are in their billing currency, on billed or effective cost, whichever `costBasis` names or
   * the workspace's reports default to, with tax and without credits and refunds. A month whose last days are
   * still arriving, the running month always, is compared only through its last settled day, normally two days
   * ago, against as many days before it; `endDate` says where. Part of change investigation: a plan without it is
   * refused with 403 plan_upgrade_required.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/costs/change`.
   */
  getChange(query: Query<"GetCostChange">, options?: RequestOptions): Promise<CostChange> {
    return this._send("GET", "/v1/costs/change", { query, options });
  }

  /**
   * Get cost change tree.
   *
   * A report's change as risers and fallers over one to four grouping slots, any a report takes (tags, virtual
   * tags and segments included): the window against its comparison window, through the settled day as the report's
   * change compares them, so level one sums to the report's change. Per direction, the `limit` largest level-one
   * nodes past both thresholds and the three largest children of each that moved the same way; or, as a table, the
   * `limit` largest rows of the deepest level. Name a saved report with `costReportId`, or give a `dateRange`, or
   * `startDate` and `endDate`; with neither the window is the last 30 days. A saved report is read with its own
   * settings. Without one, `costBasis`, `includeCredits`, `includeRefunds` and `includeTax` take the workspace's
   * report defaults where they are left out. The answer says what counted. Part of change investigation: a plan
   * without it is refused with 403 plan_upgrade_required.
   *
   * Needs a token with `viewCosts` on the workspace for every read, and `viewCostReports` too for a saved report
   * named by costReportId or a saved filter named by savedFilterId.
   *
   * It sends `GET /v1/costs/change-tree`.
   */
  getChangeTree(query: Query<"GetCostChangeTree">, options?: RequestOptions): Promise<CostChangeTree> {
    return this._send("GET", "/v1/costs/change-tree", { query, options });
  }

  /**
   * Get cost forecast.
   *
   * Returns the cost forecast of the current month and the months after it. Credits, refunds and tax count as the
   * workspace's report defaults say, which the answer names. `lowerBound` and `upperBound` hold about four of five
   * outcomes, measured on what earlier forecasts of the same cost missed. More than three months ahead they are a
   * rough guide.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/costs/forecast`.
   */
  getForecast(query: Query<"GetCostForecast"> = {}, options?: RequestOptions): Promise<CostForecast> {
    return this._send("GET", "/v1/costs/forecast", { query, options });
  }

  /**
   * Get cost summary.
   *
   * Returns aggregated cost summary with comparisons. A service's `percent` is its share of the window's total
   * cost; with conversion off over several currencies, of the total in its own currency. The window is `startDate`
   * and `endDate`, or a `dateRange` such as `lastMonth`, or the last 30 days when none is sent; `startDate`,
   * `endDate`, `dateRange` and `timeZone` answer it. A named range ends on the day the workspace's time zone shows
   * now, UTC's when no workspace is named, so its last days can run past `settledThroughDate`, whose cost is still
   * arriving and can still change. A read that names a workspace, or is made with a workspace token, takes that
   * workspace's report defaults for `costBasis`, `includeCredits`, `includeRefunds` and `includeTax` where they
   * are left out, so its total is the console's. The answer says what counted.
   *
   * Needs a token with `viewCosts`; a workspace token lists its own workspace only. It also needs
   * `viewCostReports` to read cost through a saved filter.
   *
   * It sends `GET /v1/costs/summary`.
   */
  getSummary(query: Query<"GetCostSummary"> = {}, options?: RequestOptions): Promise<CostSummary> {
    return this._send("GET", "/v1/costs/summary", { query, options });
  }

  /**
   * List cost dimension values.
   *
   * Lists the values of one dimension, such as the services or a tag key's values, ranked by what each cost over
   * the window and filter, largest first, each with its cost in the workspace's currency and, for an account, its
   * name. Without dates and without `dateRange` the window is the workspace's last 30 days. A read that names a
   * workspace, or is made with a workspace token, takes that workspace's report defaults for `costBasis`,
   * `includeCredits`, `includeRefunds` and `includeTax` where they are left out, so its total is the console's.
   * The answer says what counted. With conversion off over several currencies, no cost is added, so the values
   * come by name with no cost and no currency.
   *
   * Needs a token with `viewCosts` on the workspace. It also needs `viewCostReports` to read cost through a saved
   * filter.
   *
   * It sends `GET /v1/costs/dimension-values`.
   */
  listDimensionValues(query: Query<"ListDimensionValues">, options?: RequestOptions): List<CostDimensionValuePage> {
    return this._list("/v1/costs/dimension-values", { query, options });
  }

  /**
   * Get cost data.
   *
   * Returns cost data grouped by up to four ordered dimensions, filtered by the supplied cost filter. The latest
   * date comes first, and the rows of one date are by their grouping values. A page holds up to 5,000 rows, and
   * paging reaches 100,000 rows (page × limit): a larger read splits its date window into shorter ranges. Each
   * row's `dimensions` object holds one value per `groupBy` slot, keyed by the slot as `groupBy` writes it:
   * `serviceName`, or with a colon and the key for a tag or virtual tag (`tag:team`, `virtualTag:vtag_...`). An
   * ungrouped read has an empty `dimensions`. The window is `startDate` and `endDate`, or a `dateRange` such as
   * `lastMonth`, or the last 30 days when none is sent; `meta.startDate`, `meta.endDate`, `meta.dateRange` and
   * `meta.timeZone` answer it. A named range ends on the day the workspace's time zone shows now, UTC's when no
   * workspace is named, so its last days can run past `meta.settledThroughDate`, whose cost is still arriving and
   * can still change. A read that names a workspace, or is made with a workspace token, takes that workspace's
   * report defaults for `costBasis`, `includeCredits`, `includeRefunds` and `includeTax` where they are left out,
   * so its total is the console's. The answer says what counted. A named range's `links` send the dates it
   * resolved to in place of `dateRange`, so every page reads the first page's window.
   *
   * Needs a token with `viewCosts`; a workspace token lists its own workspace only. It also needs
   * `viewCostReports` to read cost through a saved filter.
   *
   * It sends `GET /v1/costs`.
   */
  query(query: Query<"QueryCosts"> = {}, options?: RequestOptions): List<CostData> {
    return this._list("/v1/costs", { query, options });
  }
}

class CurrenciesResource extends Resource {
  /**
   * List currencies.
   *
   * Returns the currencies exchange rates are published for, by code.
   *
   * Needs any valid token.
   *
   * It sends `GET /v1/currencies`.
   */
  list(query: Query<"ListCurrencies"> = {}, options?: RequestOptions): List<CurrencyPage> {
    return this._list("/v1/currencies", { query, options });
  }
}

class DashboardsResource extends Resource {
  /**
   * List dashboards.
   *
   * Returns all dashboards for a workspace, oldest first, optionally filtered by folder.
   *
   * Needs a token with `viewDashboards` on the workspace.
   *
   * It sends `GET /v1/dashboards`.
   */
  list(query: Query<"ListDashboards"> = {}, options?: RequestOptions): List<DashboardPage> {
    return this._list("/v1/dashboards", { query, options });
  }

  /**
   * Create dashboard.
   *
   * Creates a dashboard without widgets. A workspace holds at most 100 dashboards.
   *
   * Needs a token with `createDashboard` on the workspace. It also needs `updateDashboard` to attach a saved
   * filter.
   *
   * It sends `POST /v1/dashboards`.
   */
  create(body: CreateDashboardRequest, options?: CreateOptions): Promise<Versioned<Dashboard>> {
    return this._sendVersioned("POST", "/v1/dashboards", { body, options });
  }

  /**
   * Create dashboard widget.
   *
   * Adds a widget to a dashboard: a saved cost report drawn as a chart, a table, a KPI or its changes, a budget's
   * spend against its amount, a saved savings view drawn as a table or a KPI, or words, rendered as markdown
   * emphasis without HTML. The body names exactly one of `costReport`, `budget`, `savingsView` and `text`, which
   * is the type of the widget for good. At most 50 per dashboard. A share link shows the dashboard as it is saved,
   * so adding a report to one a live link shows reads cost.
   *
   * Needs a token with `viewCostReports` on the workspace for every widget, `updateDashboard` to change the
   * dashboard, `viewBudgets` too for a budget widget, and `viewSavingsFindings` too for a savings view widget. It
   * also needs `viewCosts` to change what a live share link shows.
   *
   * It sends `POST /v1/dashboards/{dashboardId}/widgets`.
   *
   * @param dashboardId The dashboard's ID.
   */
  createWidget(dashboardId: string, body: CreateDashboardWidgetRequest, options?: CreateOptions): Promise<Versioned<DashboardWidget>> {
    return this._sendVersioned("POST", "/v1/dashboards/{dashboardId}/widgets", { ids: { dashboardId }, body, options });
  }

  /**
   * Get dashboard access.
   *
   * Returns whether the dashboard is restricted and who its grants name. A restricted dashboard is reached only by
   * the members, teams or organization a grant names, at Can view, Can edit or Can manage, and by the
   * organization's Owners and service tokens; workspace access still bounds every grant. Needs Can manage on the
   * dashboard.
   *
   * Needs a token with `updateDashboard` on the workspace.
   *
   * It sends `GET /v1/dashboards/{dashboardId}/access`.
   *
   * @param dashboardId The dashboard's ID.
   */
  getAccess(dashboardId: string, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("GET", "/v1/dashboards/{dashboardId}/access", { ids: { dashboardId }, options });
  }

  /**
   * Set dashboard access.
   *
   * Restricts the dashboard to the grants sent, replacing every grant it held, or lifts its restriction when
   * `isRestricted` is false, which takes no grants. The grants of a member's token name that member at
   * `canManage`; without that grant the answer is 400 validation_failed, whose errors[0] is
   * object_access_own_grant_missing with the member's ID in `userId`, and nothing is changed. Each member and team
   * named must be an active member or a team of the organization. Needs Can manage on the dashboard.
   *
   * Needs a token with `updateDashboard` on the workspace.
   *
   * It sends `PUT /v1/dashboards/{dashboardId}/access`.
   *
   * @param dashboardId The dashboard's ID.
   */
  setAccess(dashboardId: string, body: SetObjectAccessRequest, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("PUT", "/v1/dashboards/{dashboardId}/access", { ids: { dashboardId }, body, options });
  }

  /**
   * List dashboard versions.
   *
   * Returns the dashboard's saved states, newest first. Every change to the dashboard or its widgets records one;
   * one author's changes within ten minutes of the version's first are one version, and a dashboard keeps its
   * newest 50.
   *
   * Needs a token with `viewDashboards` on the workspace.
   *
   * It sends `GET /v1/dashboards/{dashboardId}/versions`.
   *
   * @param dashboardId The dashboard's ID.
   */
  listVersions(dashboardId: string, query: Query<"ListDashboardVersions"> = {}, options?: RequestOptions): List<DashboardVersionPage> {
    return this._list("/v1/dashboards/{dashboardId}/versions", { ids: { dashboardId }, query, options });
  }

  /**
   * Restore dashboard version.
   *
   * Puts the dashboard back as the version holds it: its name, date range, saved filter, filter, comparison,
   * grouping, cost basis and widgets. Its description, tags, owner and folder stay as they are. A saved filter
   * deleted since is left out, and savedFilterId is then null. A version whose filter or grouping names a virtual
   * tag or segment deleted since is not restored, and the 404 names what is gone. A widget still on the dashboard
   * keeps its id; one removed since is added again with a new id; one added since is removed. A widget whose
   * report, budget or savings view was deleted is left out and listed in skippedWidgets, one of a savings view
   * without its title for a token without viewSavingsFindings. The restore is recorded as the newest version. A
   * share link shows the dashboard as it is saved, so a restore that changes what a live one shows reads cost.
   *
   * Needs a token with `updateDashboard` on the workspace for every request, `viewSavingsFindings` too when the
   * restore adds a savings view widget back, and `viewBudgets` too when it draws a budget as a table again. It
   * also needs `viewCosts` to change what a live share link shows.
   *
   * It sends `POST /v1/dashboards/{dashboardId}/versions/{versionId}/restore`.
   *
   * @param dashboardId The dashboard's ID.
   * @param versionId The version's ID.
   */
  restoreVersion(dashboardId: string, versionId: string, options?: RequestOptions): Promise<DashboardRestored> {
    return this._send("POST", "/v1/dashboards/{dashboardId}/versions/{versionId}/restore", { ids: { dashboardId, versionId }, options });
  }

  /**
   * Get dashboard.
   *
   * Returns a specific dashboard with widgets.
   *
   * Needs a token with `viewDashboards` on the workspace.
   *
   * It sends `GET /v1/dashboards/{dashboardId}`.
   *
   * @param dashboardId The dashboard's ID.
   */
  get(dashboardId: string, options?: RequestOptions): Promise<Versioned<Dashboard>> {
    return this._sendVersioned("GET", "/v1/dashboards/{dashboardId}", { ids: { dashboardId }, options });
  }

  /**
   * Update dashboard.
   *
   * Changes the fields the body names. A field left out keeps its value, and null empties a field that can be
   * empty. A share link shows the dashboard as it is saved, so changing the range, filter, saved filter,
   * comparison, grouping or cost basis a live one shows reads cost.
   *
   * Needs a token with `updateDashboard` on the workspace. It also needs `viewCosts` to change what a live share
   * link shows.
   *
   * It sends `PATCH /v1/dashboards/{dashboardId}`.
   *
   * @param dashboardId The dashboard's ID.
   */
  update(dashboardId: string, body: UpdateDashboardRequest = {}, options?: VersionOptions): Promise<Versioned<Dashboard>> {
    return this._sendVersioned("PATCH", "/v1/dashboards/{dashboardId}", { ids: { dashboardId }, body, options });
  }

  /**
   * Delete dashboard.
   *
   * Deletes a dashboard and all its widgets.
   *
   * Needs a token with `deleteDashboard` on the workspace.
   *
   * It sends `DELETE /v1/dashboards/{dashboardId}`.
   *
   * @param dashboardId The dashboard's ID.
   */
  delete(dashboardId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/dashboards/{dashboardId}", { ids: { dashboardId }, options });
  }

  /**
   * Get dashboard widget.
   *
   * Returns one widget of a dashboard.
   *
   * Needs a token with `viewDashboards` on the workspace.
   *
   * It sends `GET /v1/dashboards/{dashboardId}/widgets/{widgetId}`.
   *
   * @param dashboardId The dashboard's ID.
   * @param widgetId The widget's ID.
   */
  getWidget(dashboardId: string, widgetId: string, options?: RequestOptions): Promise<Versioned<DashboardWidget>> {
    return this._sendVersioned("GET", "/v1/dashboards/{dashboardId}/widgets/{widgetId}", { ids: { dashboardId, widgetId }, options });
  }

  /**
   * Update dashboard widget.
   *
   * Changes the fields the body names. A field left out keeps its value, down to one side of the position and one
   * field of an option, null removes a field of an option or the option, and null options remove them all. Null is
   * taken in the title only where the widget answers null, and changes nothing. Fields that need each other, such
   * as a custom range and its two days, are checked as the change leaves them. The body names what to change under
   * the widget's own type; the type and what the widget shows stay, so a different report is a new widget. A
   * change that another request's change or delete of the widget overtook answers 409 concurrency_conflict and
   * changes nothing. A share link shows the dashboard as it is saved, so changing what a live one reads for a
   * report widget reads cost.
   *
   * Needs a token with `updateDashboard` on the workspace to change the dashboard, and `viewBudgets` too to turn a
   * budget widget into a table. It also needs `viewCosts` to change what a live share link shows.
   *
   * It sends `PATCH /v1/dashboards/{dashboardId}/widgets/{widgetId}`.
   *
   * @param dashboardId The dashboard's ID.
   * @param widgetId The widget's ID.
   */
  updateWidget(dashboardId: string, widgetId: string, body: UpdateDashboardWidgetRequest = {}, options?: VersionOptions): Promise<Versioned<DashboardWidget>> {
    return this._sendVersioned("PATCH", "/v1/dashboards/{dashboardId}/widgets/{widgetId}", { ids: { dashboardId, widgetId }, body, options });
  }

  /**
   * Delete dashboard widget.
   *
   * Removes one widget from a dashboard; the report it rendered is untouched. A delete that another request's
   * change or delete of the widget overtook answers 409 concurrency_conflict and removes nothing.
   *
   * Needs a token with `updateDashboard` on the workspace.
   *
   * It sends `DELETE /v1/dashboards/{dashboardId}/widgets/{widgetId}`.
   *
   * @param dashboardId The dashboard's ID.
   * @param widgetId The widget's ID.
   */
  deleteWidget(dashboardId: string, widgetId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/dashboards/{dashboardId}/widgets/{widgetId}", { ids: { dashboardId, widgetId }, options });
  }

  /**
   * Get dashboard widget data.
   *
   * Returns a report widget's computed cost data as its dashboard shows it: the widget's report read through the
   * dashboard's saved filter and over the dashboard's date range, unless the widget sets its own. A widget of
   * another type has no cost data and is refused, and one whose cost report was deleted answers 404. A chart
   * carries the calculation its report draws, in `calculations`, and a KPI showing a calculation carries it in
   * `kpiCalculation`. A KPI showing the month-end forecast reads the current month and carries it in
   * `forecast.total`; `forecast` is null on the month's last day or with too little history. A widget drawn as its
   * changes carries the tree in `changes`, or the reason it has none in `changesUnavailableReason`. A dashboard or
   * widget read by the hour leaves out a comparison whose hours are no longer kept.
   *
   * Needs a token with `viewDashboards` on the workspace to read the dashboard, `viewCosts` to read the widget's
   * cost, `viewCostReports` too for a widget whose report charts a business metric, and to read its calculations,
   * which are left out without it, and `viewBudgets` too for a widget whose report charts a budget.
   *
   * It sends `GET /v1/dashboards/{dashboardId}/widgets/{widgetId}/data`.
   *
   * @param dashboardId The dashboard's ID.
   * @param widgetId The widget's ID.
   */
  getWidgetData(dashboardId: string, widgetId: string, options?: RequestOptions): Promise<CostReportData> {
    return this._send("GET", "/v1/dashboards/{dashboardId}/widgets/{widgetId}/data", { ids: { dashboardId, widgetId }, options });
  }
}

class DataProcessingAgreementResource extends Resource {
  /**
   * Get data processing agreement status.
   *
   * Returns whether the organization's plan comes with a signed data processing agreement, and whether one is in
   * force. A missing agreement does not pause cost collection. Read-only: the agreement is signed outside the
   * product and recorded by Costnative.
   *
   * Needs an organization token with `viewOrganization`.
   *
   * It sends `GET /v1/data-processing-agreement`.
   */
  get(options?: RequestOptions): Promise<DataProcessingAgreementStatus> {
    return this._send("GET", "/v1/data-processing-agreement", { options });
  }
}

class EventsResource extends Resource {
  /**
   * List events.
   *
   * Returns the events of the last 30 days the token may read, newest first, each with the data its webhook
   * deliveries carry, including events no webhook received. Each event is read as the object it reports: a
   * workspace's events need its workspace, a connection's need the connections, billing events billing and audit
   * events the audit log. A workspaceId that names no workspace of the organization answers 404.
   *
   * Needs a token with `viewWorkspace`; a workspace token lists its own workspace only.
   *
   * It sends `GET /v1/events`.
   */
  list(query: Query<"ListEvents"> = {}, options?: RequestOptions): List<EventPage> {
    return this._list("/v1/events", { query, options });
  }

  /**
   * Get event.
   *
   * Returns one event of the last 30 days with the data its webhook deliveries carry. An event the token may not
   * read answers 404, as one that does not exist does.
   *
   * Needs a token with `viewWorkspace`; a workspace token reads one of its own workspace only.
   *
   * It sends `GET /v1/events/{eventId}`.
   *
   * @param eventId The event's ID.
   */
  get(eventId: string, options?: RequestOptions): Promise<Event> {
    return this._send("GET", "/v1/events/{eventId}", { ids: { eventId }, options });
  }
}

class ExchangeRatesResource extends Resource {
  /**
   * Get exchange rate.
   *
   * Returns the rate for a currency pair from the last ECB publication on or before date, named in effectiveDate;
   * the latest publication when date is omitted or later. Every pair derives through the euro, so inverse and
   * cross pairs are computed from the euro rates. A pair with no rate published on that day answers 404.
   *
   * Needs any valid token.
   *
   * It sends `GET /v1/exchange-rates/rate`.
   */
  get(query: Query<"GetExchangeRate">, options?: RequestOptions): Promise<ExchangeRate> {
    return this._send("GET", "/v1/exchange-rates/rate", { query, options });
  }

  /**
   * List exchange rates.
   *
   * Returns the published exchange rates over a window of publication days, paged; the window defaults to the
   * latest publication day. The earliest day comes first, and the rates of a day are by targetCurrency. Every
   * listed rate is from the euro. For any other pair read GET /v1/exchange-rates/rate.
   *
   * Needs any valid token.
   *
   * It sends `GET /v1/exchange-rates`.
   */
  list(query: Query<"ListExchangeRates"> = {}, options?: RequestOptions): List<ExchangeRatePage> {
    return this._list("/v1/exchange-rates", { query, options });
  }
}

class FoldersResource extends Resource {
  /**
   * List folders.
   *
   * Returns every folder of a workspace at any depth, one entry each, oldest first. parentFolderId says where each
   * one sits, so a client builds the tree from it. A folder the token cannot open is left out with the folders in
   * it.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/folders`.
   */
  list(query: Query<"ListFolders"> = {}, options?: RequestOptions): List<FolderPage> {
    return this._list("/v1/folders", { query, options });
  }

  /**
   * Create folder.
   *
   * Creates a new folder for organizing reports.
   *
   * Needs a token with `createFolder` on the workspace. It also needs `updateFolder` to attach a saved filter.
   *
   * It sends `POST /v1/folders`.
   */
  create(body: CreateFolderRequest, options?: CreateOptions): Promise<Versioned<Folder>> {
    return this._sendVersioned("POST", "/v1/folders", { body, options });
  }

  /**
   * Get folder.
   *
   * Returns a folder. The folders in it are listed with parentFolderId.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/folders/{folderId}`.
   *
   * @param folderId The folder's ID.
   */
  get(folderId: string, options?: RequestOptions): Promise<Versioned<Folder>> {
    return this._sendVersioned("GET", "/v1/folders/{folderId}", { ids: { folderId }, options });
  }

  /**
   * Update folder.
   *
   * Changes the fields the body names. A field left out keeps its value, a null parentFolderId moves the folder to
   * the top of the tree and a null savedFilterId detaches its saved filter. A report is read through its folders'
   * saved filters, so moving a folder a live share link reads through, or changing its filter, reads cost.
   *
   * Needs a token with `updateFolder` on the workspace. It also needs `viewCosts` to change what a live share link
   * shows.
   *
   * It sends `PATCH /v1/folders/{folderId}`.
   *
   * @param folderId The folder's ID.
   */
  update(folderId: string, body: UpdateFolderRequest = {}, options?: VersionOptions): Promise<Versioned<Folder>> {
    return this._sendVersioned("PATCH", "/v1/folders/{folderId}", { ids: { folderId }, body, options });
  }

  /**
   * Delete folder.
   *
   * Deletes a folder. Its reports, dashboards and subfolders move to its parent folder, or to the top level when
   * it has none, out from under its saved filter, so deleting a folder a live share link reads through reads cost.
   * A restricted folder has to be empty first.
   *
   * Needs a token with `deleteFolder` on the workspace. It also needs `viewCosts` to change what a live share link
   * shows.
   *
   * It sends `DELETE /v1/folders/{folderId}`.
   *
   * @param folderId The folder's ID.
   */
  delete(folderId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/folders/{folderId}", { ids: { folderId }, options });
  }

  /**
   * Get folder access.
   *
   * Returns whether the folder is restricted and who its grants name. A restricted folder, and every report,
   * dashboard and subfolder below it, is reached only by the members, teams or organization a grant names, at Can
   * view, Can edit or Can manage, and by the organization's Owners and service tokens; an item below it also
   * passes its own restriction, at the lowest right along the path. Needs Can manage on the folder.
   *
   * Needs a token with `updateFolder` on the workspace.
   *
   * It sends `GET /v1/folders/{folderId}/access`.
   *
   * @param folderId The folder's ID.
   */
  getAccess(folderId: string, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("GET", "/v1/folders/{folderId}/access", { ids: { folderId }, options });
  }

  /**
   * Set folder access.
   *
   * Restricts the folder, and with it every report, dashboard and subfolder below it, to the grants sent,
   * replacing every grant it held, or lifts its restriction when `isRestricted` is `false`, which takes no grants.
   * The grants of a member's token name that member at `canManage`; without that grant the answer is 400
   * validation_failed, whose errors[0] is object_access_own_grant_missing with the member's ID in `userId`, and
   * nothing is changed. Each member and team named must be an active member or a team of the organization. Needs
   * Can manage on the folder. A dashboard's share link leaves a report in a restricted folder out, so lifting the
   * restriction of one holding a report such a dashboard shows reads cost.
   *
   * Needs a token with `updateFolder` on the workspace. It also needs `viewCosts` to change what a live share link
   * shows.
   *
   * It sends `PUT /v1/folders/{folderId}/access`.
   *
   * @param folderId The folder's ID.
   */
  setAccess(folderId: string, body: SetObjectAccessRequest, options?: RequestOptions): Promise<ObjectAccess> {
    return this._send("PUT", "/v1/folders/{folderId}/access", { ids: { folderId }, body, options });
  }
}

class KubernetesResource extends Resource {
  /**
   * Get Kubernetes efficiency.
   *
   * Returns, without the cost of volumes, the cost, idle cost, unused request cost and CPU and memory used and
   * peak over requested of the workspace's Kubernetes clusters over a window, per cluster, namespace, workload,
   * node pool, region or value of a pod or node label, largest cost first. It reads the clusters' own rows, never
   * the cloud connection's, and returns at most 500 rows; total adds up every row, those left out included.
   *
   * Needs a token with `viewCosts` on the workspace. It also needs `viewCostReports` to read cost through a saved
   * filter.
   *
   * It sends `GET /v1/kubernetes/efficiency`.
   */
  getEfficiency(query: Query<"GetKubernetesEfficiency">, options?: RequestOptions): Promise<KubernetesEfficiency> {
    return this._send("GET", "/v1/kubernetes/efficiency", { query, options });
  }

  /**
   * Get Kubernetes efficiency over time.
   *
   * Returns, without the cost of volumes, the cost, idle cost, unused request cost and CPU and memory used and
   * peak over requested of the workspace's Kubernetes clusters together, one point per day, week, month or
   * quarter, oldest first. A bin without a report from any cluster has no point. The points of a window add up to
   * the total of GET /v1/kubernetes/efficiency over the same window and filter.
   *
   * Needs a token with `viewCosts` on the workspace. It also needs `viewCostReports` to read cost through a saved
   * filter.
   *
   * It sends `GET /v1/kubernetes/efficiency/history`.
   */
  getEfficiencyHistory(query: Query<"GetKubernetesEfficiencyHistory"> = {}, options?: RequestOptions): Promise<KubernetesEfficiencyHistory> {
    return this._send("GET", "/v1/kubernetes/efficiency/history", { query, options });
  }
}

class LookupTablesResource extends Resource {
  /**
   * List lookup tables.
   *
   * Returns the workspace's lookup tables by name, paged, each without its entries.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/lookup-tables`.
   */
  list(query: Query<"ListLookupTables"> = {}, options?: RequestOptions): List<LookupTablePage> {
    return this._list("/v1/lookup-tables", { query, options });
  }

  /**
   * Create a lookup table.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `POST /v1/lookup-tables`.
   */
  create(body: CreateLookupTableRequest, options?: CreateOptions): Promise<Versioned<LookupTable>> {
    return this._sendVersioned("POST", "/v1/lookup-tables", { body, options });
  }

  /**
   * Get a lookup table with its entries and patterns.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/lookup-tables/{lookupTableId}`.
   *
   * @param lookupTableId The lookup table's ID.
   */
  get(lookupTableId: string, options?: RequestOptions): Promise<Versioned<LookupTable>> {
    return this._sendVersioned("GET", "/v1/lookup-tables/{lookupTableId}", { ids: { lookupTableId }, options });
  }

  /**
   * Update lookup table.
   *
   * Changes the fields the body names, and a field left out keeps its value. Columns, entries and patterns are
   * each replaced whole. Columns in another order keep each entry's values, and a change that adds, renames or
   * removes a column needs the entries and patterns the table has, with a value for every column. A null filter
   * applies the table to every row, and an empty list of entries or patterns removes them all. Lookups are read at
   * query time, so a change restates every past month that reads the table. Refused with 409 in_use when it
   * removes or renames a column an allocation rule, cost report, dashboard, budget, cost alert, report schedule or
   * saved filter reads.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `PATCH /v1/lookup-tables/{lookupTableId}`.
   *
   * @param lookupTableId The lookup table's ID.
   */
  update(lookupTableId: string, body: UpdateLookupTableRequest = {}, options?: VersionOptions): Promise<Versioned<LookupTable>> {
    return this._sendVersioned("PATCH", "/v1/lookup-tables/{lookupTableId}", { ids: { lookupTableId }, body, options });
  }

  /**
   * Delete a lookup table.
   *
   * Removes the table with its entries and patterns. Refused with 409 in_use while an allocation rule, cost
   * report, dashboard, budget, cost alert, report schedule or saved filter reads one of its columns.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `DELETE /v1/lookup-tables/{lookupTableId}`.
   *
   * @param lookupTableId The lookup table's ID.
   */
  delete(lookupTableId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/lookup-tables/{lookupTableId}", { ids: { lookupTableId }, options });
  }
}

class MeResource extends Resource {
  /**
   * Get current token info.
   *
   * Returns the organization, the workspace and the capabilities of the token that sends the request, and the
   * workspace to use when none is named.
   *
   * Needs any valid token.
   *
   * It sends `GET /v1/me`.
   */
  get(options?: RequestOptions): Promise<Me> {
    return this._send("GET", "/v1/me", { options });
  }
}

class NotesResource extends Resource {
  /**
   * List notes.
   *
   * Returns the workspace's notes by startDate, earliest first, open ones unless includeResolved is set. With
   * costReportId, those on that report and the whole workspace's. search, sources, categories and tags narrow the
   * list; each list keeps a note holding any of its values. An unknown costReportId answers 404.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/notes`.
   */
  list(query: Query<"ListNotes"> = {}, options?: RequestOptions): List<NotePage> {
    return this._list("/v1/notes", { query, options });
  }

  /**
   * Create note.
   *
   * Pins a dated note to one to ten of the workspace's cost reports, or without costReportIds to every report of
   * the workspace, as a deploy pipeline or an incident tool does. The body names exactly one of startDate and
   * occurredAt, which dates the note in the workspace's time zone. On the whole workspace, endDate keeps the
   * alerts the note covers quiet through that day, which takes the right to manage alerts and sight of all the
   * cost it covers. A cost report that is not one of the workspace's answers 404 naming it.
   *
   * Needs a token with `updateCostReport` on the workspace for every request, and `manageCostAlerts` too for an
   * end day on a note without costReportIds, which keeps alerts quiet.
   *
   * It sends `POST /v1/notes`.
   */
  create(body: CreateNoteRequest, options?: CreateOptions): Promise<Versioned<Note>> {
    return this._sendVersioned("POST", "/v1/notes", { body, options });
  }

  /**
   * Get note.
   *
   * Returns a note of the workspace. One whose every cost report is deleted answers 404.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/notes/{noteId}`.
   *
   * @param noteId The note's ID.
   */
  get(noteId: string, options?: RequestOptions): Promise<Versioned<Note>> {
    return this._sendVersioned("GET", "/v1/notes/{noteId}", { ids: { noteId }, options });
  }

  /**
   * Update note.
   *
   * Changes the fields the body names. A field left out keeps its value, and null removes the url, occurredAt,
   * filter, category or endDate and puts the note on the whole workspace for costReportIds. isResolved resolves
   * the note or reopens it. A budget's or cost alert's note records what fired and takes isResolved alone. A note
   * left on the whole workspace with an end day keeps alerts quiet, which takes the right to manage alerts and
   * sight of all the cost it covers.
   *
   * Needs a token with `updateCostReport` on the workspace for every request, and `manageCostAlerts` too where the
   * note then stands on the whole workspace with an end day, which keeps alerts quiet.
   *
   * It sends `PATCH /v1/notes/{noteId}`.
   *
   * @param noteId The note's ID.
   */
  update(noteId: string, body: UpdateNoteRequest = {}, options?: VersionOptions): Promise<Versioned<Note>> {
    return this._sendVersioned("PATCH", "/v1/notes/{noteId}", { ids: { noteId }, body, options });
  }

  /**
   * Delete note.
   *
   * Deletes a note, a budget's or cost alert's included; the cost reports it stood on stay.
   *
   * Needs a token with `updateCostReport` on the workspace.
   *
   * It sends `DELETE /v1/notes/{noteId}`.
   *
   * @param noteId The note's ID.
   */
  delete(noteId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/notes/{noteId}", { ids: { noteId }, options });
  }
}

class NotificationChannelsResource extends Resource {
  /**
   * List notification channels.
   *
   * Returns the organization's notification channels, by name: email, Slack, Teams and webhooks. A Slack channel
   * added with Add to Slack in the console is listed too and can only be read here.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/notification-channels`.
   */
  list(query: Query<"ListNotificationChannels"> = {}, options?: RequestOptions): List<NotificationChannelPage> {
    return this._list("/v1/notification-channels", { query, options });
  }

  /**
   * Create notification channel.
   *
   * Creates a notification channel that budgets, cost alerts, anomalies, expiring commitments, credit notices and
   * stale connections deliver to as they are routed. Scheduled reports reach email, Slack and Teams channels only,
   * never a webhook. A webhook also receives the state changes its `eventTypes` subscribe to. The body names
   * exactly one of `email`, `slack`, `teams` and `webhook`, which is the type of the channel for good. A webhook
   * created without a `signingSecret` is given one, which this answer returns once in `webhook.signingSecret`. A
   * type of channel the organization's plan does not include is refused with 403 `plan_upgrade_required`.
   *
   * Needs an organization token with `createNotificationChannel`.
   *
   * It sends `POST /v1/notification-channels`.
   */
  create(body: CreateNotificationChannelRequest, options?: CreateOptions): Promise<Versioned<NotificationChannel>> {
    return this._sendVersioned("POST", "/v1/notification-channels", { body, options });
  }

  /**
   * Get notification channel.
   *
   * Returns a notification channel. The address of a Slack, Teams or webhook channel is shown as its host alone,
   * and a signing secret not at all. A channel added with Add to Slack has no address: it is shown with its Slack
   * workspace and channel.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/notification-channels/{notificationChannelId}`.
   *
   * @param notificationChannelId The notification channel's ID.
   */
  get(notificationChannelId: string, options?: RequestOptions): Promise<Versioned<NotificationChannel>> {
    return this._sendVersioned("GET", "/v1/notification-channels/{notificationChannelId}", { ids: { notificationChannelId }, options });
  }

  /**
   * Update notification channel.
   *
   * Changes the fields the body names and returns the notification channel. A field left out keeps its value, and
   * null is refused unless the field says otherwise. The settings are merged the same way: `email`, `slack`,
   * `teams` or `webhook` changes only what it names. The type of a channel cannot change, so the settings of
   * another type are refused with 400.
   *
   * Needs an organization token with `updateNotificationChannel`.
   *
   * It sends `PATCH /v1/notification-channels/{notificationChannelId}`.
   *
   * @param notificationChannelId The notification channel's ID.
   */
  update(notificationChannelId: string, body: UpdateNotificationChannelRequest = {}, options?: VersionOptions): Promise<Versioned<NotificationChannel>> {
    return this._sendVersioned("PATCH", "/v1/notification-channels/{notificationChannelId}", { ids: { notificationChannelId }, body, options });
  }

  /**
   * Delete notification channel.
   *
   * Deletes a notification channel and skips its pending deliveries. The channel is taken out of every cost alert,
   * budget, workspace anomaly routing and report schedule that used it, and one left with no channel sends nothing
   * until it is given another.
   *
   * Needs an organization token with `deleteNotificationChannel`.
   *
   * It sends `DELETE /v1/notification-channels/{notificationChannelId}`.
   *
   * @param notificationChannelId The notification channel's ID.
   */
  delete(notificationChannelId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/notification-channels/{notificationChannelId}", { ids: { notificationChannelId }, options });
  }
}

class PlanResource extends Resource {
  /**
   * Get plan.
   *
   * Returns the organization's plan, every limit it has, the limits agreed for the organization alone, and the
   * published plans to compare with, so you can see what the next one allows.
   *
   * Needs an organization token with `viewOrganization`.
   *
   * It sends `GET /v1/plan`.
   */
  get(options?: RequestOptions): Promise<OrganizationPlan> {
    return this._send("GET", "/v1/plan", { options });
  }
}

class ProvidersResource extends Resource {
  /**
   * List providers.
   *
   * Lists the providers Costnative knows, with the ways each signs in and the credentials and settings a
   * connection takes: which are needed and when, which are secret, and the values one is limited to. The type of
   * each says whether it can be connected. One not yet offered to your organization is left out. The order is the
   * same for every organization and has no meaning.
   *
   * Needs any valid token.
   *
   * It sends `GET /v1/providers`.
   */
  list(query: Query<"ListProviders"> = {}, options?: RequestOptions): List<ProviderPage> {
    return this._list("/v1/providers", { query, options });
  }

  /**
   * Get provider trust identity.
   *
   * Returns whom your account at the provider trusts, or shares its data with, before it is connected. AWS: the
   * principal and the external ID your IAM role names, for accounts of the commercial partition (aws). A provider
   * that takes a federated credential: the issuer, subject and audience. A Google source: the service account to
   * share it with. Until the identity was created, the answer is 404 not_found, whose errors[0] is
   * not_provisioned, and PUT creates it. AWS needs no PUT. A provider without one answers 404 not_found, whose
   * errors[0] is no_trust_identity.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `GET /v1/providers/{provider}/trust-identity`.
   *
   * @param provider The provider, by its key, such as `aws`, `gcp` or `azure`.
   */
  getTrustIdentity(provider: string, options?: RequestOptions): Promise<ProviderTrustIdentity> {
    return this._send("GET", "/v1/providers/{provider}/trust-identity", { ids: { provider }, options });
  }

  /**
   * Provision provider trust identity.
   *
   * Creates the identity your account at the provider trusts, or shares its data with, when your organization has
   * none, and returns it: 201 when it was created, 200 when your organization had it. One identity serves every
   * provider but AWS, so a second provider answers 200. The same request again returns the same identity. Enter
   * its values at the provider, then create the connection: one with `authenticationMethod` set to `federated`
   * stores no secret. AWS has nothing to create, so the answer is what GET returns, with 200. A provider without a
   * trust identity answers 404 not_found, whose errors[0] is no_trust_identity. An organization may send 10 of
   * these requests a minute, and setting up a connection in the console counts toward them; the next is 429.
   *
   * Needs an organization token with `manageConnections`.
   *
   * It sends `PUT /v1/providers/{provider}/trust-identity`.
   *
   * @param provider The provider, by its key, such as `aws`, `gcp` or `azure`.
   */
  provisionTrustIdentity(provider: string, options?: RequestOptions): Promise<ProviderTrustIdentity> {
    return this._send("PUT", "/v1/providers/{provider}/trust-identity", { ids: { provider }, options });
  }
}

class ReportSchedulesResource extends Resource {
  /**
   * Bulk update report schedules.
   *
   * Changes the fields the body names on up to 100 report schedules of a workspace, all or none, each as an update
   * of that report schedule alone changes it. It names at least one field.
   *
   * Needs a token with `manageReportSchedules` on the workspace for every request, and `viewSavingsFindings` too
   * to change the channels of a schedule with a savings block or whose dashboard shows a savings view.
   *
   * It sends `POST /v1/report-schedules/bulk`.
   */
  bulkUpdate(body: BulkUpdateReportSchedulesRequest, options?: RequestOptions): Promise<ReportSchedulesBulkUpdated> {
    return this._send("POST", "/v1/report-schedules/bulk", { body, options });
  }

  /**
   * List report schedules.
   *
   * Returns a workspace's report schedules, newest first, of cost reports and dashboards alike, or those of the
   * one costReportId or dashboardId names. A schedule of a report or dashboard the token may not open is left out.
   *
   * Needs a token with `viewReportSchedules` on the workspace.
   *
   * It sends `GET /v1/report-schedules`.
   */
  list(query: Query<"ListReportSchedules"> = {}, options?: RequestOptions): List<ReportSchedulePage> {
    return this._list("/v1/report-schedules", { query, options });
  }

  /**
   * Create report schedule.
   *
   * Schedules a delivery of a cost report or of a dashboard, whichever one of costReportId and dashboardId the
   * body names, to email, Slack or Teams channels. A cost report takes blocks. A dashboard goes as each widget's
   * figure and a link to the dashboard, and blocks for it are refused with 400. A restricted cost report or
   * dashboard needs Can manage, else it is refused with 403 object_not_shared.
   *
   * Needs a token with `manageReportSchedules` on the workspace for every request, and `viewSavingsFindings` too
   * for a savings block, over the view its savingsViewId names, and when the dashboard shows a savings view.
   *
   * It sends `POST /v1/report-schedules`.
   */
  create(body: CreateReportScheduleRequest, options?: CreateOptions): Promise<Versioned<ReportSchedule>> {
    return this._sendVersioned("POST", "/v1/report-schedules", { body, options });
  }

  /**
   * Get report schedule.
   *
   * Returns a specific report schedule.
   *
   * Needs a token with `viewReportSchedules` on the workspace.
   *
   * It sends `GET /v1/report-schedules/{reportScheduleId}`.
   *
   * @param reportScheduleId The report schedule's ID.
   */
  get(reportScheduleId: string, options?: RequestOptions): Promise<Versioned<ReportSchedule>> {
    return this._sendVersioned("GET", "/v1/report-schedules/{reportScheduleId}", { ids: { reportScheduleId }, options });
  }

  /**
   * Update report schedule.
   *
   * Changes the fields the body names and returns the schedule as stored. A field left out keeps its value, an
   * empty blocks returns to the standard message, null is taken for a day the schedule does not have, and it is
   * refused for every other field. isEnabled pauses or resumes it, in one write with the other fields. What it
   * delivers cannot change, and a dashboard's schedule refuses blocks with 400.
   *
   * Needs a token with `manageReportSchedules` on the workspace for every request, and `viewSavingsFindings` too
   * for a savings block, over the view its savingsViewId names, and to change the channels of a schedule that has
   * one or whose dashboard shows a savings view.
   *
   * It sends `PATCH /v1/report-schedules/{reportScheduleId}`.
   *
   * @param reportScheduleId The report schedule's ID.
   */
  update(reportScheduleId: string, body: UpdateReportScheduleRequest = {}, options?: VersionOptions): Promise<Versioned<ReportSchedule>> {
    return this._sendVersioned("PATCH", "/v1/report-schedules/{reportScheduleId}", { ids: { reportScheduleId }, body, options });
  }

  /**
   * Delete report schedule.
   *
   * Deletes a report schedule.
   *
   * Needs a token with `manageReportSchedules` on the workspace.
   *
   * It sends `DELETE /v1/report-schedules/{reportScheduleId}`.
   *
   * @param reportScheduleId The report schedule's ID.
   */
  delete(reportScheduleId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/report-schedules/{reportScheduleId}", { ids: { reportScheduleId }, options });
  }

  /**
   * Duplicate report schedule.
   *
   * Copies a report schedule with what it delivers, its times, channels and blocks, named "Copy of" and its name.
   * The copy is paused and has never been sent, so it can be tried with a send now before it is turned on with
   * isEnabled.
   *
   * Needs a token with `manageReportSchedules` on the workspace for every request, and `viewSavingsFindings` too
   * when the original has a savings block or its dashboard shows a savings view.
   *
   * It sends `POST /v1/report-schedules/{reportScheduleId}/duplicate`.
   *
   * @param reportScheduleId The report schedule's ID.
   */
  duplicate(reportScheduleId: string, options?: CreateOptions): Promise<Versioned<ReportSchedule>> {
    return this._sendVersioned("POST", "/v1/report-schedules/{reportScheduleId}/duplicate", { ids: { reportScheduleId }, options });
  }

  /**
   * Get report schedule run message.
   *
   * What one run of the last 30 days sent, as the blocks the channel type `channelType` shows, with the figures
   * the run carried, never today's. `figures` holds what a summary block states. When the run sent the report's
   * link alone, `isLinkOnly` is true and `blocks` is empty. A run no longer kept is not found, and one read
   * through a restricted tag key is refused with 403 tag_key_restricted to a token without manageTagKeys.
   *
   * Needs a token with `viewReportSchedules` and `viewCosts` on the workspace.
   *
   * It sends `GET /v1/report-schedules/{reportScheduleId}/runs/{runId}/message`.
   *
   * @param reportScheduleId The report schedule's ID.
   * @param runId The run's ID, as the runs list names it.
   */
  getRunMessage(reportScheduleId: string, runId: string, query: Query<"GetReportScheduleRunMessage"> = {}, options?: RequestOptions): Promise<ReportSchedulePreview> {
    return this._send("GET", "/v1/report-schedules/{reportScheduleId}/runs/{runId}/message", { ids: { reportScheduleId, runId }, query, options });
  }

  /**
   * List report schedule runs.
   *
   * The schedule's runs of the last 30 days, newest first, at most 100 in all: each scheduled or requested send,
   * with what happened at every channel it went to.
   *
   * Needs a token with `viewReportSchedules` on the workspace.
   *
   * It sends `GET /v1/report-schedules/{reportScheduleId}/runs`.
   *
   * @param reportScheduleId The report schedule's ID.
   */
  listRuns(reportScheduleId: string, query: Query<"ListReportScheduleRuns"> = {}, options?: RequestOptions): List<ReportScheduleRunPage> {
    return this._list("/v1/report-schedules/{reportScheduleId}/runs", { ids: { reportScheduleId }, query, options });
  }

  /**
   * Preview report schedule.
   *
   * Reads the message a report schedule of a cost report with these options would send now, its first send, and
   * returns it as the blocks the channel type `channelType` shows, in order: each block's title and text, or for a
   * schedule without blocks the summary, the report's largest groups and the alerts that fired. `figures` holds
   * what a summary block states. Slack blocks are cut to the 3,000 characters a section takes. An email is written
   * in `language`, Slack and Teams in English. When the report does not read, `isLinkOnly` is true, as the
   * delivery would carry the report's link alone. Nothing is saved or sent.
   *
   * Needs a token with `viewReportSchedules` on the workspace for every preview, `viewCosts` for every preview,
   * `viewCostReports` for every preview, and `viewSavingsFindings` too for a savings block, over the view its
   * savingsViewId names.
   *
   * It sends `POST /v1/report-schedules/preview`.
   */
  preview(body: PreviewReportScheduleRequest, options?: RequestOptions): Promise<ReportSchedulePreview> {
    return this._send("POST", "/v1/report-schedules/preview", { body, options });
  }

  /**
   * Resend report schedule run.
   *
   * Sends a run again. Without channelIds, every failed delivery of the run is sent again under the key its
   * receiver deduplicates by. With channelIds, only those channels: each one's failed delivery, and the run's own
   * figures to a channel the run never reached. A channel named that is switched off or deleted answers 404. 409
   * when nothing in the run failed or is missing from the channels named. Resends and sends now share a budget of
   * 10 an hour per organization; the next is 429.
   *
   * Needs a token with `manageReportSchedules` on the workspace for every request, and `viewSavingsFindings` too
   * when the run listed savings findings.
   *
   * It sends `POST /v1/report-schedules/{reportScheduleId}/runs/{runId}/resend`.
   *
   * @param reportScheduleId The report schedule's ID.
   * @param runId The run's ID, as the runs list names it.
   */
  resendRun(reportScheduleId: string, runId: string, body: ResendReportScheduleRunRequest = {}, options?: RequestOptions): Promise<ReportScheduleRunResent> {
    return this._send("POST", "/v1/report-schedules/{reportScheduleId}/runs/{runId}/resend", { ids: { reportScheduleId, runId }, body, options });
  }

  /**
   * Send report schedule now.
   *
   * Asks for one delivery outside the schedule, sent within five minutes as a run of its own to every channel the
   * schedule names. Its times and the last scheduled send stay as they are, and a paused or `onDemand` schedule
   * can be sent too. 409 while an earlier send now is still waiting, or when the schedule names no channel. Sends
   * now and resends share a budget of 10 an hour per organization; the next is 429.
   *
   * Needs a token with `manageReportSchedules` on the workspace for every request, and `viewSavingsFindings` too
   * when the schedule has a savings block or its dashboard shows a savings view.
   *
   * It sends `POST /v1/report-schedules/{reportScheduleId}/send`.
   *
   * @param reportScheduleId The report schedule's ID.
   */
  send(reportScheduleId: string, options?: RequestOptions): Promise<ReportSchedule> {
    return this._send("POST", "/v1/report-schedules/{reportScheduleId}/send", { ids: { reportScheduleId }, options });
  }
}

class SavedFiltersResource extends Resource {
  /**
   * List saved filters.
   *
   * Returns all saved filters for a workspace, by name.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/saved-filters`.
   */
  list(query: Query<"ListSavedFilters"> = {}, options?: RequestOptions): List<SavedFilterPage> {
    return this._list("/v1/saved-filters", { query, options });
  }

  /**
   * Create saved filter.
   *
   * Creates a reusable filter configuration.
   *
   * Needs a token with `createSavedFilter` on the workspace.
   *
   * It sends `POST /v1/saved-filters`.
   */
  create(body: CreateSavedFilterRequest, options?: CreateOptions): Promise<Versioned<SavedFilter>> {
    return this._sendVersioned("POST", "/v1/saved-filters", { body, options });
  }

  /**
   * Get saved filter.
   *
   * Returns a specific saved filter.
   *
   * Needs a token with `viewCostReports` on the workspace.
   *
   * It sends `GET /v1/saved-filters/{savedFilterId}`.
   *
   * @param savedFilterId The saved filter's ID.
   */
  get(savedFilterId: string, options?: RequestOptions): Promise<Versioned<SavedFilter>> {
    return this._sendVersioned("GET", "/v1/saved-filters/{savedFilterId}", { ids: { savedFilterId }, options });
  }

  /**
   * Update saved filter.
   *
   * Changes the fields the body names. A field left out keeps its value, and null is refused on each. A share link
   * shows its report or dashboard through the filters saved on it, so changing one a live link reads through reads
   * cost.
   *
   * Needs a token with `updateSavedFilter` on the workspace. It also needs `viewCosts` to change what a live share
   * link shows.
   *
   * It sends `PATCH /v1/saved-filters/{savedFilterId}`.
   *
   * @param savedFilterId The saved filter's ID.
   */
  update(savedFilterId: string, body: UpdateSavedFilterRequest = {}, options?: VersionOptions): Promise<Versioned<SavedFilter>> {
    return this._sendVersioned("PATCH", "/v1/saved-filters/{savedFilterId}", { ids: { savedFilterId }, body, options });
  }

  /**
   * Delete saved filter.
   *
   * Deletes a saved filter. Refused with 409 in_use, naming them, while cost reports, cost alerts, dashboards,
   * folders or teams use it.
   *
   * Needs a token with `deleteSavedFilter` on the workspace.
   *
   * It sends `DELETE /v1/saved-filters/{savedFilterId}`.
   *
   * @param savedFilterId The saved filter's ID.
   */
  delete(savedFilterId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/saved-filters/{savedFilterId}", { ids: { savedFilterId }, options });
  }
}

class SavingsDeclineRulesResource extends Resource {
  /**
   * List savings decline rules.
   *
   * Returns the rules that decline the workspace's savings findings, newest first, ended ones included until they
   * are deleted. A reader whom an access policy narrows sees a rule for one account only while it declines
   * findings they may see.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-decline-rules`.
   */
  list(query: Query<"ListSavingsDeclineRules"> = {}, options?: RequestOptions): List<SavingsDeclineRulePage> {
    return this._list("/v1/savings-decline-rules", { query, options });
  }

  /**
   * Create savings decline rule.
   *
   * Declines every savings finding of one source and recommendation type, in one provider account or in all of
   * them: the open ones at once, and each new one before anything is sent about it. A finding a person decided
   * stays as it is. It takes sight of all the workspace's cost. A rule is never changed: delete it and create
   * another. An ended rule for the same findings is deleted when its successor is created. Changes nothing in the
   * cloud.
   *
   * Needs a token with `respondToSavingsFinding` on the workspace.
   *
   * It sends `POST /v1/savings-decline-rules`.
   */
  create(body: CreateSavingsDeclineRuleRequest, options?: CreateOptions): Promise<SavingsDeclineRule> {
    return this._send("POST", "/v1/savings-decline-rules", { body, options });
  }

  /**
   * Get savings decline rule.
   *
   * Returns a rule that declines the workspace's savings findings. A reader whom an access policy narrows sees a
   * rule for one account only while it declines findings they may see, and any other answers 404.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-decline-rules/{savingsDeclineRuleId}`.
   *
   * @param savingsDeclineRuleId The savings decline rule's ID.
   */
  get(savingsDeclineRuleId: string, options?: RequestOptions): Promise<SavingsDeclineRule> {
    return this._send("GET", "/v1/savings-decline-rules/{savingsDeclineRuleId}", { ids: { savingsDeclineRuleId }, options });
  }

  /**
   * Delete savings decline rule.
   *
   * Deletes the rule and opens the savings findings it declined again, but for those another rule declines. It
   * takes sight of all the workspace's cost.
   *
   * Needs a token with `respondToSavingsFinding` on the workspace.
   *
   * It sends `DELETE /v1/savings-decline-rules/{savingsDeclineRuleId}`.
   *
   * @param savingsDeclineRuleId The savings decline rule's ID.
   */
  delete(savingsDeclineRuleId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/savings-decline-rules/{savingsDeclineRuleId}", { ids: { savingsDeclineRuleId }, options });
  }
}

class SavingsFindingsResource extends Resource {
  /**
   * Accept savings finding.
   *
   * Records that the workspace will act on an open savings finding, which moves it to accepted. Changes nothing in
   * the cloud.
   *
   * Needs a token with `respondToSavingsFinding` on the workspace.
   *
   * It sends `POST /v1/savings-findings/{savingsFindingId}/accept`.
   *
   * @param savingsFindingId The savings finding's ID.
   */
  accept(savingsFindingId: string, options?: RequestOptions): Promise<SavingsFinding> {
    return this._send("POST", "/v1/savings-findings/{savingsFindingId}/accept", { ids: { savingsFindingId }, options });
  }

  /**
   * Decline savings finding.
   *
   * Declines an open or accepted savings finding with the reason the workspace gives, which moves it to declined.
   * Changes nothing in the cloud.
   *
   * Needs a token with `respondToSavingsFinding` on the workspace.
   *
   * It sends `POST /v1/savings-findings/{savingsFindingId}/decline`.
   *
   * @param savingsFindingId The savings finding's ID.
   */
  decline(savingsFindingId: string, body: DeclineSavingsFindingRequest, options?: RequestOptions): Promise<SavingsFinding> {
    return this._send("POST", "/v1/savings-findings/{savingsFindingId}/decline", { ids: { savingsFindingId }, body, options });
  }

  /**
   * Get savings finding.
   *
   * Returns one savings finding of the workspace's savings queue with its evidence and its latest measurement. A
   * curated finding is found only on a plan that includes curated savings.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-findings/{savingsFindingId}`.
   *
   * @param savingsFindingId The savings finding's ID.
   */
  get(savingsFindingId: string, options?: RequestOptions): Promise<SavingsFinding> {
    return this._send("GET", "/v1/savings-findings/{savingsFindingId}", { ids: { savingsFindingId }, options });
  }

  /**
   * Update savings finding.
   *
   * Changes the fields the body names. A field left out keeps its value. Any savings finding not declined or
   * withdrawn takes an owner, a provider's or a curated one included, and a provider's daily refresh keeps it. An
   * `ownerName` of null takes back the owner a member assigned, and leaves a finding nobody assigned an owner as
   * it is. Changes nothing in the cloud.
   *
   * Needs a token with `manageSavingsFindings` on the workspace.
   *
   * It sends `PATCH /v1/savings-findings/{savingsFindingId}`.
   *
   * @param savingsFindingId The savings finding's ID.
   */
  update(savingsFindingId: string, body: UpdateSavingsFindingRequest = {}, options?: RequestOptions): Promise<SavingsFinding> {
    return this._send("PATCH", "/v1/savings-findings/{savingsFindingId}", { ids: { savingsFindingId }, body, options });
  }

  /**
   * Get savings finding remediation.
   *
   * Returns the steps that apply one savings finding, as the console shows them under How to apply, and for a
   * Kubernetes container's requests the change as data. Costnative runs none of it.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-findings/{savingsFindingId}/remediation`.
   *
   * @param savingsFindingId The savings finding's ID.
   */
  getRemediation(savingsFindingId: string, options?: RequestOptions): Promise<SavingsFindingRemediation> {
    return this._send("GET", "/v1/savings-findings/{savingsFindingId}/remediation", { ids: { savingsFindingId }, options });
  }

  /**
   * Mark savings finding implemented.
   *
   * Records that the change an accepted savings finding recommends was made, which moves it to implemented. Later
   * measurements start from the day of the change, which is today in the workspace's time zone unless
   * `implementedDate` names an earlier one. Changes nothing in the cloud.
   *
   * Needs a token with `respondToSavingsFinding` on the workspace.
   *
   * It sends `POST /v1/savings-findings/{savingsFindingId}/implement`.
   *
   * @param savingsFindingId The savings finding's ID.
   */
  implement(savingsFindingId: string, body: ImplementSavingsFindingRequest = {}, options?: RequestOptions): Promise<SavingsFinding> {
    return this._send("POST", "/v1/savings-findings/{savingsFindingId}/implement", { ids: { savingsFindingId }, body, options });
  }

  /**
   * List savings findings.
   *
   * Returns the workspace's savings queue: the savings findings of the stages named, or of every status without
   * one, narrowed by sources, types, the connections that generated them, the resources of a cost estimate, a
   * minimum monthly saving, the provider accounts and regions a finding names, the UTC days it was found on, its
   * owner and its efforts. sort orders them newest first, which is the default, or largest saving first. Values of
   * one list are alternatives and the filters all apply. Costnative's curated findings are listed only on a plan
   * that includes them. costEstimateId lists the findings whose resource equals, ignoring case, an id on one of
   * that estimate's resources. One of connectionIds, a costEstimateId or ownerSegmentId the workspace does not
   * have answers 404.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-findings`.
   */
  list(query: Query<"ListSavingsFindings"> = {}, options?: RequestOptions): List<SavingsFindingPage> {
    return this._list("/v1/savings-findings", { query, options });
  }
}

class SavingsViewsResource extends Resource {
  /**
   * List savings views.
   *
   * Returns the workspace's savings views of the savings queue, by name.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-views`.
   */
  list(query: Query<"ListSavingsViews"> = {}, options?: RequestOptions): List<SavingsViewPage> {
    return this._list("/v1/savings-views", { query, options });
  }

  /**
   * Create savings view.
   *
   * Saves a set of savings queue filters as a named view of the workspace.
   *
   * Needs a token with `manageSavingsFindings` on the workspace.
   *
   * It sends `POST /v1/savings-views`.
   */
  create(body: CreateSavingsViewRequest, options?: CreateOptions): Promise<Versioned<SavingsView>> {
    return this._sendVersioned("POST", "/v1/savings-views", { body, options });
  }

  /**
   * Get savings view.
   *
   * Returns a savings view of the workspace's savings queue.
   *
   * Needs a token with `viewSavingsFindings` on the workspace.
   *
   * It sends `GET /v1/savings-views/{savingsViewId}`.
   *
   * @param savingsViewId The savings view's ID.
   */
  get(savingsViewId: string, options?: RequestOptions): Promise<Versioned<SavingsView>> {
    return this._sendVersioned("GET", "/v1/savings-views/{savingsViewId}", { ids: { savingsViewId }, options });
  }

  /**
   * Update savings view.
   *
   * Changes the fields the body names. A field left out keeps its value and null clears a filter. Each list is
   * replaced whole and cannot be empty. The three owner filters are alternatives, so one with a value takes the
   * place of the one the view has.
   *
   * Needs a token with `manageSavingsFindings` on the workspace.
   *
   * It sends `PATCH /v1/savings-views/{savingsViewId}`.
   *
   * @param savingsViewId The savings view's ID.
   */
  update(savingsViewId: string, body: UpdateSavingsViewRequest = {}, options?: VersionOptions): Promise<Versioned<SavingsView>> {
    return this._sendVersioned("PATCH", "/v1/savings-views/{savingsViewId}", { ids: { savingsViewId }, body, options });
  }

  /**
   * Delete savings view.
   *
   * Deletes a savings view of the savings queue. The dashboard widgets that show it are deleted too. The savings
   * findings it listed stay.
   *
   * Needs a token with `manageSavingsFindings` on the workspace.
   *
   * It sends `DELETE /v1/savings-views/{savingsViewId}`.
   *
   * @param savingsViewId The savings view's ID.
   */
  delete(savingsViewId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/savings-views/{savingsViewId}", { ids: { savingsViewId }, options });
  }
}

class SegmentsResource extends Resource {
  /**
   * List segments.
   *
   * Returns the segments cost can be assigned to in a workspace, paged: the direct ones by product and cost
   * center, then the shared ones.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/segments`.
   */
  list(query: Query<"ListSegments"> = {}, options?: RequestOptions): List<SegmentPage> {
    return this._list("/v1/segments", { query, options });
  }

  /**
   * Create a segment.
   *
   * Creates a direct segment, which a team in Costnative or a name owns, or a shared one, whose cost is split
   * across direct segments. The body names exactly one of `name` and `teamId`. Refused with 409 conflict when the
   * workspace has a segment with the same owner, product and cost center, or a shared one with the same name.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `POST /v1/segments`.
   */
  create(body: CreateSegmentRequest = {}, options?: CreateOptions): Promise<Versioned<Segment>> {
    return this._sendVersioned("POST", "/v1/segments", { body, options });
  }

  /**
   * Get a segment.
   *
   * Returns one segment, a shared one with its split, as the list of segments answers it.
   *
   * Needs a token with `viewCostAllocation` on the workspace.
   *
   * It sends `GET /v1/segments/{segmentId}`.
   *
   * @param segmentId The segment's ID.
   */
  get(segmentId: string, options?: RequestOptions): Promise<Versioned<Segment>> {
    return this._sendVersioned("GET", "/v1/segments/{segmentId}", { ids: { segmentId }, options });
  }

  /**
   * Update segment.
   *
   * Changes the fields the body names, and a field left out keeps its value. Either kind of segment takes a name
   * and anomaly channels, a direct one a team, a product and a cost center, and a shared one a split, which is
   * replaced whole. A team takes the place of a direct segment's name and a name that of its team, so send one of
   * them. Null is taken for a field the segment has no value in, which changes nothing, and for a team or a name
   * beside the other.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `PATCH /v1/segments/{segmentId}`.
   *
   * @param segmentId The segment's ID.
   */
  update(segmentId: string, body: UpdateSegmentRequest = {}, options?: VersionOptions): Promise<Versioned<Segment>> {
    return this._sendVersioned("PATCH", "/v1/segments/{segmentId}", { ids: { segmentId }, body, options });
  }

  /**
   * Delete a segment.
   *
   * Refused with 409 in_use while any rule still assigns cost to it, any budget measures it, a shared segment's
   * split names it, or an allocation rule, cost report, dashboard, budget, cost alert, report schedule, saved
   * filter or calculation filters to it.
   *
   * Needs a token with `manageCostAllocation` on the workspace.
   *
   * It sends `DELETE /v1/segments/{segmentId}`.
   *
   * @param segmentId The segment's ID.
   */
  delete(segmentId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/segments/{segmentId}", { ids: { segmentId }, options });
  }
}

class TagKeysResource extends Resource {
  /**
   * Get tag key.
   *
   * Returns one tag key. A restricted one is 404 to a token without manageTagKeys.
   *
   * Needs an organization token with `viewOrganization`.
   *
   * It sends `GET /v1/tag-keys/{tagKeyId}`.
   *
   * @param tagKeyId The tag key's ID.
   */
  get(tagKeyId: string, options?: RequestOptions): Promise<TagKey> {
    return this._send("GET", "/v1/tag-keys/{tagKeyId}", { ids: { tagKeyId }, options });
  }

  /**
   * Update tag key.
   *
   * Changes where a tag key stands in the console's menus and whether it is restricted, and returns it as stored.
   * A field left out keeps its value, and null is refused. A restricted key is grouped by, filtered on and listed
   * only for readers holding manageTagKeys; every other reader's cost read through it is refused with 403
   * tag_key_restricted.
   *
   * Needs an organization token with `manageTagKeys`.
   *
   * It sends `PATCH /v1/tag-keys/{tagKeyId}`.
   *
   * @param tagKeyId The tag key's ID.
   */
  update(tagKeyId: string, body: UpdateTagKeyRequest = {}, options?: RequestOptions): Promise<TagKey> {
    return this._send("PATCH", "/v1/tag-keys/{tagKeyId}", { ids: { tagKeyId }, body, options });
  }

  /**
   * Delete tag key.
   *
   * Takes a tag key out of the list, with its visibility. No cost changes, and the next import that carries the
   * key lists it again as shown. A restricted key is refused with 422 until its restriction is lifted, since every
   * reader would see its cost once it is gone.
   *
   * Needs an organization token with `manageTagKeys`.
   *
   * It sends `DELETE /v1/tag-keys/{tagKeyId}`.
   *
   * @param tagKeyId The tag key's ID.
   */
  delete(tagKeyId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/tag-keys/{tagKeyId}", { ids: { tagKeyId }, options });
  }

  /**
   * List tag keys.
   *
   * Lists the tag keys the organization's cost carries, the preferred ones first and then by key. Hidden ones are
   * listed. Restricted ones are left out for a token without manageTagKeys.
   *
   * Needs an organization token with `viewOrganization`.
   *
   * It sends `GET /v1/tag-keys`.
   */
  list(query: Query<"ListTagKeys"> = {}, options?: RequestOptions): List<TagKeyPage> {
    return this._list("/v1/tag-keys", { query, options });
  }
}

class TeamsResource extends Resource {
  /**
   * List teams.
   *
   * Returns the organization's teams by name, the Everyone team included.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/teams`.
   */
  list(query: Query<"ListTeams"> = {}, options?: RequestOptions): List<TeamPage> {
    return this._list("/v1/teams", { query, options });
  }

  /**
   * Create team.
   *
   * Creates a team with no members and no workspace access, and optionally a description and a visibility. Team
   * names are unique in the organization.
   *
   * Needs an organization token with `createTeam`.
   *
   * It sends `POST /v1/teams`.
   */
  create(body: CreateTeamRequest, options?: CreateOptions): Promise<Versioned<Team>> {
    return this._sendVersioned("POST", "/v1/teams", { body, options });
  }

  /**
   * Get team.
   *
   * Returns a team. Its members and its workspace access are lists of their own.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/teams/{teamId}`.
   *
   * @param teamId The team's ID.
   */
  get(teamId: string, options?: RequestOptions): Promise<Versioned<Team>> {
    return this._sendVersioned("GET", "/v1/teams/{teamId}", { ids: { teamId }, options });
  }

  /**
   * Update team.
   *
   * Changes the fields the body names. A field left out keeps its value, a null description removes it and an
   * empty anomalyChannelIds removes every channel. The Everyone team cannot be changed. The answer is the team as
   * Get team returns it.
   *
   * Needs an organization token with `manageTeam`.
   *
   * It sends `PATCH /v1/teams/{teamId}`.
   *
   * @param teamId The team's ID.
   */
  update(teamId: string, body: UpdateTeamRequest = {}, options?: VersionOptions): Promise<Versioned<Team>> {
    return this._sendVersioned("PATCH", "/v1/teams/{teamId}", { ids: { teamId }, body, options });
  }

  /**
   * Delete team.
   *
   * Deletes a team, its memberships and its workspace access. The Everyone team cannot be deleted.
   *
   * Needs an organization token with `deleteTeam`.
   *
   * It sends `DELETE /v1/teams/{teamId}`.
   *
   * @param teamId The team's ID.
   */
  delete(teamId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/teams/{teamId}", { ids: { teamId }, options });
  }

  /**
   * List team members.
   *
   * Returns the members of a team, by email address. The Everyone team holds every member of the organization.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/teams/{teamId}/members`.
   *
   * @param teamId The team's ID.
   */
  listMembers(teamId: string, query: Query<"ListTeamMembers"> = {}, options?: RequestOptions): List<TeamMemberPage> {
    return this._list("/v1/teams/{teamId}/members", { ids: { teamId }, query, options });
  }

  /**
   * Get team member.
   *
   * Returns one member of a team. Someone who is not on the team answers 404.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/teams/{teamId}/members/{userId}`.
   *
   * @param teamId The team's ID.
   * @param userId The member's ID.
   */
  getMember(teamId: string, userId: string, options?: RequestOptions): Promise<TeamMember> {
    return this._send("GET", "/v1/teams/{teamId}/members/{userId}", { ids: { teamId, userId }, options });
  }

  /**
   * Set team member.
   *
   * Puts a member of the organization on a team with a role, as a manager of the team or not, or replaces the role
   * and the flag of one who is on it. The same request again changes nothing. The Everyone team takes no members
   * of its own, and a role above the member's role in the organization is refused with 400, as is another role for
   * a member whose role follows it (`followsOrganizationRole`). The answer leaves `email`, `firstName` and
   * `lastName` null for a token without `viewUsers`. PATCH changes one field and keeps the other. 201 when the
   * request put the member on the team, 200 when they were on it.
   *
   * Needs an organization token with `manageTeam`.
   *
   * It sends `PUT /v1/teams/{teamId}/members/{userId}`.
   *
   * @param teamId The team's ID.
   * @param userId The member's ID, as `GET /v1/users` lists it.
   */
  setMember(teamId: string, userId: string, body: SetTeamMemberRequest, options?: RequestOptions): Promise<TeamMember> {
    return this._send("PUT", "/v1/teams/{teamId}/members/{userId}", { ids: { teamId, userId }, body, options });
  }

  /**
   * Update team member.
   *
   * Changes the fields the body names: the member's role on the team, and whether they manage it. A field left out
   * keeps its value, and null is refused. A role that follows the member's role in the organization
   * (`followsOrganizationRole`) is taken as it is and refused with 400 otherwise, and so is one above it. The
   * answer leaves `email`, `firstName` and `lastName` null for a token without `viewUsers`.
   *
   * Needs an organization token with `manageTeam`.
   *
   * It sends `PATCH /v1/teams/{teamId}/members/{userId}`.
   *
   * @param teamId The team's ID.
   * @param userId The member's ID.
   */
  updateMember(teamId: string, userId: string, body: UpdateTeamMemberRequest = {}, options?: RequestOptions): Promise<TeamMember> {
    return this._send("PATCH", "/v1/teams/{teamId}/members/{userId}", { ids: { teamId, userId }, body, options });
  }

  /**
   * Remove team member.
   *
   * Removes a member from a team. Nobody can be removed from the Everyone team.
   *
   * Needs an organization token with `manageTeam`.
   *
   * It sends `DELETE /v1/teams/{teamId}/members/{userId}`.
   *
   * @param teamId The team's ID.
   * @param userId The member's ID.
   */
  removeMember(teamId: string, userId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/teams/{teamId}/members/{userId}", { ids: { teamId, userId }, options });
  }

  /**
   * List team workspace access.
   *
   * Returns the workspaces a team has an access level on, of those the token can view, the oldest workspace first.
   *
   * Needs an organization token with `viewUsers` and `viewWorkspace`.
   *
   * It sends `GET /v1/teams/{teamId}/workspaces`.
   *
   * @param teamId The team's ID.
   */
  listWorkspaceAccess(teamId: string, query: Query<"ListTeamWorkspaceAccess"> = {}, options?: RequestOptions): List<TeamWorkspaceAccessPage> {
    return this._list("/v1/teams/{teamId}/workspaces", { ids: { teamId }, query, options });
  }

  /**
   * Get team workspace access.
   *
   * Returns the access a team has to one workspace. A workspace the team has no access level on, or one the token
   * cannot view, answers 404.
   *
   * Needs an organization token with `viewUsers` and `viewWorkspace`.
   *
   * It sends `GET /v1/teams/{teamId}/workspaces/{workspaceId}`.
   *
   * @param teamId The team's ID.
   * @param workspaceId The workspace's ID.
   */
  getWorkspaceAccess(teamId: string, workspaceId: string, options?: RequestOptions): Promise<TeamWorkspaceAccess> {
    return this._send("GET", "/v1/teams/{teamId}/workspaces/{workspaceId}", { ids: { teamId, workspaceId }, options });
  }

  /**
   * Set team workspace access.
   *
   * Gives a team access to a workspace, or replaces the access it has: the level its members get, the dashboard
   * they open after signing in, and the saved filter and cost basis their new reports open with. A default left
   * out is cleared, except a default dashboard the token may not see. PATCH changes one and keeps the rest. A team
   * whose level is noAccess takes no defaults, and the Everyone team has none. 201 when the team had no access to
   * the workspace before, 200 when it had some.
   *
   * Needs an organization token with `manageWorkspaceAccess` to set the team's access, `viewDashboards` too to
   * change or clear its default dashboard, and `viewCostReports` too to change or clear its report defaults.
   *
   * It sends `PUT /v1/teams/{teamId}/workspaces/{workspaceId}`.
   *
   * @param teamId The team's ID.
   * @param workspaceId The workspace's ID.
   */
  setWorkspaceAccess(teamId: string, workspaceId: string, body: SetTeamWorkspaceAccessRequest, options?: RequestOptions): Promise<TeamWorkspaceAccess> {
    return this._send("PUT", "/v1/teams/{teamId}/workspaces/{workspaceId}", { ids: { teamId, workspaceId }, body, options });
  }

  /**
   * Update team workspace access.
   *
   * Changes the fields the body names of the access a team has to a workspace: the level, the dashboard its
   * members open after signing in, and the saved filter and cost basis their new reports open with. A field left
   * out keeps its value, and a null default clears it. A team without access to the workspace answers 404, and PUT
   * gives it one. A team whose level is noAccess takes no defaults, and the Everyone team has none.
   *
   * Needs an organization token with `manageWorkspaceAccess` to change the team's access, `viewDashboards` too to
   * change its default dashboard, and `viewCostReports` too to change its report defaults.
   *
   * It sends `PATCH /v1/teams/{teamId}/workspaces/{workspaceId}`.
   *
   * @param teamId The team's ID.
   * @param workspaceId The workspace's ID.
   */
  updateWorkspaceAccess(teamId: string, workspaceId: string, body: UpdateTeamWorkspaceAccessRequest = {}, options?: RequestOptions): Promise<TeamWorkspaceAccess> {
    return this._send("PATCH", "/v1/teams/{teamId}/workspaces/{workspaceId}", { ids: { teamId, workspaceId }, body, options });
  }

  /**
   * Remove team workspace access.
   *
   * Removes a team's access level on a workspace.
   *
   * Needs an organization token with `manageWorkspaceAccess`.
   *
   * It sends `DELETE /v1/teams/{teamId}/workspaces/{workspaceId}`.
   *
   * @param teamId The team's ID.
   * @param workspaceId The workspace's ID.
   */
  removeWorkspaceAccess(teamId: string, workspaceId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/teams/{teamId}/workspaces/{workspaceId}", { ids: { teamId, workspaceId }, options });
  }
}

class UsageResource extends Resource {
  /**
   * Get usage.
   *
   * Returns what the organization used this month, by the numbers its limits are held against, so a script can see
   * how much is left before a request is refused. `trackedSpend`, `averageTrackedSpend` and each history month's
   * `trackedSpend` are null unless the token reads costs across the whole organization: an organization token
   * issued `viewCosts` by a current Owner, or one the organization owns. The counts, the currency and
   * `spendPlanCode` stay readable to every token. A null `averageTrackedSpend` beside a non-null `trackedSpend`
   * means the average is not measured yet.
   *
   * Needs an organization token with `viewOrganization`.
   *
   * It sends `GET /v1/usage`.
   */
  get(options?: RequestOptions): Promise<Usage> {
    return this._send("GET", "/v1/usage", { options });
  }
}

class UsersResource extends Resource {
  /**
   * List users.
   *
   * Returns the organization's members and pending invitations, in the order they joined or were invited, earliest
   * first.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/users`.
   */
  list(query: Query<"ListUsers"> = {}, options?: RequestOptions): List<UserPage> {
    return this._list("/v1/users", { query, options });
  }

  /**
   * Invite user.
   *
   * Invites a person to the organization by email as a viewer, editor or integration owner; the invitation stands
   * for seven days. Owner is granted in the product, not by invitation. A person who is already a member, or
   * suspended, is a conflict. The answer is the invited member, saved whether or not the email went out:
   * invitationEmailStatus says sent or failed, and after failed the console can send the invitation again, while
   * repeating this call is a conflict. Without viewUsers it holds the names the request gave, no lastLoginAt and,
   * for a person invited back, the time of this invitation as createdAt. An organization sends at most 100
   * invitations in 24 hours, and one address at most 3; past either the call is refused with 429 and Retry-After.
   *
   * Needs an organization token with `inviteUser`.
   *
   * It sends `POST /v1/users`.
   */
  invite(body: InviteUserRequest, options?: CreateOptions): Promise<User> {
    return this._send("POST", "/v1/users", { body, options });
  }

  /**
   * Get user.
   *
   * Returns a member of the organization, or a pending invitation.
   *
   * Needs an organization token with `viewUsers`.
   *
   * It sends `GET /v1/users/{userId}`.
   *
   * @param userId The member's ID.
   */
  get(userId: string, options?: RequestOptions): Promise<User> {
    return this._send("GET", "/v1/users/{userId}", { ids: { userId }, options });
  }
}

class VirtualTagsResource extends Resource {
  /**
   * List virtual tags.
   *
   * Returns the workspace's virtual tags, by key. A template the workspace was created with is left out until a
   * member turns it on in the console or a virtual tag is created under its key.
   *
   * Needs a token with `viewTags` on the workspace.
   *
   * It sends `GET /v1/virtual-tags`.
   */
  list(query: Query<"ListVirtualTags"> = {}, options?: RequestOptions): List<VirtualTagPage> {
    return this._list("/v1/virtual-tags", { query, options });
  }

  /**
   * Create virtual tag.
   *
   * Creates a virtual tag. Refused with 409 conflict when the workspace has a virtual tag with the key. A
   * workspace holds at most 50 virtual tags.
   *
   * Needs a token with `manageTags` on the workspace.
   *
   * It sends `POST /v1/virtual-tags`.
   */
  create(body: CreateVirtualTagRequest, options?: CreateOptions): Promise<Versioned<VirtualTag>> {
    return this._sendVersioned("POST", "/v1/virtual-tags", { body, options });
  }

  /**
   * Get virtual tag.
   *
   * Returns a specific virtual tag.
   *
   * Needs a token with `viewTags` on the workspace.
   *
   * It sends `GET /v1/virtual-tags/{virtualTagId}`.
   *
   * @param virtualTagId The virtual tag's ID.
   */
  get(virtualTagId: string, options?: RequestOptions): Promise<Versioned<VirtualTag>> {
    return this._sendVersioned("GET", "/v1/virtual-tags/{virtualTagId}", { ids: { virtualTagId }, options });
  }

  /**
   * Update virtual tag.
   *
   * Changes the fields the body names. A field left out keeps its value, and null empties a field that can be
   * empty. providerTagKeys, rules and valueMappings are replaced whole, and an empty list removes them. Refused
   * with 409 conflict when another virtual tag of the workspace has the new key.
   *
   * Needs a token with `manageTags` on the workspace.
   *
   * It sends `PATCH /v1/virtual-tags/{virtualTagId}`.
   *
   * @param virtualTagId The virtual tag's ID.
   */
  update(virtualTagId: string, body: UpdateVirtualTagRequest = {}, options?: VersionOptions): Promise<Versioned<VirtualTag>> {
    return this._sendVersioned("PATCH", "/v1/virtual-tags/{virtualTagId}", { ids: { virtualTagId }, body, options });
  }

  /**
   * Delete virtual tag.
   *
   * Deletes a virtual tag. Refused with 409 in_use, naming them, while allocation rules, cost reports, dashboards,
   * budgets, cost alerts, report schedules, saved filters, calculations or other virtual tags use it.
   *
   * Needs a token with `manageTags` on the workspace.
   *
   * It sends `DELETE /v1/virtual-tags/{virtualTagId}`.
   *
   * @param virtualTagId The virtual tag's ID.
   */
  delete(virtualTagId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/virtual-tags/{virtualTagId}", { ids: { virtualTagId }, options });
  }

  /**
   * Preview virtual tag.
   *
   * Groups the workspace's cost by an unsaved virtual tag over a window, by default the 30 days ending on the
   * workspace's today, and returns the cost per value the tag would assign, largest first, with the cost of the
   * values past the 50 largest in `otherCost`. Cost no tag key or rule matched has a null `value`. The definition
   * is validated as a create would validate it, and nothing is saved. It reads cost by filters the caller writes,
   * so it needs `viewCosts` beside `manageTags`.
   *
   * Needs a token with `viewCosts` and `manageTags` on the workspace.
   *
   * It sends `POST /v1/virtual-tags/preview`.
   */
  preview(body: PreviewVirtualTagRequest, options?: RequestOptions): Promise<VirtualTagPreview> {
    return this._send("POST", "/v1/virtual-tags/preview", { body, options });
  }
}

class WorkspaceConnectionsResource extends Resource {
  /**
   * List workspace connections.
   *
   * Returns the connections enabled in a workspace and the accounts it reads of each, the oldest connection first.
   *
   * Needs a token with `viewWorkspace` on the workspace.
   *
   * It sends `GET /v1/workspace-connections`.
   */
  list(query: Query<"ListWorkspaceConnections"> = {}, options?: RequestOptions): List<WorkspaceConnectionPage> {
    return this._list("/v1/workspace-connections", { query, options });
  }

  /**
   * Create workspace connection.
   *
   * Enables a connection in a workspace, for all its accounts or for the accounts listed. One connection can be
   * enabled in several workspaces, each for its own accounts. Which accounts a workspace reads is the
   * organization's to decide, so a workspace token cannot enable one. One the workspace already has is refused
   * with 409.
   *
   * Needs an organization token with `addWorkspaceConnection` for every request, `manageConnections` for every
   * request, and `removeWorkspaceConnection` to add the connection switched off.
   *
   * It sends `POST /v1/workspace-connections`.
   */
  create(body: CreateWorkspaceConnectionRequest, options?: CreateOptions): Promise<WorkspaceConnection> {
    return this._send("POST", "/v1/workspace-connections", { body, options });
  }

  /**
   * Get workspace connection.
   *
   * Returns one connection enabled in a workspace and the accounts it reads.
   *
   * Needs a token with `viewWorkspace` on the workspace.
   *
   * It sends `GET /v1/workspace-connections/{workspaceConnectionId}`.
   *
   * @param workspaceConnectionId The workspace connection's ID.
   */
  get(workspaceConnectionId: string, options?: RequestOptions): Promise<WorkspaceConnection> {
    return this._send("GET", "/v1/workspace-connections/{workspaceConnectionId}", { ids: { workspaceConnectionId }, options });
  }

  /**
   * Update workspace connection.
   *
   * Changes the fields the body names. A field left out keeps its value, and a null accountIds reads the whole
   * connection. Which accounts and connections a workspace reads is the organization's to decide, so a workspace
   * token cannot choose a link's accounts or turn a switched-off link back on.
   *
   * Needs a token with `addWorkspaceConnection` on the workspace unless the request only turns the link off, and
   * `removeWorkspaceConnection` to turn it off. It also needs an organization token with `manageConnections` to
   * send `accountIds` or turn a switched-off link back on.
   *
   * It sends `PATCH /v1/workspace-connections/{workspaceConnectionId}`.
   *
   * @param workspaceConnectionId The workspace connection's ID.
   */
  update(workspaceConnectionId: string, body: UpdateWorkspaceConnectionRequest = {}, options?: RequestOptions): Promise<WorkspaceConnection> {
    return this._send("PATCH", "/v1/workspace-connections/{workspaceConnectionId}", { ids: { workspaceConnectionId }, body, options });
  }

  /**
   * Delete workspace connection.
   *
   * Stops a workspace reading a connection. The connection and its cost stay; other workspaces that enable it are
   * unaffected.
   *
   * Needs a token with `removeWorkspaceConnection` on the workspace.
   *
   * It sends `DELETE /v1/workspace-connections/{workspaceConnectionId}`.
   *
   * @param workspaceConnectionId The workspace connection's ID.
   */
  delete(workspaceConnectionId: string, options?: RequestOptions): Promise<void> {
    return this._send("DELETE", "/v1/workspace-connections/{workspaceConnectionId}", { ids: { workspaceConnectionId }, options });
  }
}

class WorkspacesResource extends Resource {
  /**
   * List workspaces.
   *
   * Returns all workspaces for the authenticated organization, by name.
   *
   * Needs a token with `viewWorkspace`; a workspace token lists its own workspace only.
   *
   * It sends `GET /v1/workspaces`.
   */
  list(query: Query<"ListWorkspaces"> = {}, options?: RequestOptions): List<WorkspacePage> {
    return this._list("/v1/workspaces", { query, options });
  }

  /**
   * Create workspace.
   *
   * Creates a new workspace for organizing cost data.
   *
   * Needs an organization token with `createWorkspace`.
   *
   * It sends `POST /v1/workspaces`.
   */
  create(body: CreateWorkspaceRequest, options?: CreateOptions): Promise<Versioned<Workspace>> {
    return this._sendVersioned("POST", "/v1/workspaces", { body, options });
  }

  /**
   * Get workspace.
   *
   * Returns details of a specific workspace.
   *
   * Needs a token with `viewWorkspace` on the workspace.
   *
   * It sends `GET /v1/workspaces/{workspaceId}`.
   *
   * @param workspaceId The workspace's ID.
   */
  get(workspaceId: string, options?: RequestOptions): Promise<Versioned<Workspace>> {
    return this._sendVersioned("GET", "/v1/workspaces/{workspaceId}", { ids: { workspaceId }, options });
  }

  /**
   * Update workspace.
   *
   * Changes the settings the body names. A field left out keeps its value, down to one part of reportDefaults, and
   * null is refused but for defaultDashboardId and reportDefaults.savedFilterId, which it empties. An empty
   * channel list removes its channels. The currency changes in place, whether conversion is on or off.
   *
   * Needs an organization token with `updateWorkspace` to change the workspace, `updateDashboard` too to change
   * its default dashboard, and `updateSavedFilter` too to change the saved filter its new reports open with.
   *
   * It sends `PATCH /v1/workspaces/{workspaceId}`.
   *
   * @param workspaceId The workspace's ID.
   */
  update(workspaceId: string, body: UpdateWorkspaceRequest = {}, options?: VersionOptions): Promise<Versioned<Workspace>> {
    return this._sendVersioned("PATCH", "/v1/workspaces/{workspaceId}", { ids: { workspaceId }, body, options });
  }

  /**
   * Delete workspace.
   *
   * Deletes a workspace; its reports, dashboards, budgets and everything else in it go with it and cannot be
   * restored. The connections it used belong to the organization and keep their cost data.
   *
   * Needs an organization token with `deleteWorkspace`.
   *
   * It sends `DELETE /v1/workspaces/{workspaceId}`.
   *
   * @param workspaceId The workspace's ID.
   */
  delete(workspaceId: string, options?: VersionOptions): Promise<void> {
    return this._send("DELETE", "/v1/workspaces/{workspaceId}", { ids: { workspaceId }, options });
  }

  /**
   * Get the workspace's tag policy.
   *
   * The tag keys every cost row must carry, per provider and account, with the values a key takes where the policy
   * lists them, in the order written, and the cost report that lists non-compliant cost by account. A workspace
   * that never saved a policy answers no rules.
   *
   * Needs a token with `viewTags` on the workspace.
   *
   * It sends `GET /v1/workspaces/{workspaceId}/tag-policy`.
   *
   * @param workspaceId The workspace's ID.
   */
  getTagPolicy(workspaceId: string, options?: RequestOptions): Promise<TagPolicy> {
    return this._send("GET", "/v1/workspaces/{workspaceId}/tag-policy", { ids: { workspaceId }, options });
  }

  /**
   * Set tag policy.
   *
   * Replaces the policy whole with the rules sent, in order, and returns it as stored. An empty rule list clears
   * it, and every cost row then reads as compliant. Saving the first rules also creates the cost report that lists
   * non-compliant cost by account, named by costReportId. A required key sent without allowedTagValues takes any
   * value, so a client that does not know the field clears them. Costnative measures the policy and changes
   * nothing in the cloud.
   *
   * Needs a token with `manageTags` on the workspace.
   *
   * It sends `PUT /v1/workspaces/{workspaceId}/tag-policy`.
   *
   * @param workspaceId The workspace's ID.
   */
  setTagPolicy(workspaceId: string, body: SetTagPolicyRequest, options?: RequestOptions): Promise<TagPolicy> {
    return this._send("PUT", "/v1/workspaces/{workspaceId}/tag-policy", { ids: { workspaceId }, body, options });
  }

  /**
   * Get the workspace's exchange rate policy.
   *
   * The conversion method, the named rate source, and the period the policy applies to. Read-only: the policy is
   * an accounting decision recorded with the account, not a setting.
   *
   * Needs a token with `viewCosts` on the workspace.
   *
   * It sends `GET /v1/workspaces/{workspaceId}/exchange-rate-policy`.
   *
   * @param workspaceId The workspace's ID.
   */
  getExchangeRatePolicy(workspaceId: string, options?: RequestOptions): Promise<ExchangeRatePolicyStatus> {
    return this._send("GET", "/v1/workspaces/{workspaceId}/exchange-rate-policy", { ids: { workspaceId }, options });
  }
}

/**
 * A client for the Public API: `client.folders.get(id)`, and by path `client.GET("/v1/folders/{folderId}", ...)`.
 * Calls retry as the README describes, give each create an Idempotency-Key, and throw `CostnativeError` for
 * any error.
 */
export class Costnative extends PathClient {
  readonly aiUsage = new AiUsageResource(this);
  readonly allocation = new AllocationResource(this);
  readonly allocationRules = new AllocationRulesResource(this);
  readonly anomalies = new AnomaliesResource(this);
  readonly auditLogs = new AuditLogsResource(this);
  readonly bigquery = new BigqueryResource(this);
  readonly billedResources = new BilledResourcesResource(this);
  readonly budgets = new BudgetsResource(this);
  readonly businessMetrics = new BusinessMetricsResource(this);
  readonly calculations = new CalculationsResource(this);
  readonly changeEvents = new ChangeEventsResource(this);
  readonly commitments = new CommitmentsResource(this);
  readonly connections = new ConnectionsResource(this);
  readonly costAdjustments = new CostAdjustmentsResource(this);
  readonly costAlerts = new CostAlertsResource(this);
  readonly costEstimates = new CostEstimatesResource(this);
  readonly costFilters = new CostFiltersResource(this);
  readonly costReports = new CostReportsResource(this);
  readonly costs = new CostsResource(this);
  readonly currencies = new CurrenciesResource(this);
  readonly dashboards = new DashboardsResource(this);
  readonly dataProcessingAgreement = new DataProcessingAgreementResource(this);
  readonly events = new EventsResource(this);
  readonly exchangeRates = new ExchangeRatesResource(this);
  readonly folders = new FoldersResource(this);
  readonly kubernetes = new KubernetesResource(this);
  readonly lookupTables = new LookupTablesResource(this);
  readonly me = new MeResource(this);
  readonly notes = new NotesResource(this);
  readonly notificationChannels = new NotificationChannelsResource(this);
  readonly plan = new PlanResource(this);
  readonly providers = new ProvidersResource(this);
  readonly reportSchedules = new ReportSchedulesResource(this);
  readonly savedFilters = new SavedFiltersResource(this);
  readonly savingsDeclineRules = new SavingsDeclineRulesResource(this);
  readonly savingsFindings = new SavingsFindingsResource(this);
  readonly savingsViews = new SavingsViewsResource(this);
  readonly segments = new SegmentsResource(this);
  readonly tagKeys = new TagKeysResource(this);
  readonly teams = new TeamsResource(this);
  readonly usage = new UsageResource(this);
  readonly users = new UsersResource(this);
  readonly virtualTags = new VirtualTagsResource(this);
  readonly workspaceConnections = new WorkspaceConnectionsResource(this);
  readonly workspaces = new WorkspacesResource(this);
}
