import { lstatSync, mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import type { WorkflowLogOwner } from '../../../../src/contracts/workflow-log-input';
import { ownerSchema } from './receipt';

/** Only the private invocation directory contains log bytes. Existing ticket parents may be searchable. */
export function logDestination(dataRoot: string, owner: WorkflowLogOwner, create = false) {
    ownerSchema.parse(owner);
    const root = realpathSync(dataRoot), parts = ['ticket-work', owner.job, 'workflow-log-' + owner.invocation];
    const uid = process.getuid!();
    function directories(make: boolean) {
        const ids: string[] = [];
        let path = root;
        for (const part of ['', ...parts]) {
            path = join(path, part);
            if (make && part) {
                try { mkdirSync(path, { mode: 0o700 }); }
                catch (e) { if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e; }
            }
            const s = lstatSync(path);
            if (realpathSync(path) !== path || !s.isDirectory() || s.uid !== uid ||
                (s.mode & (part === parts.at(-1) ? 0o077 : 0o022))) throw new Error('Unsafe workflow-log directory');
            ids.push(s.dev + '/' + s.ino);
        }
        return ids.join(':');
    }
    const expected = directories(create), dir = join(root, ...parts);
    return { archive: join(dir, 'attempt-logs.zip'), receipt: join(dir, 'receipt.json'),
        check() { if (directories(false) !== expected) throw new Error('Workflow-log destination changed'); } };
}
