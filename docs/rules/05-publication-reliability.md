# Durable state, retries, and destinations

- Use shared durable state for workflow progress. Claim a delivery atomically before the provider call and enforce uniqueness by approved revision and destination. Keep a separate content-level guard against republishing a revised announcement without an explicit new action.
- Use provider idempotency keys where supported. Store the returned provider post ID. When a request could have succeeded, mark the delivery unknown and reconcile before another attempt. Bound retry attempts, respect `Retry-After`, and alert owners on permanent failures.
