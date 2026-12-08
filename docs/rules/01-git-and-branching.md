# Branch isolation and Git hygiene

- Create a scoped branch before editing. Synchronize with upstream main, keep PRs atomic, and squash through the protected branch workflow.
- Keep local runtime state, credentials, execution dumps, and deployment configuration containing secrets out of Git. The local pre-push hook blocks direct pushes to main.
