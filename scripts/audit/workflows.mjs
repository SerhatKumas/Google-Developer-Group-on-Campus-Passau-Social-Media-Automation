import { existsSync, lstatSync } from 'node:fs';
import { filesUnder, isObject, readJson } from './files.mjs';
import { useCasePath } from './use-cases.mjs';

const registry = 'workflows/manifest.json';
const workflowPath = /^workflows\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*[a-z0-9]+(?:-[a-z0-9]+)*\.json$/;
const version = /^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$/i;
const secretKey = /^(?:authorization|cookie|set-cookie|x-api-key|api[-_]?key|token|access[-_]?token|refresh[-_]?token|password|secret|client[-_]?secret|private[-_]?key)$/i;
const secretValue = /(?:-----BEGIN [A-Z ]*PRIVATE KEY-----|\bgithub_pat_[\w]{20,}|\bgh[pousr]_[\w]{20,}|\bBearer +[A-Za-z0-9._~+\/-]{12,})/;

function hasSensitiveValue(value) {
  if (typeof value === 'string') return secretValue.test(value);
  if (Array.isArray(value)) return value.some(hasSensitiveValue);
  if (!isObject(value)) return false;

  const hasText = (entry) => typeof entry === 'string' && entry.trim() !== '';
  if (typeof value.name === 'string' && secretKey.test(value.name) && hasText(value.value)) return true;
  return Object.entries(value).some(([key, entry]) =>
    (secretKey.test(key) && hasText(entry)) || hasSensitiveValue(entry));
}

export function inspectWorkflow(workflow) {
  if (!isObject(workflow)) return ['Export must be a JSON object'];
  const problems = [];
  if (typeof workflow.name !== 'string' || !workflow.name.trim()) problems.push('Workflow name is required');
  if (workflow.active !== false) problems.push('Set active to false before committing the export');
  if (workflow.pinData !== undefined && (!isObject(workflow.pinData) || Object.keys(workflow.pinData).length)) {
    problems.push('Remove pinned execution data');
  }
  if (workflow.staticData != null && (!isObject(workflow.staticData) || Object.keys(workflow.staticData).length)) {
    problems.push('Remove instance-specific static data');
  }
  if (hasSensitiveValue(workflow)) problems.push('Remove literal credential fields and authentication headers');
  if (!Array.isArray(workflow.nodes) || workflow.nodes.length === 0 || !isObject(workflow.connections)) {
    return [...problems, 'Export requires a nonempty nodes array and a connections object'];
  }

  const names = new Set();
  const ids = new Set();
  for (const node of workflow.nodes) {
    if (!isObject(node) || typeof node.name !== 'string' || !node.name.trim() ||
        typeof node.id !== 'string' || !node.id.trim() || typeof node.type !== 'string' ||
        !node.type.trim() || !Number.isFinite(node.typeVersion) || node.typeVersion <= 0) {
      problems.push('Each node requires a name, ID, type, and positive typeVersion');
      continue;
    }
    if (names.has(node.name) || ids.has(node.id)) problems.push(`Duplicate node name or ID at ${node.name}`);
    names.add(node.name);
    ids.add(node.id);
    if (node.credentials !== undefined && (!isObject(node.credentials) || Object.keys(node.credentials).length)) {
      problems.push(`Remove credential bindings from ${node.name}`);
    }
  }
  for (const [source, ports] of Object.entries(workflow.connections)) {
    if (!names.has(source) || !isObject(ports)) {
      problems.push(`Invalid connection source ${source}`);
      continue;
    }
    for (const outputs of Object.values(ports)) {
      if (!Array.isArray(outputs)) {
        problems.push(`Invalid connection output at ${source}`);
        continue;
      }
      for (const group of outputs) {
        if (group === null) continue;
        if (!Array.isArray(group) || group.some((edge) => !isObject(edge) || !names.has(edge.node) ||
          typeof edge.type !== 'string' || !Number.isInteger(edge.index) || edge.index < 0)) {
          problems.push(`Invalid connection target at ${source}`);
        }
      }
    }
  }
  return problems;
}

export function auditWorkflows() {
  const manifest = readJson(registry);
  if (!Array.isArray(manifest?.workflows)) return ['Workflow registry requires a workflows array'];
  const problems = [];
  const exports = new Set(filesUnder('workflows').filter((file) => file.endsWith('.json') && file !== registry));
  for (const entry of manifest.workflows) {
    const file = entry?.path;
    if (typeof file !== 'string' || !workflowPath.test(file) || !exports.delete(file)) {
      problems.push('Workflow registry contains a missing, duplicate, or invalid export path');
      continue;
    }
    if (!lstatSync(file).isFile()) {
      problems.push(`${file} must be a regular workflow file`);
      continue;
    }
    if (typeof entry.spec !== 'string' || !useCasePath.test(entry.spec) || !existsSync(`${entry.spec}/spec.md`)) {
      problems.push(`${file} needs a valid use-case path`);
    }
    if (typeof entry.approval !== 'string' || !/^https:\/\/[^\s]+$/.test(entry.approval) ||
        typeof entry.n8nVersion !== 'string' || !version.test(entry.n8nVersion)) {
      problems.push(`${file} needs an HTTPS approval link and a tested n8n version`);
    }
    try {
      problems.push(...inspectWorkflow(readJson(file)).map((problem) => `${file}: ${problem}`));
    } catch {
      problems.push(`${file} is not readable workflow JSON`);
    }
  }
  for (const file of exports) problems.push(`${file} is not registered`);
  return problems;
}
