# Google Developer Group On Campus Social Media Post Automation

A specification-first repository for GDG on Campus Passau to prepare, review, schedule, and publish chapter announcements. n8n is the proposed workflow engine. The first use case is a dry run for one event announcement using synthetic data and a mock publisher.

## Start here

- [Agent instructions](AGENTS.md) and [contributing guide](CONTRIBUTING.md)
- [Engineering rules](docs/rules/README.md) and [audit playbooks](docs/audit/README.md)
- [Use-case process and eight-file template](docs/use-cases/README.md)
- [Event announcement dry-run proposal](docs/use-cases/scheduling-and-publishing/01-event-announcement-dry-run/description.md)
- [Workflow registry and export process](workflows/README.md)
- [Release and incident runbooks](docs/runbooks/README.md)
- [Website AI-driven development reference](docs/reference/README.md)

## Local checks

Use Node.js 24 and npm. The repository checks have zero package dependencies.

```bash
npm ci
npm run audit && npm run lint && npm run build
npm test
```

The build writes a reproducible workflow inventory with SHA-256 checksums to `dist/workflow-manifest.json`. CI runs the same checks and tests. To install the repository’s local pre-push guard after cloning, run `git config core.hooksPath .githooks`.

## Project status

The use case is proposed for review. The workflow registry starts empty. Hosting, account ownership, platforms, the approval surface, and a durable state store are open decisions. The first approved implementation uses synthetic input, recorded human approval, and a mock destination. GitHub CI validates files offline. Operators separately approve workflow import, credential binding, and production publication.
