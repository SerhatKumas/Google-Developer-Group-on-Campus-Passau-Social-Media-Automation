# Specification-first development

Choose a category and copy the complete [_template](_template/description.md) folder to a numbered use-case directory. Populate all eight files and open a specification PR before adding workflows, credentials, or triggers. Record review and link the approved PR in the workflow registry when implementing an export.

- [Content intake](content-intake/README.md) covers trusted sources and normalized event data.
- [Editorial approval](editorial-approval/README.md) covers drafting, media rights, previews, and human approvals.
- [Scheduling and publishing](scheduling-and-publishing/README.md) covers delivery, retries, and recovery.

| File | What to specify |
| --- | --- |
| `description.md` | Status, owner, problem, scope and desired outcome |
| `requirements.md` | Rules and observable acceptance criteria |
| `spec.md` | Workflow boundaries, deployment, security and failure behavior |
| `data-model.md` | Payloads, state transitions and uniqueness |
| `api.md` | Triggers, external contracts, credentials and error handling |
| `ui-ux.md` | Author and reviewer experience, wording and accessibility |
| `test-plan.md` | Static, mock, staging and failure tests |
| `tasks.md` | Reviewed sequence, owner decisions and acceptance evidence |
