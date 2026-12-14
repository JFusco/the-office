import { lstatSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Store } from '../../store/store';
import { ownedPath } from '../../store/readback-evidence';
import { assertMayMutate } from '../harness/guards';
import type { TicketJob } from '../../../src/shared';

const name = '.office-scratch';

export function scratchInstructions(root: string) {
    return 'Put disposable scratch files and temporary screenshots only in ' + resolve(root, name) +
        ' when writable. Keep final screenshots, QA reports and every cited artifact outside that temporary folder in the assigned evidence directory. Do not leave temporary files in the checkout.';
}

/** The private scratch directory is disposable as a unit. A reference anywhere on the job protects it. */
export function cleanupDeliveryScratch(store: Store, jobs: TicketJob[]) {
    for (const job of jobs) {
        if (!['completed', 'cancelled'].includes(job.status) || !/^[\w-]{1,100}$/.test(job.id)) continue;
        const path = resolve(store.dataRoot, 'ticket-work', job.id, name);
        try {
            if (!lstatSync(path, { throwIfNoEntry: false })?.isDirectory()) continue;
            if (store.state.draining || job.candidateCleanup?.status === 'pending' ||
                store.state.workLog?.some(w => w.requestId === job.id && ['running','stopping'].includes(w.status)) ||
                store.activeClaims().some(c => c.work.id === job.id) || JSON.stringify(job).includes(name)) continue;
            assertMayMutate(store, jobs, job, job.head);
            ownedPath(store, path);
            rmSync(path, { recursive: true });
            store.emit('delivery-scratch-removed', job.key + ' temporary delivery files removed.', 'pm', job.key);
        } catch { /* Leave the job and its evidence intact. The next poll checks again. */ }
    }
}
