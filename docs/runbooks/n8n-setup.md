# n8n setup and staging

1. Record the selected n8n version, hosting plan, accountable owner, backup location, and environment boundary in the approved use case. Confirm the plan includes the features the design relies on.
2. Keep staging and production credentials, callback URLs, and destinations separate. Configure the target workflow timezone, access controls, and execution retention. For self-hosting, manage the encryption key in runtime secret storage and include it in authorized recovery procedures.
3. Export and review JSON in Git. Keep sanitized exports inactive, and rebind environment-specific references after import. Manual sanitized export and import work as the default Git workflow. Evaluate n8n native source control if the selected plan supports it.
4. Use the synthetic fixture in staging and run the selected n8n version’s instance security audit where available. Record the evidence in the PR without tokens or personal data.

[Export and import](https://docs.n8n.io/build/manage-workflows/export-and-import.md) · [Source control](https://docs.n8n.io/source-control-environments/create-environments/) · [Execution data](https://docs.n8n.io/hosting/scaling/execution-data/) · [Instance security audit](https://docs.n8n.io/hosting/securing/security-audit/)
