# Audit scheduling, release, and recovery

Read the [rule](../rules/09-scheduling-and-operations.md) and test against the changed use case.

- Exercise duplicate triggers, both Berlin DST transitions, paused workflows, and late runs. Reconcile durable delivery state and provider records before replaying work.
- Collect evidence in the PR or staging record for the affected workflow.
- Record the workflow revision, observed result, and any blocking finding with its location and expected behavior.
