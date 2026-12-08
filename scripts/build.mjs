import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { readJson } from './audit/files.mjs';
import { auditWorkflows } from './audit/workflows.mjs';

const problems = auditWorkflows();
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const { workflows } = readJson('workflows/manifest.json');
const inventory = workflows.toSorted((a, b) => a.path.localeCompare(b.path, 'en')).map((entry) => ({
  path: entry.path,
  spec: entry.spec,
  approval: entry.approval,
  n8nVersion: entry.n8nVersion,
  sha256: createHash('sha256').update(readFileSync(entry.path)).digest('hex'),
}));
mkdirSync('dist', { recursive: true });
writeFileSync('dist/workflow-manifest.json', `${JSON.stringify({ workflows: inventory }, null, 2)}\n`);
console.log(`Built workflow inventory (${inventory.length} exports)`);
