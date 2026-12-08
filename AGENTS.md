# GDG on Campus Passau Social Media Automation Agent Rules

Read [the engineering directive](docs/agents/AGENTS.md), [rules](docs/rules/README.md), and [audit index](docs/audit/README.md) before making changes.

1. Create or switch to a scoped `feat/`, `fix/`, or `chore/` branch before editing. Direct commits and pushes to `main` are prohibited.
2. Locate or write the [eight-file use case](docs/use-cases/README.md). Get spec approval before implementing a workflow. Record its review in the workflow registry.
3. Review the n8n documentation for the target instance version and node versions. Keep committed exports inactive with credentials and pinned data removed. Bind credentials in the target environment.
4. Use synthetic fixtures and mock destinations for local and CI checks. Use authorized staging accounts for integration tests.
5. Only a human approval for the exact revision, media, destination, and schedule may authorize publishing. Edits invalidate prior approval. AI drafts require human review.
6. Use durable, atomic per-destination deduplication. Reconcile unknown delivery outcomes before retrying. Keep an operator-controlled publishing pause.
7. Run `npm run audit && npm run lint && npm run build` and `npm test` before requesting review. Use the [release checklist](docs/runbooks/release.md) for activation.
