import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { cleanupFakes } from '../../support/fake-github';
import { originalOwnershipStop } from '../../support/original-ownership-stop';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });
type Case = Awaited<ReturnType<typeof originalOwnershipStop>>;

function sibling({ x }: Case) {
    return x.store.getEffect('harness:' + x.job().id + ':base-board-preflight:' +
        x.job().baseBoardPreflight!.requestId + ':lane:' + x.pr.id)!;
}

const changes: Record<string, (f: Case) => void> = {
    'indexed sibling work key'(f) { f.x.store.db.prepare('UPDATE effects SET work_key=? WHERE id=?').run('other:delivery:job', sibling(f).id); },
    'sibling work subject'(f) { const e = sibling(f); e.work.id = 'another-job'; f.x.store.putEffect(e); },
    'sibling attempt'(f) { const e = sibling(f); e.attemptId = 'another-attempt'; f.x.store.putEffect(e); },
    'sibling project'(f) { const e = sibling(f); e.payload = { ...e.payload as object, project: 'another-project' }; f.x.store.putEffect(e); },
    'sibling target'(f) { const e = sibling(f); e.target += ':unexpected'; f.x.store.putEffect(e); },
    'sibling field'(f) { const e = sibling(f); e.receipt = { ...e.receipt as object, field: 'wrong-field' }; f.x.store.putEffect(e); },
    'sibling mutation echo'(f) { const e = sibling(f); e.receipt = { ...e.receipt as object, mutation: '' }; f.x.store.putEffect(e); },
    'incorrect Block receipt'({ x }) {
        const e = x.store.getEffect('harness:' + x.job().id + ':stopped-card:' + x.job().stoppedCard!.id + ':block')!;
        e.receipt = { ...e.receipt as object, item: x.pr.id }; x.store.putEffect(e);
    },
    'absent request claim'({ x, priorRequest }) {
        x.store.db.prepare('DELETE FROM work_claims WHERE work_key=?').run(x.store.project.id + ':reconciliation:' + priorRequest);
    },
    'delivery claim starts after sibling verification'(f) {
        const { x } = f, claimedAt = new Date(Date.parse(sibling(f).verifiedAt) + 1).toISOString();
        expect(Date.parse(claimedAt)).toBeLessThan(Date.parse(x.job().stop!.at));
        const changed = x.store.db.prepare(`UPDATE work_claims SET body=json_set(body,'$.claimedAt',?)
            WHERE work_key=? AND json_extract(body,'$.endedAt')=?`).run(
            claimedAt, x.store.project.id + ':delivery:' + x.job().id, x.job().stop!.at);
        expect(Number(changed.changes)).toBe(1);
    },
    'two plausible retired delivery claims'({ x }) {
        const key = x.store.project.id + ':delivery:' + x.job().id;
        const row = x.store.db.prepare('SELECT body FROM work_claims WHERE work_key=? ORDER BY rowid DESC LIMIT 1').get(key)!;
        const claim = JSON.parse(String(row.body)); claim.id = 'duplicate-original-claim';
        x.store.db.prepare('INSERT INTO work_claims VALUES(?,?,?,?)').run(claim.id, key, claim.status, JSON.stringify(claim));
    },
    'different ownership failure'({ x }) { x.job().detail = 'Error: Unauthorized'; x.job().stoppedCard!.reason = 'Unauthorized'; },
    'missing PR card'({ x }) { x.f.state.cards.splice(1); },
    'changed issue revision'({ x }) { x.issue.editedAt = '2026-12-02T17:05:00Z'; },
    'changed sibling revision'({ x }) { x.pr.editedAt = '2026-12-02T17:05:00Z'; },
    'incomplete issue history'({ x }) { x.timelineIncomplete(true); },
    'same-second human move away and back'({ x }) {
        const block = x.changes.at(-1)!;
        x.changes.push({ ...block, id: 'human-away', previousStatus: block.status, status: 'Ready' },
            { ...block, id: 'human-back', previousStatus: 'Ready' });
    },
    'wrong Block actor'({ x }) { x.changes.at(-1)!.actor = { login: 'another-user' }; },
    'Block actor differs from the saved writer'({ x }) {
        const effect = x.store.getEffect('harness:' + x.job().id + ':stopped-card:' + x.job().stoppedCard!.id + ':block')!;
        effect.writer!.login = 'office-fixture[bot]';
        x.store.putEffect(effect);
    },
    'source advanced'({ x }) { x.f.state.prs[0].head.sha = '8'.repeat(40); },
    'target advanced'({ x }) { x.advanceTarget(); },
    'dirty candidate'({ x }) { x.f.state.local.dirty = true; },
    'writer already started'({ x }) {
        x.store.state.workLog!.push({ ...x.prior[0], id: 'another-writer', startedAt: x.job().stop!.at, endedAt: x.job().stop!.at });
    },
    'uncertain write'(f) { f.x.store.putEffect({ ...sibling(f), id: 'unsettled', status: 'uncertain', verifiedAt: '' }); },
    'ownership no longer clear'({ x }) { x.owner('uncertain'); },
};

