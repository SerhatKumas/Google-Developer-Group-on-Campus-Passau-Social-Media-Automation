# Audit commits and pull requests

Read the [rule](../rules/02-commit-and-push.md) and test against the changed use case.

- Check declared scope, test evidence, and code-owner sign-off. A workflow-changing PR provides its schema, node and instance versions, external effects, staged results, and rollback steps.
- `npm run audit:gov` checks the repository evidence covered by the automated module.
- Record the workflow revision, observed result, and any blocking finding with its location and expected behavior.
