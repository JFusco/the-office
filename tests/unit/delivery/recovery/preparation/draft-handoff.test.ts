import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { fakeGitHub, cleanupFakes } from '../../support/fake-github';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { harnessDraft } from '../../../../../server/delivery/publication/draft-stage';
import { draftCommentOmitted, linkDraftIssue, DRAFT_COMMENT_REFUSAL } from '../../../../../server/delivery/publication/link-draft-issue';
import { draftHandoff } from '../../../../../server/delivery/recovery/preparation/draft-handoff';
import { reconcileDraftHandoff } from '../../../../../server/delivery/recovery/preparation/reconcile-draft-handoff';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import { scheduleStoppedCards, waitingForCard } from '../../../../../server/delivery/stopped-card/schedule';
import { inventoryStartupWait } from '../../../../../server/scheduling/inventory-startup-wait';
import { ITSpecialist } from '../../../../../server/it/it-specialist';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { preparePR } from '../../../../../server/scheduling/operator-commands';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import type { HarnessRequest } from '../../../../../src/shared';

afterEach(cleanupFakes);

async function fixture(refresh = false, deferOwnership = false) {
    const f = fakeGitHub(5, { onDisk: true }), { store, state, delivery } = f;
    const job = f.candidate({ stage: 'draft', admittedAssignees: ['JFusco'] }), root = f.artifactRoot(job);
    state.cards.push({ id: 'pr-card', number: 200, kind: 'PullRequest', status: 'ready' });
    writeFileSync(resolve(root, 'pr.json'), JSON.stringify({ title: 'fix(sources): restore scans', body: '## Summary\nRestores.\n## Linked issue\nCloses #5\n' }));
    await claimedDelivery(store, job, async () => {}); // Retired before PR creation, no recorded read.
    const publicationClaims: string[] = [];
    const publish = () => claimedDelivery(store, job, async () => {
        publicationClaims.push(currentAssignment()!.claim.id);
        const result = await harnessDraft(delivery, job, root);
        job.pr = result.prId;
        job.prUrl = state.prs[0].html_url;
        job.steps.push({ stage: 'draft', result });
        await expect(linkDraftIssue(delivery, job, state.issue, root)).rejects.toThrow(DRAFT_COMMENT_REFUSAL);
    });
    await publish();
    if (refresh) {
        state.local.head = job.head = 'e'.repeat(40);
        job.repairReason = 'conflicts';
        state.prs[0].draft = false;
        await publish();
    }
    job.status = 'blocked';
    job.stop = { kind: 'unclassified', at: store.clock.now().toISOString() };
    job.detail = 'Error: ' + DRAFT_COMMENT_REFUSAL;
    scheduleStoppedCards(store);
    const card = store.state.coordination!.requests!.at(-1)!;
    card.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: card.id }, 'fixture', card.action, 'delivery')!;
    await withAssignment(claim, 'delivery', () => runStoppedCardRequest(delivery, card));
    card.status = 'completed';
    store.finishClaim(claim.id, 'completed');
    expect(draftHandoff(store, job)?.episode).toBe(job.stoppedCard!.id);
    const owner = { project: store.project.id, key: job.key, fresh: true, complete: true, ownership: { status: 'clear' } };
    const sessions = { firstCompleteAt: store.clock.now().toISOString(), forProject: () => owner };
    const it = new ITSpecialist({ sessions, entries: new Map([[store.project.id, { store, engine: f.engine }]]) } as any,
        { report: async () => ({ services: [] }) } as any);
    if (refresh) {
        if (deferOwnership) {
            for (const status of ['owned', 'uncertain', 'unavailable']) {
                owner.ownership.status = status;
                await it.tick(store.clock.now(), true);
                expect(store.state.coordination!.requests!.some(r => r.action === 'reconcile-preparation')).toBe(false);
                expect(store.state.it!.recoveries[draftHandoff(store, job)!.id]).toBeUndefined();
            }
            owner.ownership.status = 'clear';
        }
        await it.tick(store.clock.now(), true);
        await it.tick(store.clock.now(), true);
        expect(store.state.coordination!.requests!.filter(r => r.action === 'reconcile-preparation')).toHaveLength(1);
    }
    const request = enqueueRequest(store, 'reconcile-preparation', job.key, job.stoppedCard!.id);
    const run = async (change?: () => void) => {
        request.status = 'working';
        const recovery = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
        let reads = 0;
        try {
            await withAssignment(recovery, 'delivery', () => reconcileDraftHandoff(delivery, job, request, async () => {
                if (++reads === 2) change?.();
                return owner;
            }));
        } finally { store.finishClaim(recovery.id, 'completed'); }
    };
    return { ...f, job, request, run, owner, it, publicationClaims };
}

