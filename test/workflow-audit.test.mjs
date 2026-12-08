import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { inspectWorkflow } from '../scripts/audit/workflows.mjs';

const validExport = {
  name: 'Synthetic fixture workflow',
  active: false,
  nodes: [
    { id: 'trigger', name: 'Manual start', type: 'n8n-nodes-base.manualTrigger', typeVersion: 1 },
    { id: 'step', name: 'Mock result', type: 'n8n-nodes-base.noOp', typeVersion: 1 },
  ],
  connections: { 'Manual start': { main: [[{ node: 'Mock result', type: 'main', index: 0 }]] } },
};

test('accepts sanitized inactive n8n exports', () => {
  assert.deepEqual(inspectWorkflow(validExport), []);
});

test('rejects activation, pinned data, and credential bindings', () => {
  const workflow = structuredClone(validExport);
  workflow.active = true;
  workflow.pinData = { 'Mock result': [{ json: { example: 'fixture' } }] };
  workflow.nodes[1].credentials = { httpHeaderAuth: { id: 'dummy-binding' } };
  const problems = inspectWorkflow(workflow).join('\n');
  assert.match(problems, /active/);
  assert.match(problems, /pinned execution data/);
  assert.match(problems, /credential bindings/);
});

test('rejects authorization headers and dangling graph edges', () => {
  const workflow = structuredClone(validExport);
  workflow.nodes[1].parameters = { headers: [{ name: 'Authorization', value: 'dummy-header-value' }] };
  workflow.connections['Manual start'].main[0][0].node = 'Missing node';
  const problems = inspectWorkflow(workflow).join('\n');
  assert.match(problems, /authentication headers/);
  assert.match(problems, /Invalid connection target/);
});

test('workflow audit fails for an unregistered export', () => {
  const temp = mkdtempSync(join(tmpdir(), 'gdg-workflow-audit-'));
  try {
    mkdirSync(join(temp, 'workflows'));
    writeFileSync(join(temp, 'workflows', 'manifest.json'), '{"workflows":[]}');
    writeFileSync(join(temp, 'workflows', 'fixture.json'), JSON.stringify(validExport));
    const cli = fileURLToPath(new URL('../scripts/audit-rules.mjs', import.meta.url));
    const run = spawnSync(process.execPath, [cli, 'workflows'], { cwd: temp, encoding: 'utf8' });
    assert.equal(run.status, 1);
    assert.match(run.stderr, /workflows\/fixture\.json is not registered/);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test('build inventories a registered export with its exact digest', () => {
  const temp = mkdtempSync(join(tmpdir(), 'gdg-workflow-build-'));
  try {
    const path = 'workflows/fixture.json';
    const spec = 'docs/use-cases/scheduling-and-publishing/01-example';
    const entry = { path, spec, approval: 'https://example.invalid/review/1', n8nVersion: '2.0.0' };
    const exportText = JSON.stringify(validExport);
    mkdirSync(join(temp, 'workflows'));
    mkdirSync(join(temp, spec), { recursive: true });
    writeFileSync(join(temp, spec, 'spec.md'), '# Synthetic specification\n');
    writeFileSync(join(temp, path), exportText);
    writeFileSync(join(temp, 'workflows', 'manifest.json'), JSON.stringify({ workflows: [entry] }));
    const build = fileURLToPath(new URL('../scripts/build.mjs', import.meta.url));
    const run = spawnSync(process.execPath, [build], { cwd: temp, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    const inventory = JSON.parse(readFileSync(join(temp, 'dist', 'workflow-manifest.json'), 'utf8'));
    assert.deepEqual(inventory.workflows, [{
      ...entry, sha256: createHash('sha256').update(exportText).digest('hex'),
    }]);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test('local push guard blocks main and accepts a scoped branch', () => {
  const hook = fileURLToPath(new URL('../.githooks/pre-push', import.meta.url));
  for (const [remote, expected] of [['refs/heads/main', 1], ['refs/heads/feat/example', 0]]) {
    const run = spawnSync(hook, { input: `refs/heads/feat/example local ${remote} remote\n`, encoding: 'utf8' });
    assert.equal(run.status, expected);
  }
});
