import type { FixtureIdentity } from '../../support/marker-publication';
import { randomUUID } from 'node:crypto';
import { vi } from 'vitest';
import { markedPublication } from '../../support/marker-publication';
import { REPOSITORY } from '../../support/fake-github';
import { saveEffect } from '../../support/marker-records';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { resumeUnsentDraft } from '../../../../../server/delivery/recovery/unsent-draft/resume';
import * as identity from '../../../../../server/office/release-identity';
import type { StageResult, WorkTime } from '../../../../../src/shared';

export async function stoppedDraft(sourceLane = 'review', options: { onDisk?: boolean; identity?: FixtureIdentity } = {}) {
    const f = markedPublication(options), { job, store } = f;
    const published = f.commit({ 'README.md': 'already on branch\n' }, 'docs: shipped [skip release]');
    f.git(['checkout', '-q', 'main']);
    const target = f.commit({ 'wiki/main.md': 'target\n' }, 'docs: target [skip release]');
    f.git(['checkout', '-q', job.branch]);
    f.git(['merge', '-q', '--no-ff', '-m', 'chore: update base', target]);
    f.at(f.git(['rev-parse', 'HEAD']).trim());
    const repo = { full_name: REPOSITORY };
    f.state.prs.push({ number: 192, state: 'open', draft: false, html_url: `https://github.com/${REPOSITORY}/pull/192`,
        body: 'Closes #' + job.key.slice(3), base: { ref: 'main', sha: f.base, repo }, head: { ref: job.branch, sha: published, repo } });
    f.state.remote[job.branch] = published; f.state.targetTip = target;
    Object.assign(job, { status: 'blocked', stage: 'draft', existingPR: true, repairReason: 'conflicts', pr: 192 });
    job.approach = { plan: 'none', review: 'none', validation: 'developer-checks', checks: ['pnpm test'], reason: 'Previously verified conflict update' };
    const at = store.clock.now().toISOString();
    job.stop = { kind: 'release-marker', at, releaseMarker: { disposition: 'refusal', reason: 'indeterminate', paths: [], inventoryPaths: [],
        diagnostic: 'incomplete coverage: the remote refs moved after they were observed; nothing was pushed' } };
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'fixture', 'update-base', 'delivery')!;
    store.finishClaim(claim.id, 'completed');
    const worker = randomUUID();
    (store.state.workLog ??= []).push({ id: worker, requestId: job.id, stage: 'github-update-base', ticket: job.key, role: 'developer',
        status: 'completed', executionStatus: 'completed', claimId: claim.id, endedAt: at } as WorkTime);
    job.steps.push({ stage: 'update-base', result: { commit: job.head, branch: job.branch, worktree: job.worktree, prId: 192, outcome: 'passed',
        receipts: [{ id: 'draft-pr', action: 'github-pr-publish', target: 'PR 192', verified: true, uncertain: false, detail: 'older head' }], findings: [] } as unknown as StageResult });
    saveEffect(store, job, `harness:${job.id}:push:${published}`, 'git-push', 'verified', at);
    f.state.cards[0].status = sourceLane;
    async function reconcileCard() {
        scheduleStoppedCards(store);
        const request = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card' && r.status === 'queued')!;
        request.status = 'working';
        const assignment = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'test', request.action, 'delivery')!;
        try {
            await withAssignment(assignment, 'delivery', () => runStoppedCardRequest(f.delivery, request)); request.status = 'completed';
        } finally { store.finishClaim(assignment.id, 'completed'); store.save(); }
    }
    await reconcileCard();
    const release = { status: 'verified', commit: '9'.repeat(40), hash: 'a'.repeat(64), operation: 'test', manifestDigest: 'd'.repeat(64), activatedAt: at } as const;
    vi.spyOn(identity, 'releaseIdentity').mockReturnValue(release);
    const input = { job: job.id, stop: job.stoppedCard!.id, at, worker, head: job.head, pr: 192, published, target, snapshot: f.base, release: release.commit };
    const admit = (current = store) => resumeUnsentDraft(current, job.key, input, f.execute, () => release);
    return { ...f, input, admit, reconcileCard };
}
