# Audit playbooks

Run `npm run audit` for all automated checks or a module listed below. Review the playbooks for behavior that requires human inspection or an n8n staging run.

- [Branch isolation and Git hygiene](01-git-and-branching-audit.md) · `npm run audit:git`
- [Commits and pull requests](02-commit-and-push-audit.md) · `npm run audit:gov`
- [n8n workflow exports](03-n8n-workflows-audit.md) · `npm run audit:workflows`
- [Editorial approval and publishing authority](04-editorial-approval-audit.md) · human or staging review
- [Durable state, retries, and destinations](05-publication-reliability-audit.md) · human or staging review
- [Credentials, privacy, and trust boundaries](06-credentials-and-data-audit.md) · `npm run audit:gov`
- [Specification-first workflow](07-use-cases-and-specifications-audit.md) · `npm run audit:use-cases`
- [Localization, branding, and accessible media](08-localization-brand-and-accessibility-audit.md) · human or staging review
- [Scheduling, release, and recovery](09-scheduling-and-operations-audit.md) · human or staging review
- [AI-assisted drafting](10-ai-drafting-audit.md) · human or staging review

The static workflow audit checks export structure, registry links, activation and sensitive fields. It cannot infer provider permissions, content approval, or runtime behavior from arbitrary workflow graphs. See the [release runbook](../runbooks/release.md) for runtime evidence.
