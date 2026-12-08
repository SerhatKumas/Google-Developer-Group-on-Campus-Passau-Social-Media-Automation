# Publication incident recovery

1. Pause new publishing and disable the affected trigger or destination if needed. Record the incident owner, affected revision, destination, and time.
2. Stop automated replay of unknown deliveries. Reconcile durable delivery IDs with provider-side records and verify the exact approved payload before an operator decides whether to retry.
3. For unwanted live content, ask the channel owner to handle removal or correction according to chapter policy. Retain a minimal outcome log.
4. If credentials may be exposed, revoke the affected credential and rotate it using the runtime secret store. Review recent executions and retention with the authorized owner.
5. Restore the last reviewed workflow if needed, verify it in staging, and check the provider and durable delivery records before unpausing.
