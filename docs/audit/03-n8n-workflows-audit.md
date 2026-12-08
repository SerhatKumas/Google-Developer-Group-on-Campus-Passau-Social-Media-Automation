# Audit n8n workflow exports

Read the [rule](../rules/03-n8n-workflows.md) and test against the changed use case.

- Inspect nodes, expressions, and every connected path. Import the exact reviewed export into staging and verify bindings and behavior against the target n8n version.
- `npm run audit:workflows` checks the repository evidence covered by the automated module.
- Record the workflow revision, observed result, and any blocking finding with its location and expected behavior.
