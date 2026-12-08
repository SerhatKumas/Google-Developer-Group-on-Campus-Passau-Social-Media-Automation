# Release and workflow activation

- [ ] Record the approved specification, Git commit, workflow digest, n8n version, release owner, and staging results.
- [ ] Review the provider’s current account eligibility, permitted API actions, rate limits, content requirements, and production permissions.
- [ ] Confirm credentials, webhooks, subworkflow bindings, error workflow, retention, timezone, and destination account in the environment.
- [ ] Verify the publish pause, approval binding, deduplication, timeout reconciliation, and account separation with synthetic data.
- [ ] Export and retain the previously deployed workflow through approved storage. Keep its state compatibility and rollback procedure documented.
- [ ] Obtain operator authorization before publishing or enabling a production trigger. Verify the first authorized run and record provider IDs, without storing sensitive data in the release note.

Use [incident recovery](incident-recovery.md) if deployment fails. [n8n Schedule Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/) · [n8n error workflows](https://docs.n8n.io/flow-logic/error-handling/)
