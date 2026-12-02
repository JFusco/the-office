import { resolve } from 'node:path';
import { projectById, projectData } from '../server/office/projects';
import { command } from '../server/workers/process';
import { verifyRetirement } from '../server/delivery/closeout/covered-alert/verify-retirement';

const [id, job, ...extra] = process.argv.slice(2);
if (!id || !job || extra.length) throw new Error('Usage: pnpm exec tsx scripts/verify-covered-alert.ts PROJECT JOB');
const project = projectById(id);
console.log(JSON.stringify(await verifyRetirement(resolve(projectData(project), 'office.sqlite'), project, job, command)));