test.each(Object.keys(changes))('%s preserves the exact decision on the original job', async name => {
    const f = await originalOwnershipStop(), { x } = f;
    const original = structuredClone(x.job());
    await x.observe();
    const request = x.request();
    expect(request.action).toBe('reconcile-base-update');
    changes[name](f);
    const mutations = x.f.state.mutations.length;
    await x.execute(request);
    expect(request.status).toBe('blocked');
    x.reopen();
    expect(x.job()).toMatchObject({ id: original.id, stage: 'update-base', status: 'blocked', stop: original.stop,
        steps: original.steps, repairCycle: original.repairCycle, stoppedCard: { id: original.stoppedCard!.id, phase: 'commented' } });
    expect(currentOutbox(x.store).find(item => item.id === 'ticket-job:' + original.id)).toMatchObject({ status: 'open', role: 'pm' });
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(mutations);
});

test.each(['legacy operator', 'saved writer'])('the Block event matches its %s', async kind => {
    const { x, resume } = await originalOwnershipStop();
    const effect = x.store.getEffect('harness:' + x.job().id + ':stopped-card:' + x.job().stoppedCard!.id + ':block')!;
    if (kind === 'legacy operator') delete effect.writer;
    else {
        effect.writer!.login = 'office-fixture[bot]';
        x.changes.at(-1)!.actor = { login: effect.writer!.login };
    }
    x.store.putEffect(effect);
    const request = await resume();
    expect(request.status, request.detail).toBe('completed');
});

test('a refused episode keeps its original request and spent budget after conditions improve', async () => {
    const { x } = await originalOwnershipStop();
    await x.observe();
    const request = x.request();
    x.timelineIncomplete(true);
    await x.execute(request);
    expect(request.status).toBe('blocked');
    x.timelineIncomplete(false);
    x.reopen();
    vi.setSystemTime(new Date('2026-12-04T23:00:00Z'));
    const poll = await x.observe();
    const requests = x.store.state.coordination!.requests!.filter(r => r.boardPreflightId === request.boardPreflightId);
    expect(requests.map(r => r.id)).toEqual([request.id]);
    expect(x.store.state.it!.recoveries[request.boardPreflightId!]).toMatchObject({ requestId: request.id, attempts: 1 });
    expect(poll.followUps).toContainEqual(expect.objectContaining({ owner: 'Morgan' }));
    expect(x.job().status).toBe('blocked');
    expect(x.work).not.toHaveBeenCalled();
});

test.each(['unbound', 'earlier recovery', 'different episode'] as const)(
    '%s request on the same head cannot consume the episode', async kind => {
        const { x, priorRequest } = await originalOwnershipStop();
        await x.observe();
        const request = x.request(), original = structuredClone(x.job());
        if (kind === 'unbound') delete request.boardPreflightId;
        else request.boardPreflightId = kind === 'earlier recovery'
            ? x.store.state.coordination!.requests!.find(r => r.id === priorRequest)!.boardPreflightId : 'another-episode';
        const writes = x.f.state.mutations.length;
        await x.execute(request);
        expect(request.status).toBe('blocked');
        x.reopen();
        expect(x.job()).toMatchObject({ status: 'blocked', stop: original.stop, detail: original.detail, steps: original.steps });
        expect(x.job().baseBoardPreflight?.blockedContinuation).toBeUndefined();
        expect(x.f.state.mutations).toHaveLength(writes);
        expect(x.work).not.toHaveBeenCalled();
    });
