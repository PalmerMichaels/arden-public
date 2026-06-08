import { auditTrail, controls, evidenceRequests, exceptions, integrations, reportExports } from "../src/seedData";
import type { EvidenceStatus } from "../src/types";

const failures: string[] = [];
const controlIds = new Set(controls.map((control) => control.id));

if (controls.length < 4) failures.push("Expected at least four controls");
if (evidenceRequests.length < 4) failures.push("Expected at least four evidence requests");
if (exceptions.length < 3) failures.push("Expected at least three exception summaries");
if (auditTrail.length < 5) failures.push("Expected at least five audit trail entries");
if (integrations.length < 3) failures.push("Expected at least three mock integrations");
if (reportExports.includedSections.length < 5) failures.push("Expected export package to include multiple sections");

for (const request of evidenceRequests) {
  if (!controlIds.has(request.controlId)) failures.push(`Evidence request ${request.id} references missing control ${request.controlId}`);
  if (!request.artifact.observations.length) failures.push(`Evidence request ${request.id} has no artifact observations`);
  if (!request.tasks.length) failures.push(`Evidence request ${request.id} has no task flow`);
}

for (const exception of exceptions) {
  if (!controlIds.has(exception.controlId)) failures.push(`Exception ${exception.id} references missing control ${exception.controlId}`);
}

const statuses = new Set(evidenceRequests.map((request) => request.status));
const requiredStatuses: EvidenceStatus[] = ["Requested", "In Review", "Needs Clarification", "Accepted"];

for (const requiredStatus of requiredStatuses) {
  if (!statuses.has(requiredStatus)) failures.push(`Missing evidence status coverage: ${requiredStatus}`);
}

const requiredDisclaimerWords = ["Synthetic", "Not suitable for audit reliance"];
for (const word of requiredDisclaimerWords) {
  if (!reportExports.watermark.includes(word)) failures.push(`Report watermark missing disclaimer phrase: ${word}`);
}

if (failures.length) {
  console.error("Seed data validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Seed data validation passed: ${controls.length} controls, ${evidenceRequests.length} evidence requests, ${exceptions.length} exceptions.`);
