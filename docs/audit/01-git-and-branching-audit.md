# Audit branch isolation and git hygiene

Read the [rule](../rules/01-git-and-branching.md) and test against the changed use case.

- Inspect the actual base-to-head diff and status. Check that the contribution contains no unrelated changes and that staged files exclude runtime data.
- `npm run audit:git` checks the repository evidence covered by the automated module.
- Record the workflow revision, observed result, and any blocking finding with its location and expected behavior.
