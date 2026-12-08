# Technical specification

Proposed flow: validated intake → bilingual draft → human approval → durable queue → scheduled claim → mock publisher → delivery record. Start with human-authored copy. Select an n8n version, a reviewer identity mechanism and an atomic shared store before implementation.

The scheduling worker compares due instants, checks the pause and approval state in the transaction that claims a delivery, and confirms the selected destination is the mock adapter. A cancellation prevents a claim that has not begun. An already in-flight action requires reconciliation. The worker records success, known failure, or unknown outcomes per destination. Error notifications use identifiers and error categories without payloads.

Destructive replay, production credentials, platform publishing and model integrations are outside this proposal. See the [data model](data-model.md), [API conditions](api.md), and [test plan](test-plan.md).
