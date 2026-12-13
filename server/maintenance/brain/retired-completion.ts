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

/** Separate proof of native completion, never a claim that the retired Office execution is fully known. */
export async function retiredBrainCompletion(store: Store, checkpoint: DailyCheckpoint, run: MaintenanceRun,
    read: (path: string) => string = path => readFileSync(path, 'utf8'), execute: typeof command = command) {
    if (store.project.id !== 'brain' || store.project.repository !== 'JFusco/brain' ||
        !['blocked', 'interrupted'].includes(run.status) || run.retirement?.kind !== 'incomplete-history' ||
        run.retirement.failedNative !== undefined || !run.nativeRunId || run.stage !== 'brain-maintenance') return;
    const workers = (store.state.workLog || []).filter(work => work.requestId === run.id && work.stage === 'brain-maintenance');
    const worker = workers[0];
    if (workers.length !== 1 || !worker.sessionId || !worker.endedAt ||
        !['failed', 'blocked', 'interrupted', 'completed'].includes(worker.status)) return;
    try {
        const root = store.project.repo, ledgerPath = resolve(root, '.state/nightly.json'), ledgerRaw = read(ledgerPath);
        const ledger = JSON.parse(ledgerRaw), native = completion.parse(ledger.completed?.[checkpoint.date]);
        if (ledger.active || native.id !== run.nativeRunId || native.slotDate !== checkpoint.date || native.authorId !== worker.sessionId ||
            !(Date.parse(native.completedAt) >= Date.parse(worker.startedAt) && Date.parse(native.completedAt) <= store.clock.now().getTime())) return;
        const followPath = resolve(root, `.state/nightly/follow-up/${native.id}.json`), followRaw = read(followPath), follow = followup.parse(JSON.parse(followRaw));
        if (follow.runId !== native.id || follow.authorId !== native.authorId || follow.publicationRunId !== native.publicationRunId ||
            follow.cleanup.length !== native.prs.length || native.prs.some(pr => follow.cleanup.filter(item => item.head === pr.headSha).length !== 1)) return;
        const reportPath = resolve(root, `.state/nightly/reports/${native.id}.json`), reportRaw = read(reportPath), report = JSON.parse(reportRaw);
        if (hash(reportRaw) !== native.reportSha256 || report.runId !== native.id || report.outcome !== 'published') return;
        // Read only disposition metadata, never inbox bodies. Every accounted-for capture must already be accepted.
        const harvestPath = resolve(root, '.state/harvest.json'), harvestRaw = follow.captures.length ? read(harvestPath) : '', harvest = harvestRaw ? JSON.parse(harvestRaw) : {};
        for (const capture of follow.captures) {
            const published = native.prs.find(pr => pr.number === capture.pr), disposition = harvest.candidates?.[capture.id]?.disposition;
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
        // Do not accept a ledger or follow-up that changed while remote evidence was being read.
        if (read(ledgerPath) !== ledgerRaw || read(followPath) !== followRaw || read(reportPath) !== reportRaw ||
            harvestRaw && read(harvestPath) !== harvestRaw) return;
        return { native, originalWorkId: worker.id, files: [
            { path: ledgerPath, sha256: hash(ledgerRaw) }, { path: followPath, sha256: hash(followRaw) },
            { path: reportPath, sha256: hash(reportRaw) }, ...(harvestRaw ? [{ path: harvestPath, sha256: hash(harvestRaw) }] : []),
        ], cleanupVerifiedFromGit: true, capturesVerifiedFromDispositions: true };
    } catch { return; }
}
