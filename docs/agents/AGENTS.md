# Engineering directive

Before changing anything, read the applicable rules and locate the use case. Treat `.json` exports, trigger settings, expressions, and prompts as implementation changes. Keep the destination and effect of each external call explicit in the spec and PR. Use a scoped branch and obtain human review before implementation or activation.

When auditing, inspect the whole route to each side-effect node, including error outputs, retries, manual reruns, and subworkflows. Separate what the static checks established from evidence collected in n8n staging. Record remaining operator decisions in the use case.

Use the [rules](../rules/README.md), [specification guide](../use-cases/README.md), and [audit playbooks](../audit/README.md).
