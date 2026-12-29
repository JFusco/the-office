import { lstatSync, opendirSync, rmdirSync, unlinkSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { parentPort, Worker, workerData } from 'node:worker_threads';

export function directoryIdentity(path: string) {
    const stat = lstatSync(path, { bigint: true, throwIfNoEntry: false });
    if (stat?.isDirectory()) return [stat.dev, stat.ino, stat.birthtimeNs].join('.');
}

export interface DetachedScratch {
    root: string;
    rootIdentity: string;
    id: string;
    identity: string;
}

export const disposalName = '.office-scratch-removals';
export const detachedEntry = /^([\w-]{1,100})\.(\d+\.\d+\.\d+)$/;

export function detachedPath({ root, id, identity }: DetachedScratch) {
    const entry = id + '.' + identity;
    if (basename(root) !== disposalName || !detachedEntry.test(entry)) throw Error('Invalid delivery scratch path');
    return resolve(root, entry);
}

function assertDirectory(path: string, identity: string) {
    if (!identity || directoryIdentity(path) !== identity) throw Error('Delivery scratch directory changed');
}

// One filesystem operation at a time, off the service thread. Never follow a linked entry.
// Check each enclosing directory again before descending or unlinking, including after a rename.
function removeTree(path: string, identity: string, checkParent: () => void) {
    const check = () => { checkParent(); assertDirectory(path, identity); };
    check();
    const directory = opendirSync(path);
    try {
        for (let entry; (entry = directory.readSync());) {
            check();
            const child = resolve(path, entry.name);
            const nested = directoryIdentity(child);
            if (nested) removeTree(child, nested, check);
            else unlinkSync(child);
        }
    } finally { directory.closeSync(); }
    check();
    rmdirSync(path);
}

const role = 'office-scratch-removal';
if (parentPort && workerData?.role === role) {
    const target: DetachedScratch = workerData.target;
    removeTree(detachedPath(target), target.identity, () => assertDirectory(target.root, target.rootIdentity));
}

/** A stopped service can leave a partial tree. No subprocess survives to race the next service. */
export function removeScratch(target: DetachedScratch) {
    return new Promise<void>((done, fail) => {
        const worker = new Worker(new URL('./remove-scratch.ts', import.meta.url), { workerData: { role, target } });
        worker.once('error', fail);
        worker.once('exit', code => code === 0 ? done() : fail(Error('Scratch removal stopped')));
        worker.unref();
    });
}
