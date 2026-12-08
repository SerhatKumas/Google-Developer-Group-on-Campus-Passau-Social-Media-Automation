# n8n workflow exports

Keep sanitized exports in this directory and register each JSON export in [manifest.json](manifest.json). Each entry has `path`, `spec`, `approval`, and `n8nVersion` fields. `path` is repository-relative, `spec` points to the approved use-case directory, `approval` is the HTTPS review permalink, and `n8nVersion` is the tested instance version.

Export from a development instance, keep the graph and required settings, set `active` to `false`, and remove credential references, secrets, pinned execution data, and instance-specific bindings. Use stable kebab-case filenames. Rebind credentials, instance-specific workflow references, and error workflows when importing into an approved environment. Run the [release checklist](../docs/runbooks/release.md) for each import or activation.

The initial registry is empty pending specification approval. The [synthetic fixture](../fixtures/event-announcement.json) is input data for the proposed dry run.
