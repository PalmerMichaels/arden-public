import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { auditTrail, controls, evidenceRequests, exceptions, integrations, reportExports } from "./seedData";
import type { Control, EvidenceRequest } from "./types";
import "./styles.css";

type Tab = "dashboard" | "controls" | "evidence" | "review" | "exceptions" | "audit" | "exports";

const tabs: Array<{ id: Tab; label: string }> = [
  { id: "dashboard", label: "Command Center" },
  { id: "controls", label: "Control Library" },
  { id: "evidence", label: "Evidence Queue" },
  { id: "review", label: "Artifact Review" },
  { id: "exceptions", label: "Risk Summary" },
  { id: "audit", label: "Audit Trail" },
  { id: "exports", label: "Exports" },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [selectedControlId, setSelectedControlId] = useState(controls[0].id);
  const [selectedEvidenceId, setSelectedEvidenceId] = useState(evidenceRequests[0].id);

  const selectedControl = controls.find((control) => control.id === selectedControlId) ?? controls[0];
  const selectedEvidence = evidenceRequests.find((request) => request.id === selectedEvidenceId) ?? evidenceRequests[0];
  const coverage = useMemo(() => summarizeCoverage(), []);

  return (
    <main>
      <header className="hero">
        <div>
          <p className="eyebrow">Original clean-room public demo</p>
          <h1>SOX Control Testing Agent Workspace</h1>
          <p className="heroCopy">
            A synthetic operations console showing how AI agents can organize control testing, evidence requests,
            artifact review, exception summaries, audit trails, and reporting packages.
          </p>
        </div>
        <aside className="disclaimerCard">
          <strong>No audit or legal advice.</strong>
          <span>This demo uses mock data only, is not affiliated with Arden, and does not make credentialing, audit, compliance, legal, or accounting determinations.</span>
        </aside>
      </header>

      <nav className="tabs" aria-label="Workspace sections">
        {tabs.map((tab) => (
          <button key={tab.id} className={activeTab === tab.id ? "active" : ""} onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </nav>

      {activeTab === "dashboard" && <Dashboard coverage={coverage} />}
      {activeTab === "controls" && <ControlLibrary selected={selectedControl} onSelect={setSelectedControlId} />}
      {activeTab === "evidence" && <EvidenceQueue selected={selectedEvidence} onSelect={setSelectedEvidenceId} />}
      {activeTab === "review" && <ArtifactReview request={selectedEvidence} />}
      {activeTab === "exceptions" && <RiskSummary />}
      {activeTab === "audit" && <AuditTrail />}
      {activeTab === "exports" && <Exports />}
    </main>
  );
}

function summarizeCoverage() {
  const openRequests = evidenceRequests.filter((request) => request.status !== "Accepted").length;
  const highRiskControls = controls.filter((control) => control.riskRating === "High").length;
  const unresolvedExceptions = exceptions.filter((exception) => exception.status !== "Remediated").length;
  const acceptedArtifacts = evidenceRequests.filter((request) => request.status === "Accepted").length;

  return { openRequests, highRiskControls, unresolvedExceptions, acceptedArtifacts };
}

function Dashboard({ coverage }: { coverage: ReturnType<typeof summarizeCoverage> }) {
  return (
    <section className="grid dashboardGrid">
      <Metric label="Open evidence requests" value={coverage.openRequests} detail="Queued across ERP, IAM, ticketing, and cloud logs" />
      <Metric label="High-risk controls" value={coverage.highRiskControls} detail="Prioritized for agent review and manager signoff" />
      <Metric label="Unresolved exceptions" value={coverage.unresolvedExceptions} detail="Synthetic findings awaiting remediation owner updates" />
      <Metric label="Accepted artifacts" value={coverage.acceptedArtifacts} detail="Ready for export package inclusion" />
      <section className="panel wide">
        <h2>Agent Run Simulation</h2>
        <div className="runway">
          {[
            "Map control objective to evidence fields",
            "Request missing approver metadata",
            "Review sample population for anomalies",
            "Draft exception language with risk context",
            "Package report with immutable activity log",
          ].map((step, index) => (
            <div className="runStep" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>Mock Integrations</h2>
        {integrations.map((integration) => (
          <div className="integration" key={integration.name}>
            <b>{integration.name}</b>
            <span>{integration.status} · {integration.lastSync}</span>
          </div>
        ))}
      </section>
    </section>
  );
}

function Metric({ label, value, detail }: { label: string; value: number; detail: string }) {
  return (
    <section className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </section>
  );
}

function ControlLibrary({ selected, onSelect }: { selected: Control; onSelect: (id: string) => void }) {
  return (
    <section className="workspace">
      <div className="listPanel">
        {controls.map((control) => (
          <button key={control.id} className={selected.id === control.id ? "row activeRow" : "row"} onClick={() => onSelect(control.id)}>
            <span>{control.id}</span>
            <strong>{control.name}</strong>
            <small>{control.process} · {control.frequency}</small>
          </button>
        ))}
      </div>
      <article className="detailPanel">
        <p className="eyebrow">{selected.process}</p>
        <h2>{selected.name}</h2>
        <p>{selected.objective}</p>
        <dl className="facts">
          <div><dt>Owner</dt><dd>{selected.owner}</dd></div>
          <div><dt>Risk</dt><dd>{selected.riskRating}</dd></div>
          <div><dt>System</dt><dd>{selected.system}</dd></div>
          <div><dt>Test approach</dt><dd>{selected.testApproach}</dd></div>
        </dl>
        <h3>Required Evidence</h3>
        <ul className="chips">
          {selected.requiredEvidence.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </article>
    </section>
  );
}

function EvidenceQueue({ selected, onSelect }: { selected: EvidenceRequest; onSelect: (id: string) => void }) {
  return (
    <section className="workspace">
      <div className="listPanel">
        {evidenceRequests.map((request) => (
          <button key={request.id} className={selected.id === request.id ? "row activeRow" : "row"} onClick={() => onSelect(request.id)}>
            <span>{request.status}</span>
            <strong>{request.title}</strong>
            <small>Due {request.dueDate} · {request.assignee}</small>
          </button>
        ))}
      </div>
      <article className="detailPanel">
        <p className="eyebrow">{selected.id}</p>
        <h2>{selected.title}</h2>
        <p>{selected.agentSummary}</p>
        <dl className="facts">
          <div><dt>Control</dt><dd>{selected.controlId}</dd></div>
          <div><dt>Source</dt><dd>{selected.sourceSystem}</dd></div>
          <div><dt>Sample size</dt><dd>{selected.sampleSize}</dd></div>
          <div><dt>Priority</dt><dd>{selected.priority}</dd></div>
        </dl>
        <h3>Task Flow</h3>
        <ol className="timeline">
          {selected.tasks.map((task) => <li key={task}>{task}</li>)}
        </ol>
      </article>
    </section>
  );
}

function ArtifactReview({ request }: { request: EvidenceRequest }) {
  return (
    <section className="panel">
      <p className="eyebrow">Sample artifact review</p>
      <h2>{request.artifact.name}</h2>
      <div className="artifactGrid">
        <div>
          <h3>Agent Observations</h3>
          <ul>
            {request.artifact.observations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div>
          <h3>Reviewer Checklist</h3>
          <label><input type="checkbox" defaultChecked /> Population source reconciled to request</label>
          <label><input type="checkbox" defaultChecked={request.status === "Accepted"} /> Approver and timestamp evidence present</label>
          <label><input type="checkbox" /> Manager signoff ready for export</label>
        </div>
        <aside className="artifactPreview">
          <span>{request.artifact.type}</span>
          <strong>{request.artifact.recordsReviewed} records reviewed</strong>
          <p>{request.artifact.syntheticSnippet}</p>
        </aside>
      </div>
    </section>
  );
}

function RiskSummary() {
  return (
    <section className="grid">
      {exceptions.map((exception) => (
        <article className="panel exception" key={exception.id}>
          <span className={`badge ${exception.severity.toLowerCase()}`}>{exception.severity}</span>
          <h2>{exception.title}</h2>
          <p>{exception.summary}</p>
          <dl className="facts">
            <div><dt>Control</dt><dd>{exception.controlId}</dd></div>
            <div><dt>Status</dt><dd>{exception.status}</dd></div>
            <div><dt>Owner</dt><dd>{exception.owner}</dd></div>
            <div><dt>Target</dt><dd>{exception.targetDate}</dd></div>
          </dl>
        </article>
      ))}
    </section>
  );
}

function AuditTrail() {
  return (
    <section className="panel">
      <h2>Immutable-Style Audit Trail Preview</h2>
      <ol className="timeline">
        {auditTrail.map((entry) => (
          <li key={`${entry.time}-${entry.actor}`}>
            <strong>{entry.actor}</strong> {entry.action} <span>{entry.time}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Exports() {
  return (
    <section className="workspace">
      <article className="detailPanel">
        <p className="eyebrow">Report package preview</p>
        <h2>Q2 SOX Testing Binder</h2>
        <p>This section demonstrates a mock export workflow. No real audit evidence is collected or transmitted.</p>
        <ul className="chips">
          {reportExports.includedSections.map((section) => <li key={section}>{section}</li>)}
        </ul>
      </article>
      <aside className="listPanel reportCard">
        <strong>{reportExports.packageId}</strong>
        <span>{reportExports.format}</span>
        <p>{reportExports.watermark}</p>
        <button>Generate mock export</button>
      </aside>
    </section>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
