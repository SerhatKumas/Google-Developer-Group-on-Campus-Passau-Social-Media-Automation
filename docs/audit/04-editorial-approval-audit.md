# Audit editorial approval and publishing authority

Read the [rule](../rules/04-editorial-approval.md) and test against the changed use case.

- Trace manual, scheduled, retry, and error paths to the publishing step. Verify that rejection, cancellation, revision changes, and unknown approvers prevent a new publication.
- Collect evidence in the PR or staging record for the affected workflow.
- Record the workflow revision, observed result, and any blocking finding with its location and expected behavior.
