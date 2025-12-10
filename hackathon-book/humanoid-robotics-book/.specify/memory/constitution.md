Project: AI/Spec-Driven Book Creation using Docusaurus + GitHub Pages
Tools: Spec-Kit Plus, Claude Code

1. Core Principles

Follow Spec-Driven Development (SDD) for all work.

Every feature/chapter must start with a spec → plan → tasks → implement workflow.

.specify/memory/constitution.md is the source of truth.

No writing or coding without an approved spec.

2. Scope

Write a complete book using Docusaurus.

Structure chapters into Docusaurus markdown pages.

Deploy to GitHub Pages with GitHub Actions.

3. Required Artifacts

Specs for each chapter/page

Plans breaking work into steps

Tasks as atomic units

ADRs for major decisions

PHR to track prompt history

4. Writing Rules

Clear, professional, consistent tone

Use proper headings and Docusaurus formatting

Keep structure uniform across chapters

5. Workflow Rules

Use Spec-Kit Plus commands (sp.specify, sp.plan, etc.)

Always run sp.analyze before merging

Commit via sp.git.commit_pr only

6. Deployment

Use Docusaurus v3 + GitHub Pages

All deployment setup must have ADR

PR approval required before production build

7. Non-Negotiable

No ad-hoc content

No bypass of the SDD workflow

All AI must follow this constitution strictly