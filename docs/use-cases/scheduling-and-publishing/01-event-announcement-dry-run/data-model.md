# Data model

| Record | Invariant |
| --- | --- |
| Source event | Unique source ID and revision. Validate dates, both locales, and approved links before draft creation. |
| Draft revision | Immutable post text, media references, scheduled UTC instant, local timezone, and destination. Edits create a new revision. |
| Approval | Authorized reviewer, timestamp, and exact draft revision and destination. Rejection, revision change, cancellation, or expiry prevents a claim. |
| Delivery | Unique `(draftRevision, destination)` with an atomic claim, attempt count, outcome and mock post ID when known. |

Delivery transitions from queued to claimed to delivered, terminal failure, or unknown. Reconcile unknown state before a new attempt. Expired claims are treated as unknown unless delivery could not have started.

Use the [synthetic event fixture](../../../../fixtures/event-announcement.json).
