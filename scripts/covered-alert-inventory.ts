import { projectById, projectData } from '../server/office/projects';
import { privateInventory } from '../server/delivery/closeout/covered-alert/private-inventory';

const [projectId, jobId, ...extra] = process.argv.slice(2);
if (!projectId || !jobId || extra.length) throw new Error('Usage: pnpm exec tsx scripts/covered-alert-inventory.ts PROJECT JOB');
const project = projectById(projectId);
process.stdout.write(JSON.stringify(privateInventory(project, projectData(project), jobId), null, 2) + '\n');