test('retains the original claim gap and queues preparation behind a normal card return, without a write', async () => {
    const { job, state, run, request, store, reopen } = await fixture();
    const old = structuredClone(job.steps), calls = state.calls.length;
    await run();
    expect(request).toMatchObject({ status: 'completed', detail: expect.stringContaining('Skipped the draft comment') });
    expect(job).toMatchObject({ status: 'queued', stage: 'prepare-pr' });
    expect(waitingForCard(job)).toBe(true);
    expect(job.steps).toEqual(old);
    expect(draftCommentOmitted(store, job)).toBe(true);
    expect(store.getEffect(`harness:${job.id}:draft-link-comment:${job.pr}`)).toBeUndefined();
    expect(state.calls.slice(calls).filter(c => /--method POST|git push|gh pr create/.test(c))).toEqual([]);
    const reopened = reopen();
    const savedJob = reopened.delivery.jobs.find(candidate => candidate.id === job.id)!;
    expect(draftCommentOmitted(reopened.store, savedJob)).toBe(true);
});

test.each(['ordinary', 'retry', 'ci-repair', 'head', 'branch', 'retarget', 'saved-retry', 'saved-retry-branch'])('a refreshed ready PR preserves independent preparation and readiness on %s', async mode => {
    const { job, state, request, owner, store, engine, execute, delivery } = await fixture(true);
    const before = state.mutations.length;
    const coordinator = { execute, sessionBridge: { refresh: async () => {}, forProject: () => owner } };
    const runRequest = async (request: HarnessRequest, status: HarnessRequest['status'] = 'completed') => {
        const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
        await withAssignment(claim, 'delivery', () => executeRequest(store, engine, coordinator as any, request));
        store.finishClaim(claim.id, 'completed');
        expect(request.status, request.detail).toBe(status);
    };
    const runCard = async () => {
        scheduleStoppedCards(store);
        const card = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card' && r.head === job.stoppedCard?.id)!;
        expect(card?.status).toBe('queued');
        await runRequest(card);
    };
    await runRequest(request);
    expect(job.stage).toBe('prepare-pr');
    expect(state.mutations.slice(before).filter(m => m.method !== 'GET')).toEqual([]);
    await runCard();
    expect(waitingForCard(job)).toBe(false);
    const originalCard = job.stoppedCard!.id;
    store.state.coordination!.merges = { enabled: true, authorizedAt: store.clock.now().toISOString() };
    job.steps.unshift({ stage: 'review', result: { ...job.steps.at(-1)!.result, summary: 'Reviewed', receipts: [], evidence: [] } });
    let workers = 0;
    engine.agents.run = async () => { workers++; throw Error('Unexpected worker'); };
    const savedRetry = mode === 'saved-retry' || mode === 'saved-retry-branch';
    if (savedRetry || ['retry', 'head', 'branch'].includes(mode)) {
        let dependentReads = 0;
        state.fail = (program, args) => program === 'gh' && args[1]?.includes('/pulls?state=open&base=') === true && ++dependentReads === 2;
        await claimedDelivery(store, job, () => delivery.step(job));
        expect(job).toMatchObject({ status: 'blocked', stage: 'prepare-pr' });
        expect(job.steps.at(-1)).toMatchObject({ stage: 'prepare-pr', result: { outcome: 'passed' } });
        state.fail = () => false;
        await runCard();
        expect(job.stoppedCard?.id).not.toBe(originalCard);
        expect(job.stoppedCard).toMatchObject({ stage: 'prepare-pr', phase: 'commented' });
        if (!savedRetry) {
            preparePR.call({ store, state: store.state.coordination } as any, job.key);
            await runCard();
            expect(waitingForCard(job)).toBe(false);
        }
        expect(draftCommentOmitted(store, job)).toBe(true);
    }
    if (mode === 'ci-repair') {
        job.head = state.local.head = state.prs[0].head.sha = 'd'.repeat(40);
        expect(draftCommentOmitted(store, job)).toBe(true);
        expect(() => draftCommentOmitted(store, { ...job, branch: 'other' })).toThrow('no longer matches');
        expect(() => draftCommentOmitted(store, { ...job, pr: job.pr + 1 })).toThrow('no longer matches');
    }
    const candidate = { head: job.head, branch: job.branch, pr: job.pr, prUrl: job.prUrl, worktree: job.worktree };
    const mutations = state.mutations.length;
    if (mode === 'head') state.prs[0].head.sha = 'd'.repeat(40);
    if (mode === 'branch' || mode === 'saved-retry-branch') state.prs[0].head.ref = 'another-branch';
    if (mode === 'retarget') {
        state.prs[0].base.ref = 'another-target';
        state.nativeLinks[job.pr] = false;
        expect(state.prs[0].body).toContain('Closes #5');
    }
    if (savedRetry) {
        const savedSteps = structuredClone(job.steps);
        const reconciliation = enqueueRequest(store, 'reconcile-preparation', job.key);
        expect(reconciliation.head).toBe('');
        await runRequest(reconciliation, mode === 'saved-retry-branch' ? 'blocked' : 'completed');
        expect(job).toMatchObject(candidate);
        if (mode === 'saved-retry-branch') {
            expect(reconciliation.detail).toContain('Published draft changed');
            expect(job.steps).toEqual(savedSteps);
        }
    } else await claimedDelivery(store, job, () => delivery.step(job));
    if (['ordinary', 'retry', 'ci-repair', 'saved-retry'].includes(mode)) expect(job, job.detail).toMatchObject({ status: 'queued', stage: 'lead-pr' });
    else expect(job).toMatchObject({ status: 'blocked', stage: 'prepare-pr', ...candidate });
    expect(workers).toBe(0);
    expect(state.mutations.slice(mutations)).toEqual([]);
});

