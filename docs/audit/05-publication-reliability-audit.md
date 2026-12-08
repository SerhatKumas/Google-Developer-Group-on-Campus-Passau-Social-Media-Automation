# Audit durable state, retries, and destinations

Read the [rule](../rules/05-publication-reliability.md) and test against the changed use case.

- Test repeated events, two simultaneous workers, partial channel failures, and a response lost after delivery. Check that retries do not resend successful or ambiguous deliveries.
- Collect evidence in the PR or staging record for the affected workflow.
- Record the workflow revision, observed result, and any blocking finding with its location and expected behavior.
