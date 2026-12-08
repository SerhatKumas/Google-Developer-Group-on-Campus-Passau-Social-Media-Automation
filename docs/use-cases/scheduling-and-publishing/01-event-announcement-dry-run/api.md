# Trigger and integration contracts

- Intake accepts the synthetic fixture shape. Validate the event ID, revision, both titles, URL, timestamps and fixed mock destination before persisting.
- Approve or reject the exact draft revision from a server-verified human account. Do not accept reviewer identity supplied in the payload.
- The worker treats duplicate delivery triggers as idempotent. The mock provider accepts a delivery key and the approved payload and returns a stable mock post ID. Define the mapping for 429, terminal 4xx, temporary failures and ambiguous deadlines.
- Production account scopes, platform limits and webhooks are separate review items.