test('IT spends no attempt on a visible owner and the same queued request waits for new ownership to clear', async () => {
    const { store, request, owner, job } = await fixture(true, true);
    const bridge = { firstCompleteAt: store.clock.now().toISOString(), forProject: () => owner } as any;
    expect(inventoryStartupWait(store, request)?.state).toBe('waiting');
    owner.ownership.status = 'owned';
    expect(inventoryStartupWait(store, request, bridge)?.state).toBe('waiting');
    owner.ownership.status = 'clear';
    owner.fresh = false;
    expect(inventoryStartupWait(store, request, bridge)?.state).toBe('waiting');
    owner.fresh = true;
    expect(inventoryStartupWait(store, request, bridge)).toBeNull();
    expect(store.state.it!.recoveries[draftHandoff(store, job)!.id]).toMatchObject({ attempts: 1, requestId: request.id });
});

test('IT keeps a claimed draft handoff refused by changed ownership spent', async () => {
    const { job, store, request, owner, it, engine, execute } = await fixture(true);
    const original = draftHandoff(store, job)!.id;
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    let reads = 0;
    const coordinator = {
        execute,
        sessionBridge: {
            refresh: async () => {},
            forProject: () => {
                if (++reads === 2) owner.ownership.status = 'owned';
                return owner;
            },
        },
    };
    await withAssignment(claim, 'delivery', () => executeRequest(store, engine, coordinator as any, request));
    store.finishClaim(claim.id, 'completed');
    expect(request).toMatchObject({ status: 'blocked', detail: 'Error: Draft recovery requires clear ownership' });
    expect(owner.ownership.status).toBe('owned');
    expect(draftHandoff(store, job)?.id).toBe(original);
    await it.tick(store.clock.now(), true);
    expect(store.state.coordination!.requests!.filter(r => r.action === 'reconcile-preparation')).toEqual([request]);
    expect(store.state.it!.recoveries[original]).toMatchObject({ status: 'needs-human', attempts: 1, requestId: request.id });
    expect(job).toMatchObject({ stage: 'draft', status: 'blocked', detail: 'Error: ' + DRAFT_COMMENT_REFUSAL });
});

