import { isDeepStrictEqual } from 'node:util';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { z } from 'zod';
import { BrainStatusSchema } from './brain-status';
import { publishedWorkCleanedUp } from './published-cleanup';
import { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { DailyCheckpoint, MaintenanceRun } from '../../../src/shared';

const hash = (text: string) => createHash('sha256').update(text).digest('hex');
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const sha = z.string().regex(/^[a-f0-9]{40}$/);
const publicPath = z.string().regex(/^(?:knowledge|official|wiki|scripts\/wiki)\/[a-zA-Z0-9_./-]+$/).refine(path => !path.split('/').includes('..'));
const file = z.object({ path: publicPath, sha256: digest });
const pr = z.object({ number: z.number().int().positive(), headSha: sha, mergeCommit: sha, files: z.array(file).min(1) });
const completion = BrainStatusSchema.shape.completed.unwrap().extend({
    publicationRunId: z.string().uuid(), reportSha256: digest, outcome: z.literal('published'), prs: z.array(pr).min(1),
});
const followup = z.object({
    runId: z.string().uuid(), publicationRunId: z.string().uuid(), authorId: z.string().uuid(), state: z.literal('completed'),
    steps: z.array(z.object({ status: z.literal('completed') })).min(1),
    captures: z.array(z.object({ id: z.string().regex(/^[a-f0-9]{24}$/), pr: z.number().int().positive(), paths: z.array(publicPath).min(1), status: z.literal('accepted') })),
    cleanup: z.array(z.object({ head: sha, status: z.literal('completed') })).min(1),
});

export type RefusedNativeClaim = { authorId: string; startedAt: string; publicationRunId?: string };

function containsIdentity(value: unknown, identities: ReadonlySet<string>): boolean {
    if (typeof value === 'string') return identities.has(value);
    return value !== null && typeof value === 'object' && Object.entries(value).some(([key, child]) =>
        identities.has(key) || containsIdentity(child, identities));
}

/** The pre-dispatch active gate must predate completion. No refused session can own
 * a publication in either the scheduled ledger or its separate manual reruns. */
function distinctAuthors(ledger: { completed: Record<string, unknown>; manual?: unknown },
    native: z.infer<typeof completion>, refused: readonly RefusedNativeClaim[]) {
    const authors = new Set(refused.map(row => row.authorId));
    if (refused.some(row => !(Date.parse(row.startedAt) <= Date.parse(native.completedAt)) ||
        row.publicationRunId && row.publicationRunId !== native.publicationRunId)) return false;
    if (!ledger.completed || typeof ledger.completed !== 'object' || Array.isArray(ledger.completed)) return false;
    if (Object.values(ledger.completed).some(entry => entry && typeof entry === 'object' &&
        'authorId' in entry && typeof entry.authorId === 'string' && authors.has(entry.authorId))) return false;
    return !containsIdentity(ledger.manual, new Set([...authors, native.id, native.publicationRunId]));
}

/** Separate proof of native completion, never a claim that the retired Office execution is fully known. */
export async function retiredBrainCompletion(store: Store, checkpoint: DailyCheckpoint, run: MaintenanceRun,
    read: (path: string) => string = path => readFileSync(path, 'utf8'), execute: typeof command = command) {
    if (run.retirement?.kind !== 'incomplete-history' || run.retirement.failedNative !== undefined) return;
    return publishedBrainCompletion(store, checkpoint, run, read, execute);
}

/** The operator may verify an exhausted wrapper before recording an incomplete history.
 * Its original native publication can finish after the Office worker has stopped. */
export async function publishedBrainCompletion(store: Store, checkpoint: DailyCheckpoint, run: MaintenanceRun,
    read: (path: string) => string = path => readFileSync(path, 'utf8'), execute: typeof command = command,
    refused?: readonly RefusedNativeClaim[]) {
    if (store.project.id !== 'brain' || store.project.repository !== 'JFusco/brain' ||
        !['blocked', 'interrupted'].includes(run.status) || run.retirement?.failedNative !== undefined || !run.nativeRunId || run.stage !== 'brain-maintenance') return;
    const workers = (store.state.workLog || []).filter(work => work.requestId === run.id && work.stage === 'brain-maintenance');
    const worker = workers[0];
    if (workers.length !== 1 || !worker.sessionId || !worker.endedAt ||
        !['failed', 'blocked', 'interrupted', 'completed'].includes(worker.status)) return;
    try {
        const root = store.project.repo, ledgerPath = resolve(root, '.state/nightly.json'), ledgerRaw = read(ledgerPath);
        const ledger = JSON.parse(ledgerRaw), native = completion.parse(ledger.completed?.[checkpoint.date]);
        if (ledger.active != null || native.id !== run.nativeRunId || native.slotDate !== checkpoint.date || native.authorId !== worker.sessionId ||
            refused?.length && !distinctAuthors(ledger, native, refused) ||
            !(Date.parse(native.completedAt) >= Date.parse(worker.startedAt) && Date.parse(native.completedAt) <= store.clock.now().getTime())) return;
        const followPath = resolve(root, `.state/nightly/follow-up/${native.id}.json`), followRaw = read(followPath), follow = followup.parse(JSON.parse(followRaw));
        if (follow.runId !== native.id || follow.authorId !== native.authorId || follow.publicationRunId !== native.publicationRunId ||
            follow.cleanup.length !== native.prs.length || native.prs.some(pr => follow.cleanup.filter(item => item.head === pr.headSha).length !== 1)) return;
        const reportPath = resolve(root, `.state/nightly/reports/${native.id}.json`), reportRaw = read(reportPath), report = JSON.parse(reportRaw);
        if (hash(reportRaw) !== native.reportSha256 || report.runId !== native.id || report.outcome !== 'published') return;
        if (!run.retirement && (ledger.lastFailure?.id === native.id ||
            Object.keys(ledger.completed).some(date => date !== checkpoint.date &&
                (ledger.completed[date]?.id === native.id || ledger.completed[date]?.publicationRunId === native.publicationRunId)) ||
            report.authorId !== native.authorId || report.publicationRunId !== native.publicationRunId ||
            new Set(native.prs.map(p => p.number)).size !== native.prs.length ||
            new Set(native.prs.map(p => p.headSha)).size !== native.prs.length ||
            native.prs.some(p => new Set(p.files.map(f => f.path)).size !== p.files.length) ||
            new Set(follow.captures.map(c => c.id)).size !== follow.captures.length ||
            !isDeepStrictEqual(report.prs, native.prs.map(({ number, headSha, files }) => ({ number, headSha, files }))))) return;
        // Read only disposition metadata, never inbox bodies. Every accounted-for capture must already be accepted.
        const harvestPath = resolve(root, '.state/harvest.json'), harvestRaw = !run.retirement || follow.captures.length ? read(harvestPath) : '', harvest = harvestRaw ? JSON.parse(harvestRaw) : {};
        // Every disposition tied to these merges must be accepted and accounted for.
        if (!run.retirement) {
            if (!harvest.candidates || typeof harvest.candidates !== 'object' || Array.isArray(harvest.candidates)) return;
            for (const id of Object.keys(harvest.candidates)) {
                const item = harvest.candidates[id]?.disposition;
                if (native.prs.some(p => p.number === item?.pr || p.mergeCommit === item?.mergeCommit) &&
                    (item.as !== 'accepted' || !follow.captures.some(c => c.id === id && c.pr === item.pr))) return;
            }
        }
        for (const capture of follow.captures) {
            const published = native.prs.find(pr => pr.number === capture.pr), disposition = harvest.candidates?.[capture.id]?.disposition;
            if (!run.retirement && (new Set(capture.paths).size !== capture.paths.length ||
                disposition?.publications?.length !== capture.paths.length)) return;
            if (!published || disposition?.as !== 'accepted' || disposition.pr !== capture.pr || disposition.mergeCommit !== published.mergeCommit ||
                !(Date.parse(disposition.at) >= Date.parse(native.completedAt)) || capture.paths.some(path => !disposition.publications?.some((entry: { path: string; commit: string; contentSha256: string }) =>
                    entry.path === path && entry.commit === published.mergeCommit && published.files.some(file => file.path === path && file.sha256 === entry.contentSha256)))) return;
        }
        if (!await publishedWorkCleanedUp(execute, root, store.project.target, native.prs)) return;
        for (const pr of native.prs) {
            const saved = JSON.parse(await execute('gh', ['pr', 'view', String(pr.number), '--repo', store.project.repository,
                '--json', 'state,headRefOid,mergeCommit'], { cwd: root, readOnly: true, timeout: 30000 }));
            if (saved.state !== 'MERGED' || saved.headRefOid !== pr.headSha || saved.mergeCommit?.oid !== pr.mergeCommit) return;
            for (const file of pr.files) {
                const bytes = await execute('git', ['show', `${pr.mergeCommit}:${file.path}`], { cwd: root, readOnly: true, timeout: 30000 });
                if (hash(bytes) !== file.sha256) return;
            }
        }
        if (!run.retirement && !await publishedWorkCleanedUp(execute, root, store.project.target, native.prs)) return;
        // Do not accept a ledger or follow-up that changed while remote evidence was being read.
        if (read(ledgerPath) !== ledgerRaw || read(followPath) !== followRaw || read(reportPath) !== reportRaw ||
            harvestRaw && read(harvestPath) !== harvestRaw) return;
        return { native, originalWorkId: worker.id, files: [
            { path: ledgerPath, sha256: hash(ledgerRaw) }, { path: followPath, sha256: hash(followRaw) },
            { path: reportPath, sha256: hash(reportRaw) }, ...(harvestRaw ? [{ path: harvestPath, sha256: hash(harvestRaw) }] : []),
        ], cleanupVerifiedFromGit: true, capturesVerifiedFromDispositions: true };
    } catch { return; }
}
