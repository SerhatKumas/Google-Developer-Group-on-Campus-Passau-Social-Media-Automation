# Credentials, privacy, and trust boundaries

- Use environment-specific least-privilege credentials in n8n or an approved secret manager. Require authenticated inbound services and validate payloads before processing. Treat external inputs and URLs as untrusted and constrain destinations, payload size, and replay where applicable.
- Use synthetic fixtures in Git. Minimize data sent to providers and saved in executions. Document retention, pruning, access, and deletion. Exclude tokens, approval URLs with bearer secrets, membership information, and unreviewed media from exports and logs.