test('IT resolves a superseded draft handoff episode', async () => {
    const { job, store, request, it } = await fixture(true);
    const original = draftHandoff(store, job)!.id;
    expect(store.state.it!.recoveries[original].status).toBe('retrying');
    request.status = 'blocked';
    job.detail = 'A different draft stop';
    job.stop = { kind: 'unclassified', at: new Date(Date.parse(job.stop!.at) + 1000).toISOString() };
    job.stoppedCard = { id: crypto.randomUUID(), stage: 'draft', reason: job.detail,
        repository: store.project.repository, stop: stoppedAt(job), phase: 'pending' };
    expect(draftHandoff(store, job)).toBeUndefined();
    await it.tick(store.clock.now(), true);
    expect(store.state.it!.recoveries[original].status).toBe('resolved');
    expect(store.state.it!.reports.at(-1)!.followUps.some(f => f.id === original)).toBe(false);
});

test('requires a protected original claim for every published draft commit', async () => {
    const { job, store, run, publicationClaims } = await fixture(true);
    expect(store.db.prepare('DELETE FROM work_claims WHERE id=?').run(publicationClaims[0]).changes).toBe(1);
    expect(draftHandoff(store, job)).toBeUndefined();
    await expect(run()).rejects.toThrow('Draft recovery no longer matches the original stop');
    expect(job).toMatchObject({ stage: 'draft', status: 'blocked' });
    expect(draftCommentOmitted(store, job)).toBe(false);
});

test.each(['owner', 'assignee', 'head', 'link', 'issue', 'comment', 'card', 'card-id', 'candidate', 'stop', 'claim', 'effect'])('refuses changed %s without advancing', async mode => {
    const { job, state, run, request, owner, store } = await fixture();
    if (mode === 'head') state.prs[0].head.sha = 'd'.repeat(40);
    if (mode === 'link') state.prs[0].body = 'No issue';
    if (mode === 'issue') state.issue.state = 'closed';
    if (mode === 'assignee') state.issue.assignees = [{ login: 'another-owner' }];
    if (mode === 'comment') state.comments.push({ body: 'Office delivery ' + job.id });
    if (mode === 'card') state.cards[1].status = 'done';
    if (mode === 'card-id') state.cards[1].id = 'replacement-pr-card';
    if (mode === 'candidate') state.local.dirty = true;
    if (mode === 'stop') request.head = 'another';
    if (mode === 'claim') await claimedDelivery(store, job, async () => {});
    const originalPR = store.ticket(job.key).prId;
    const rejection = expect(run(() => {
        if (mode === 'owner') owner.ownership.status = 'uncertain';
        if (mode === 'effect') {
            const create = store.getEffect(`harness:${job.id}:pr-create:${job.head}`)!;
            store.putEffect({ ...create, operation: 'github-issue-comment', id: `harness:${job.id}:draft-link-comment:${job.pr}`, status: 'uncertain' });
        }
    })).rejects;
    if (mode === 'assignee') await rejection.toThrow('Draft issue no longer assigned to its admitted owners');
    else if (mode === 'card-id') await rejection.toThrow('Published draft board membership changed');
    else await rejection.toThrow();
    expect(job).toMatchObject({ status: 'blocked', stage: 'draft' });
    expect(store.ticket(job.key).prId).toBe(originalPR);
    expect(draftCommentOmitted(store, job)).toBe(false);
});
