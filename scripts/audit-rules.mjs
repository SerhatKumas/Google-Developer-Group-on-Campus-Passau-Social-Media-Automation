import { auditGit, auditGovernance } from './audit/governance.mjs';
import { auditUseCases } from './audit/use-cases.mjs';
import { auditWorkflows } from './audit/workflows.mjs';

const modules = {
  git: auditGit,
  gov: auditGovernance,
  'use-cases': auditUseCases,
  workflows: auditWorkflows,
};
const requested = process.argv[2];
const names = requested ? [requested] : Object.keys(modules);
for (const name of names) {
  try {
    if (!Object.hasOwn(modules, name)) throw new Error('Unknown audit module');
    const problems = modules[name]();
    if (!problems.length) console.log(`PASS ${name}`);
    for (const problem of problems) console.error(`FAIL ${name}: ${problem}`);
    if (problems.length) process.exitCode = 1;
  } catch (error) {
    console.error(`FAIL ${name}: ${error.message}`);
    process.exitCode = 1;
  }
}
