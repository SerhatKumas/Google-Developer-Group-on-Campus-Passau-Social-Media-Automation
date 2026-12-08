# Contributing

1. Sync `main` and create a scoped branch such as `feat/announcement-dry-run`.
2. Copy the [eight-file template](docs/use-cases/_template/description.md) into the matching use-case category. Open a specification PR and obtain a recorded approval before writing workflow code.
3. Work with synthetic fixtures and record how to reproduce each acceptance check. If a workflow export is added, include the approved use-case path, review link, and n8n version in the [registry](workflows/manifest.json).
4. Use Conventional Commits, for example `docs(publishing): specify event announcement dry run`.
5. Run `npm run audit && npm run lint && npm run build` and `npm test`. Complete the [PR template](.github/pull_request_template.md) and request a code-owner review.

After cloning, install the local guard with `git config core.hooksPath .githooks`. A GitHub administrator configures branch protection and required owners on the remote. Operators follow the [release runbook](docs/runbooks/release.md) separately from the merge.
