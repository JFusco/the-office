import { lstatSync, mkdirSync, realpathSync, renameSync } from 'node:fs';
import { opendir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setImmediate } from 'node:timers/promises';
import type { Store } from '../../store/store';
import { ownedPath } from '../../store/readback-evidence';
import { jobMayRun } from '../../triage/work-authority';
import { resolveDeliveryWork } from '../harness/delivery-subject';
import { assertMayMutate } from '../harness/guards';
import type { TicketJob } from '../../../src/shared';
import { detachedEntry, detachedPath, directoryIdentity, disposalName, removeScratch, type DetachedScratch } from './remove-scratch';

const name = '.office-scratch';

export function scratchInstructions(root: string) {
    return 'Put disposable scratch files and temporary screenshots only in ' + resolve(root, name) +
        ' when writable. Keep final screenshots, QA reports and every cited artifact outside that temporary folder in the assigned evidence directory. Do not leave temporary files in the checkout.';
}

const terminal = (job: TicketJob) => ['completed', 'cancelled'].includes(job.status);

/** Last live check before the synchronous handoff. A reference anywhere on the job protects scratch. */
function eligible(store: Store, job: TicketJob, id: string, key: string, head: string) {
    const state = store.state.coordination;
    if (!store.db.isOpen || store.state.draining || !state?.enabled || !jobMayRun(state, job) ||
        job.id !== id || job.key !== key || job.head !== head || !terminal(job) || job.candidateCleanup?.status === 'pending' ||
        store.state.workLog?.some(w => w.requestId === id && ['running', 'stopping'].includes(w.status)) ||
        JSON.stringify(job).includes(name)) return false;
    const claimed = store.activeClaims().some(({ work }) => {
        if (work.id === id) return true;
        if (work.kind !== 'reconciliation') return false;
        const subject = resolveDeliveryWork(store, work);
        return subject.kind === 'job' && subject.job.id === id;
    });
    if (claimed) return false;
    assertMayMutate(store, state.jobs ?? [], job, head);
    return true;
}

// At most one directory per project and two across the service. Rotate past failed removals.
const pending = new Map<string, Promise<void>>();
const next = new WeakMap<Store, number>();

async function cleanOne(store: Store, jobs: TicketJob[], remove: typeof removeScratch) {
    const root = resolve(realpathSync(store.dataRoot), disposalName), observed = directoryIdentity(root);
    const unavailable = () => !store.db.isOpen || store.state.paused || store.state.draining;
    const rootChanged = () => root !== resolve(realpathSync(store.dataRoot), disposalName) || directoryIdentity(root) !== observed;
    const start = next.get(store) ?? 0;
    const window = Array.from({ length: Math.min(64, jobs.length) }, (_, n) => {
        const index = (start + n) % jobs.length, job = jobs[index];
        return { index, job, id: job.id, key: job.key, head: job.head };
    });
    const staged = new Map<string, string>();
    if (observed) {
        const ids = new Set(window.map(({ id }) => id));
        const directory = await opendir(root);
        for await (const entry of directory) {
            if (unavailable()) return;
            const match = detachedEntry.exec(entry.name);
            if (match && ids.has(match[1])) staged.set(match[1], match[2]);
        }
        if (unavailable() || rootChanged()) return;
    }
    for (const { index, job, id, key, head } of window) {
        next.set(store, index + 1);
        if (!terminal(job) || !/^[\w-]{1,100}$/.test(id)) continue;
        const source = resolve(store.dataRoot, 'ticket-work', id, name);
        try {
            const retry = staged.get(id);
            const identity = retry ?? directoryIdentity(source);
            if (!identity) continue;
            const ownership = retry ? undefined : JSON.stringify(ownedPath(store, source));
            // Give incoming claims, pauses and drain requests a turn before taking ownership.
            await setImmediate();
            if (unavailable()) return;
            if (!eligible(store, job, id, key, head)) continue;
            if (rootChanged()) return;
            if (!observed) mkdirSync(root, { mode: 0o700 });
            const rootIdentity = observed ?? directoryIdentity(root);
            if (!rootIdentity) return;
            const target: DetachedScratch = { root, rootIdentity, id, identity };
            const path = detachedPath(target);
            if (!retry) {
                if (lstatSync(path, { throwIfNoEntry: false }) || directoryIdentity(source) !== identity ||
                    JSON.stringify(ownedPath(store, source)) !== ownership) continue;
                renameSync(source, path);
            }
            if (directoryIdentity(path) !== identity) continue;
            await remove(target);
            if (store.db.isOpen && directoryIdentity(root) === rootIdentity && !lstatSync(path, { throwIfNoEntry: false }))
                store.emit('delivery-scratch-removed', key + ' temporary delivery files removed.', 'pm', key);
            return;
        } catch { return; } // Only a later poll can retry a failed or interrupted removal.
    }
}

/** Polls never wait for the walk. An overlapping poll neither queues work nor detaches a replacement. */
export function cleanupDeliveryScratch(store: Store, jobs: TicketJob[], remove = removeScratch) {
    const root = store.dataRoot, active = pending.get(root);
    if (active) return active;
    if (!jobs.length || pending.size >= 2 || store.state.paused || store.state.draining || !store.db.isOpen) return;
    const work = cleanOne(store, jobs, remove).catch(() => { /* Recheck the private root next poll. */ })
        .finally(() => pending.delete(root));
    pending.set(root, work);
    return work;
}
