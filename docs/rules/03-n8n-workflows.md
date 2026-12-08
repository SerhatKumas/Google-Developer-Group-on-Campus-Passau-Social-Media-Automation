# n8n workflow exports

- Register each workflow in `workflows/manifest.json` with its approved spec, approval permalink, and tested n8n version. Keep committed exports inactive and remove credential references, pinned data, and instance-specific bindings.
- Give nodes unique stable names and IDs. Keep node type versions, configure timeouts, and document triggers, external calls, and error paths. Prefer built-in nodes and review the origin, version, and permissions of any additional node.
