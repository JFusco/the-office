import { afterEach, expect, test } from 'vitest';
import { stoppedAt, stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import type { StoppedCard } from '../../../../src/contracts/stopped-card';
import type { HarnessRequest } from '../../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';

afterEach(cleanupFakes);

test.each(['owned', 'uncertain'])('an admitted planning refusal with %s ownership creates no card or write request', async status => {
    const f = planningFixture();
    f.proposal.findings[0].advisory = false;
    await f.step();
    expect(f.job).toMatchObject({ status: 'blocked', stage: 'implement', stop: { planningReroute: { blocking: 1 } } });
    const { store } = f.delivery, writes = structuredClone(f.state.mutations);
    f.ownership.ownership.status = status;
    expect(stoppedCardEligible(store, f.job)).toBe(false);
    scheduleStoppedCards(store);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(store.state.coordination!.requests ?? []).toHaveLength(0);
    expect(f.state.mutations).toEqual(writes);
});

const STOPPED = '2026-12-09T01:50:11.000Z';
const WITHDRAWN = '2026-12-09T01:51:00.000Z';
const REASON = 'A recovery request owns this ticket';

function releasedDraft() {
    const f = fakeGitHub();
    const job = f.candidate({
        status: 'blocked', stage: 'draft', detail: 'Draft needs a decision.', stop: { kind: 'unclassified', at: STOPPED },
        retry: { attempts: 1, nextAt: '', history: [], exhausted: false, withdrawn: { at: WITHDRAWN, reason: REASON, stop: STOPPED } },
    });
    const previous: StoppedCard = {
        id: 'previous-card', stop: stoppedAt(job), stage: job.stage, reason: job.detail, repository: f.store.project.repository,
        phase: 'released', route: { project: 'project', item: 'issue-card', field: 'status', source: 'progress', block: 'block' },
    };
    job.stoppedCard = previous;
    return { ...f, job, previous };
}

function saveMove({ store, job, previous }: ReturnType<typeof releasedDraft>, move: 'return' | 'block') {
    const key = `stopped-card:${previous.id}:${move}`;
    const { project, item, field, source, block } = previous.route!;
    const option = move === 'return' ? source : block;
    store.putEffect({
        id: `harness:${job.id}:${key}`, work: { kind: 'delivery', id: job.id, projectId: store.project.id }, attemptId: job.id,
        operation: 'github-project-status', target: `${project}:${item}`, authorization: 'office-harness',
        payload: { project, item, field, option }, expectedState: { key }, status: 'verified',
        createdAt: STOPPED, dispatchedAt: STOPPED, verifiedAt: STOPPED, elapsedMs: 0, error: '', receipt: { item, option },
    });
}

test('a withdrawn retry parks a verified returned card once competing work finishes', () => {
    const f = releasedDraft();
    const { store, job, previous } = f;
    saveMove(f, 'return');
    const competing: HarnessRequest = {
        id: 'competing', action: 'reconcile-preparation', key: job.key, head: '', lane: 'delivery',
        status: 'queued', requestedAt: WITHDRAWN, detail: '',
    };
    const requests = store.state.coordination!.requests = [competing];
    scheduleStoppedCards(store);
    expect(job.stoppedCard).toBe(previous);
    expect(requests).toHaveLength(1);

    competing.status = 'completed';
    const claim = store.claimWork({ kind: 'delivery', projectId: store.project.id, id: job.id }, 'fixture', 'draft')!;
    scheduleStoppedCards(store);
    expect(job.stoppedCard).toBe(previous);
    expect(requests).toHaveLength(1);

    store.finishClaim(claim.id, 'completed');
    scheduleStoppedCards(store);
    scheduleStoppedCards(store);
    expect(job.stoppedCard).toMatchObject({ stop: previous.stop, phase: 'pending' });
    expect(job.stoppedCard!.id).not.toBe(previous.id);
    expect(requests).toEqual([competing, expect.objectContaining({
        action: 'reconcile-stopped-card', key: job.key, status: 'queued', head: job.stoppedCard!.id,
    })]);
});

test.each([
    ['the retry has no withdrawal', undefined, 'return', false],
    ['the withdrawal belongs to another stop', '2026-12-09T01:49:00.000Z', 'return', false],
    ['the return was skipped', STOPPED, 'block', false],
    ['a person moved the card', STOPPED, 'return', true],
] as const)('a released card keeps its episode when %s', (_name, withdrawnStop, move, humanMoved) => {
    const f = releasedDraft();
    const { store, job, previous } = f;
    saveMove(f, move);
    if (withdrawnStop) job.retry!.withdrawn!.stop = withdrawnStop;
    else delete job.retry!.withdrawn;
    if (humanMoved) previous.humanMoved = true;
    expect(stoppedCardEligible(store, job)).toBe(true);

    scheduleStoppedCards(store);
    scheduleStoppedCards(store);
    expect(job.stoppedCard).toBe(previous);
    expect(store.state.coordination!.requests).toEqual([]);
});

test.each([true, false])('a stopped job is carded only when the project may run it (runtime-only triage: %s)', runtimeOnly => {
    const { store, candidate } = fakeGitHub();
    const admitted = candidate({ status: 'blocked', stage: 'lead-pr', detail: 'Lead review needs a decision.', stop: { kind: 'unclassified', at: STOPPED }, triageEffect: 'synthetic-triage-effect' });
    const dormant = { ...structuredClone(admitted), id: 'dormant', key: 'GH-6', triageEffect: undefined, admission: { ...admitted.admission!, jobId: 'dormant', key: 'GH-6' } };
    const c = store.state.coordination!;
    c.jobs!.push(dormant);
    if (runtimeOnly) Object.assign(c, { triage: { enabled: true, generation: 1, assignee: 'fixture-owner' }, backgroundActivatedAt: null });
    expect([admitted, dormant].map(job => stoppedCardEligible(store, job))).toEqual([true, true]);

    scheduleStoppedCards(store);
    expect(admitted.stoppedCard).toMatchObject({ phase: 'pending', stage: 'lead-pr' });
    expect(!!dormant.stoppedCard).toBe(!runtimeOnly);
    expect(c.requests!.filter(request => request.action === 'reconcile-stopped-card').map(request => request.key)).toEqual(runtimeOnly ? [admitted.key] : [admitted.key, 'GH-6']);
});
