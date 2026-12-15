import { lstatSync, mkdirSync, readdirSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { ownedPath } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { requireDeliveryAuthority } from '../../harness/delivery-authority';
import { harnessDelivers } from '../../harness/scope';
import type { Store } from '../../../store/store';
import type { TicketJob, WorkClaim } from '../../../../src/shared';
import { pathWithin, readReviewBytes, storeReviewBytes, verifyReviewBytes } from './artifacts';
import type { ReviewInput } from './assignment';
import { checkoutIdentity } from './checkout';
import { claimOwnsReview, writerEvidenceRoot } from './writer-handoff';

const maxFiles = 64;
const maxBytes = 8 * 1024 * 1024;

function inventory(store: Pick<Store, 'dataRoot'>, root: string) {
    const collected: { name: string; content: Buffer }[] = [];
    let total = 0, entries = 0;
    const walk = (folder: string, depth: number) => {
        if (depth > 6) throw new Error('Review evidence directory exceeds the depth limit');
        const identity = ownedPath(store, folder), start = lstatSync(folder);
        const names = readdirSync(folder).sort();
        entries += names.length;
        if (entries > 128) throw new Error('Review evidence directory exceeds the entry limit');
        for (const name of names) {
            const loc = resolve(folder, name), leaf = lstatSync(loc);
            if (leaf.isDirectory()) { walk(loc, depth + 1); continue; }
            if (!leaf.isFile() || leaf.nlink !== 1 || collected.length >= maxFiles || leaf.size > maxBytes - total)
                throw new Error('Review evidence directory contains unowned or oversized data');
            const content = readReviewBytes(store.dataRoot, loc, maxBytes - total);
            const current = lstatSync(loc);
            if (current.dev !== leaf.dev || current.ino !== leaf.ino || current.mtimeMs !== leaf.mtimeMs ||
                current.ctimeMs !== leaf.ctimeMs || current.nlink !== 1)
                throw new Error('A review evidence member changed during capture');
            total += content.length;
            collected.push({ name: relative(root, loc), content });
        }
        const end = lstatSync(folder);
        if (!isDeepStrictEqual(ownedPath(store, folder), identity) || start.mtimeMs !== end.mtimeMs ||
            !isDeepStrictEqual(readdirSync(folder).sort(), names))
            throw new Error('Review evidence directory changed during capture');
    };
    walk(root, 0);
    if (!collected.length) throw new Error('Review evidence directory is empty');
    return collected;
}

/** A fresh capture of current files in the writer-owned directory. It does not assert when those bytes were created. */
export function captureReviewDirectory(store: Pick<Store, 'dataRoot'>, writerRoot: string, input: ReviewInput,
    head: string, destination: string, observedAt: string): ReviewInput {
    if (!input.required || input.gap !== 'unowned' || input.artifact || input.expectedSha256 ||
        input.producer !== input.suppliedBy || !pathWithin(writerRoot, input.locator))
        throw new Error('An owned, required directory and its original evidence reference are required');
    const captured = inventory(store, input.locator);
    mkdirSync(destination, { mode: 0o700 });
    const files = captured.map(({ name, content }, index) => ({
        name, artifact: storeReviewBytes(store.dataRoot, resolve(destination, 'file-' + index), content),
    }));
    const artifact = storeReviewBytes(store.dataRoot, resolve(destination, 'manifest.json'), JSON.stringify({
        source: input.locator, head, observedAt,
        note: 'Fresh Office capture of retained files. Review their content and provenance independently.',
        files,
    }, null, 2));
    return { ...input, artifact, gap: null, directoryCapture: { observedAt, files } };
}

/** Issue fresh evidence only inside the original candidate's ordinary independent review claim. */
export function refreshReviewDirectoryInputs(store: Store, job: TicketJob, claim: WorkClaim) {
    const binding = job.technicalReviewWriter;
    if (!harnessDelivers(store, job) || !binding || !binding.inputs.some(input => input.required && input.gap === 'unowned' && input.producer === binding.attempt))
        return;
    const { candidate } = binding;
    const workers = store.state.workLog?.filter(w => w.id === binding.attempt && w.requestId === job.id &&
        w.claimId === binding.claim && completedExecution(store, w)) ?? [];
    const [writer] = workers;
    if (workers.length !== 1 || job.head !== candidate.head || job.branch !== candidate.branch || job.worktree !== candidate.worktree)
        return;
    const guard = () => {
        if (!claimOwnsReview(store, job, claim, 'review') || job.technicalReviewWriter !== binding ||
            checkoutIdentity(job.worktree) !== candidate.checkoutSha256)
            throw new Error('The original review claim or worktree changed during evidence capture');
        requireDeliveryAuthority(store, job);
    };
    const writerRoot = writerEvidenceRoot(store, job, writer, resolve(store.dataRoot, 'sessions', writer.id));
    const saved = JSON.parse(verifyReviewBytes(store.dataRoot, binding.savedResult).toString());
    const observedAt = store.clock.now().toISOString();
    const root = resolve(store.dataRoot, 'sessions', writer.id);
    const refreshed = binding.inputs.map((input, index) => {
        if (!input.required || input.gap !== 'unowned' || input.producer !== writer.id || input.suppliedBy !== writer.id ||
            saved.commit !== candidate.head || saved.evidence?.[index]?.path !== input.locator ||
            !pathWithin(writerRoot, input.locator) ||
            !lstatSync(input.locator, { throwIfNoEntry: false })?.isDirectory()) return input;
        guard();
        return captureReviewDirectory(store, writerRoot, input, candidate.head,
            resolve(root, 'directory-review-' + claim.id + '-' + index), observedAt);
    });
    if (refreshed.every((value, index) => value === binding.inputs[index])) return;
    store.transaction(() => {
        guard();
        job.technicalReviewWriter = { ...binding, inputs: refreshed };
        store.emit('review-directory-evidence-captured', 'Office captured fresh writer-owned directory evidence for independent review. The original refusal is retained.', 'lead', job.key);
    });
}
