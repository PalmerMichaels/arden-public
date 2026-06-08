# Arden Public Clean-Room SOX Demo

An original TypeScript/Vite demo for the Arden assignment in the YC 2026 public clean-room reimplementation initiative. It demonstrates a fictional workspace for AI-assisted SOX control testing operations.

## What It Shows

- Control library with synthetic SOX-style control objectives, owners, risks, systems, and evidence requirements.
- Evidence request queue with mock assignees, due dates, artifact metadata, task flows, and agent summaries.
- Sample artifact review screen for synthetic CSV/JSON/spreadsheet/archive evidence.
- Exception and risk summaries with mock owners, remediation targets, and status tracking.
- Audit trail preview and export/reporting package preview.
- Mock integration status for identity, ticketing, ERP, cloud logs, and vendor portal-style systems.

## Clean-Room Scope

This is an original public demo. It does not copy proprietary source code, private data, trademarks, logos, branding, marketing copy, visual design, or assets from Arden or any other company. The implementation is based only on the assignment brief and general public concepts around SOX control testing workflows.

All people, controls, artifacts, systems, integrations, audit entries, exceptions, and metrics are synthetic mock data.

This project is not affiliated with, endorsed by, or sponsored by Arden.

## Domain Disclaimers

This demo does not provide audit, accounting, compliance, legal, or professional advice. It does not make SOX control conclusions, audit opinions, legal determinations, or reliance-ready assessments. Do not use the generated sample content as audit evidence or as a substitute for qualified professional judgment.

## Run Locally

```bash
npm install
npm run dev
```

## Validate And Build

```bash
npm run validate
npm run build
```

Or run both with:

```bash
npm run check
```

## Project Structure

- `PLAN.md`: implementation plan and clean-room notes.
- `src/seedData.ts`: synthetic SOX workflow seed data.
- `src/main.tsx`: React UI and interactions.
- `scripts/validate-data.ts`: dataset coverage validation.
- `src/styles.css`: responsive original styling.
