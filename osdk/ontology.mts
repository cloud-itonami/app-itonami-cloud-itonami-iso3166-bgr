import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-bgr under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "Public Procurement Tender",
  pluralDisplayName: "Public Procurement Tenders",
  description: "A public-sector tender published on CAIS EOP under the Public Procurement Act (ZOP), representing a government contract opportunity in Bulgaria.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    cpvCode: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    deadlineDate: ts(),
    procedureType: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Market-Entry Operator",
  pluralDisplayName: "Market-Entry Operators",
  description: "An incorporated operator (cooperative, ISCO, or ISIC-based blueprint fork) seeking to enter the Bulgarian public-procurement market.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    legalName: str(),
    iso3166Code: str(),
    registrationNumber: str(),
    incorporationDate: ts(),
    isCompliant: bool(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRule = defineObject({
  apiName: "ComplianceRule",
  displayName: "Compliance Rule",
  pluralDisplayName: "Compliance Rules",
  description: "A regulatory rule derived from Bulgarian statutes (ZOP, ZAK, DDV) that governs eligibility or conduct in public procurement.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    statuteReference: str(),
    severity: str(),
    isMandatory: bool(),
    effectiveDate: ts(),
    tenderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrationRecord = defineObject({
  apiName: "RegistrationRecord",
  displayName: "Registration Record",
  pluralDisplayName: "Registration Records",
  description: "A record of a business, tax, or procurement registration filed with a Bulgarian authority (Registry Agency, NRA, or CAIS EOP).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    registrationType: str(),
    authorityName: str(),
    submissionDate: ts(),
    approvalDate: ts(),
    status: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAudit = defineObject({
  apiName: "ComplianceAudit",
  displayName: "Compliance Audit",
  pluralDisplayName: "Compliance Audits",
  description: "An audit event produced by the Market-Entry Compliance Governor assessing an operator's adherence to applicable rules.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    auditDate: ts(),
    overallScore: dbl(),
    findingsCount: int(),
    isPassing: bool(),
    governorVersion: str(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the Bulgarian public-procurement lifecycle (publication, bid submission, evaluation, award, contract execution).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    startDate: ts(),
    endDate: ts(),
    isCurrent: bool(),
    sequenceOrder: int(),
    tenderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorParticipatesInTender = defineLink({
  apiName: "operatorParticipatesInTender",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "tenderParticipations",
      displayName: "tenderParticipations",
      pluralDisplayName: "tenderParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementTender,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkTenderSubjectToRule = defineLink({
  apiName: "tenderSubjectToRule",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRule,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrationRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkOperatorAuditedBy = defineLink({
  apiName: "operatorAuditedBy",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAudit,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkTenderContainsPhase = defineLink({
  apiName: "tenderContainsPhase",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "tender",
      displayName: "tender",
      pluralDisplayName: "tender",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Create or update a market-entry operator entity with its legal and registration details.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    legalName: reqStr(),
    iso3166Code: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTenderParticipation = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "submit-tender-participation",
  displayName: "Submit Tender Participation",
  description: "Link an operator to a procurement tender and record bid-submission intent.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    cpvCode: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAudit,
  apiName: "run-compliance-audit",
  displayName: "Run Compliance Audit",
  description: "Trigger the Market-Entry Compliance Governor to evaluate an operator against applicable rules.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    auditDate: reqTs(),
    overallScore: reqDbl(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileRegistrationRecord = defineCreateObjectAction({
  objectType: objRegistrationRecord,
  apiName: "file-registration-record",
  displayName: "File Registration Record",
  description: "Create a new registration record for a business, tax, or procurement qualification filing.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    registrationType: reqStr(),
    authorityName: reqStr(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateProcurementPhase = defineCreateObjectAction({
  objectType: objProcurementPhase,
  apiName: "update-procurement-phase",
  displayName: "Update Procurement Phase",
  description: "Advance or close a procurement phase within a tender lifecycle.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
