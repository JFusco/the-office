import { lstatSync, mkdirSync, realpathSync, type Stats } from 'node:fs';
import { join } from 'node:path';
import type { WorkflowLogOwner } from '../../../../src/contracts/workflow-log-input';
import { hasAclGrants } from './executable-acl';
import { ownerSchema } from './receipt';

export class UnsafeLogDirectory extends Error {}

type FileIdentity = Pick<Stats, 'dev' | 'ino' | 'size'> & { ctimeMs?: number };

function sameFile(stat: Stats, expected: FileIdentity) {
    return stat.dev === expected.dev && stat.ino === expected.ino && stat.size === expected.size &&
        (expected.ctimeMs === undefined || stat.ctimeMs === expected.ctimeMs);
}

export function checkPrivateLogFile(path: string, expected?: FileIdentity, verifyPrivacy = <T>(check: () => T) => check()) {
    const readStat = () => verifyPrivacy(() => lstatSync(path, { throwIfNoEntry: false }));
    const stat = readStat();
    if (!stat || (expected && !sameFile(stat, expected)))
        throw new Error('Unsafe workflow-log file');
    verifyPrivacy(() => {
        if (!stat.isFile() || stat.nlink !== 1 || stat.uid !== process.getuid!() || (stat.mode & 0o777) !== 0o600 ||
            hasAclGrants([{ path, dev: stat.dev, ino: stat.ino }])) throw new Error('Unsafe workflow-log file');
    });
    const after = readStat();
    if (!after || !sameFile(after, stat)) throw new Error('Unsafe workflow-log file');
    return stat;
}

/** Only the private invocation directory contains log bytes. Existing ticket parents may be searchable. */
export function logDestination(dataRoot: string, owner: WorkflowLogOwner, create = false) {
    ownerSchema.parse(owner);
    const root = realpathSync(dataRoot), parts = ['ticket-work', owner.job, 'workflow-log-' + owner.invocation];
    const uid = process.getuid!();
    function directories(make: boolean) {
        const nodes: { path: string; dev: number; ino: number }[] = [];
        let path = root;
        for (const part of ['', ...parts]) {
            path = join(path, part);
            if (make && part) {
                try { mkdirSync(path, { mode: 0o700 }); }
                catch (e) { if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e; }
            }
            const s = lstatSync(path);
            if (realpathSync(path) !== path || !s.isDirectory() || s.uid !== uid ||
                (s.mode & (part === parts.at(-1) ? 0o077 : 0o022))) throw new UnsafeLogDirectory('Unsafe workflow-log directory');
            nodes.push({ path, dev: s.dev, ino: s.ino });
        }
        if (hasAclGrants(nodes)) throw new UnsafeLogDirectory('Unsafe workflow-log directory ACL');
        return nodes.map(({ dev, ino }) => dev + '/' + ino).join(':');
    }
    const expected = directories(create), dir = join(root, ...parts);
    return { archive: join(dir, 'attempt-logs.zip'), receipt: join(dir, 'receipt.json'),
        check() { if (directories(false) !== expected) throw new Error('Workflow-log destination changed'); } };
}
