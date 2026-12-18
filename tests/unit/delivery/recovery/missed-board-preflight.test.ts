import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { assertAutomationEffects } from '../../../../server/delivery/readiness/automation-effects';
import { afterEach, expect, test, vi } from 'vitest';
import { stopped } from '../support/later-board-preflight';
import { BASE, HEAD, cleanupFakes } from '../support/fake-github';
import { missed } from '../support/missed-board';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { requireMissedProof } from '../../../../server/delivery/recovery/missed-board-settlement';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

test('the explicit operator request settles one missed issue move and preserves both cards across restart', async () => {
    const { x, job, effect, row, admit } = await missed();
    const request = admit();
    expect(admit().id).toBe(request.id);
    await x.execute();
    expect(x.request().detail).toMatch(/never landed/);
    expect(job.status).toBe('queued');
    expect(job.stoppedCard?.phase).toBe('released');
    expect(job.baseBoardPreflight?.missed?.update).toEqual(row);
    expect(x.store.getEffect(effect.id)).toMatchObject({ status: 'rejected', notLandedAt: expect.any(String) });
    expect(x.work).not.toHaveBeenCalled();
    x.reopen();
    await x.runStage();
    expect(x.work).toHaveBeenCalledTimes(1);
    expect(x.f.state.mutations).toHaveLength(1);
});

test.each(['later event','incomplete history','changed head','owner','target','dirty','new revision','drift','duplicate event','empty event','event time drift'] as const)(
    '%s withholds settlement and dispatch', async problem => {
        const { x, job, admit, events, effect } = await missed();
        admit();
        if (problem === 'later event') events[0].push({ ...events[0][0], id: 'later' });
        if (problem === 'incomplete history') x.timelineIncomplete(true);
        if (problem === 'changed head') x.f.state.prs[0].head.sha = BASE;
        if (problem === 'owner') x.owner('owned');
        if (problem === 'target') x.advanceTarget();
        if (problem === 'dirty') x.f.state.local.dirty = true;
        if (problem === 'new revision') x.pr.editedAt = stopped;
        if (problem === 'drift') x.afterRead(query => { if (query.includes('timelineItems')) x.issue.status = 'ready'; });
        if (problem === 'duplicate event') events[1][0].id = events[0][0].id;
        if (problem === 'empty event') events[0][0].id = ' ';
        if (problem === 'event time drift') x.afterRead(query => {
            if (query.includes('timelineItems') && query.includes('issue(number:')) events[0][0].createdAt = '2026-12-01T15:00:03Z';
        });
        await x.execute();
        expect(x.request().status).toBe('blocked');
        expect(job.status).toBe('blocked');
        expect(job.stoppedCard?.phase).toBe('pending');
        expect(x.store.getEffect(effect.id)).toEqual(effect);
        expect(x.f.state.mutations).toHaveLength(1);
    });

test.each(['confirmed', 'no receipt', 'no original move', 'conflicting update'] as const)('read-only Status confirmations require the original write: %s', async mode => {
    const { x, job, row, effect, admit } = await missed();
    const updates = job.boardUpdates!;
    const issue = updates.find(u => u.item === x.issue.id && u.target === 'In review')!;
    const pull = updates.find(u => u.item === x.pr.id && u.target === 'Block')!;
    const at = '2026-12-01T15:01:00Z';
    updates.pop();
    if (mode === 'no original move') updates.splice(updates.indexOf(issue), 1);
    if (mode === 'conflicting update') updates.push({ ...issue, target: 'Ready', option: 'ready', at, detail: 'Ready already verified.' });
    updates.push({ ...issue, at, detail: 'In review lane already verified.' },
        { ...issue, at: '2026-12-01T15:02:00Z', detail: 'In review already verified.' },
        { ...pull, at, detail: 'Block already verified.' }, row);
    if (mode === 'no receipt') {
        const prior = x.store.getEffect('harness:' + job.id + ':park:prior:lane:' + x.issue.id)!;
        x.store.putEffect({ ...prior, receipt: null });
    }
    await x.execute(admit());
    if (mode === 'confirmed') {
        expect(job.status).toBe('queued');
        await x.runStage();
        expect(x.work).toHaveBeenCalledTimes(1);
    } else {
        expect(x.request().status).toBe('blocked');
        expect(job.stoppedCard?.phase).toBe('pending');
        expect(x.store.getEffect(effect.id)).toEqual(effect);
        expect(x.work).not.toHaveBeenCalled();
    }
    expect(x.f.state.mutations).toHaveLength(1);
});

test('an ordinary read cannot gain operator authority or release the failed dispatch', async () => {
    const { x, admit, effect } = await missed();
    await x.observe();
    expect(admit).toThrow(/Another request/);
    await x.execute();
    expect(x.request().status).toBe('blocked');
    expect(x.store.getEffect(effect.id)).toEqual(effect);
});

test('a queued operator request excludes a competing stopped-card retry only while it owns the exact move', async () => {
    const { x, admit, selection } = await missed();
    const target = selection.target;
    selection.target = 'malformed';
    expect(admit).toThrow();
    selection.target = target;
    const r = admit();
    scheduleStoppedCards(x.store);
    expect(x.store.state.coordination!.requests).toHaveLength(1);
    r.status = 'blocked';
    scheduleStoppedCards(x.store);
    expect(x.request().action).toBe('reconcile-stopped-card');
});

test.each(['unchanged', 'moved', 'proof lost', 'missed proof lost during target read'] as const)('the checked writer is bound to the canonical target, %s', async change => {
    const { x, admit, effect } = await missed();
    admit();
    await x.execute();
    const commit = '6'.repeat(40), original = structuredClone(x.job());
    const path = resolve(x.f.artifactRoot(x.job()), 'checks.log');
    writeFileSync(path, 'passed');
    let lostMissedProof = false;
    x.work.mockImplementation(async () => {
        if (change === 'moved') x.advanceTarget();
        if (change === 'proof lost') delete x.job().baseBoardPreflight;
        if (change === 'missed proof lost during target read') x.afterRead((_query, target) => {
            if (target.includes('/git/ref/heads/')) {
                delete x.job().baseBoardPreflight!.missed;
                lostMissedProof = true;
            }
        });
        x.f.state.local.head = commit;
        return { ...original.steps.at(-1)!.result, commit, outcome: 'passed',
            evidence: [{ kind: 'checks', id: 'candidate', commit, path, environment: 'fixture',
                summary: 'passed', url: '', observedAt: stopped }] };
    });
    await x.runStage();
    x.reopen();
    const readiness = () => assertAutomationEffects(x.store, x.job());
    expect(x.work).toHaveBeenCalledTimes(1);
    expect(x.f.state.mutations).toHaveLength(1);
    if (change !== 'unchanged') {
        expect(x.job()).toMatchObject({ status: 'blocked', head: HEAD });
        expect(x.job().baseBoardPreflight?.acceptedHead).toBeUndefined();
        expect(x.job().stage).toBe('update-base');
        if (change === 'missed proof lost during target read') expect(lostMissedProof).toBe(true);
        expect(readiness).toThrow();
        return;
    }
    expect(x.job()).toMatchObject({ status: 'queued', head: commit, stage: 'draft', baseBoardPreflight: { acceptedHead: commit } });
    expect(readiness).not.toThrow();
    const saved = x.store.getEffect(effect.id)!;
    x.store.putEffect({ ...saved, error: 'changed' });
    expect(readiness).toThrow(/Unresolved/);
    x.store.putEffect(saved);
    x.store.putEffect({ ...saved, id: 'unrelated' });
    expect(readiness).toThrow(/Unresolved/);
});

test.each(['changed status','lost proof','new owner','changed event time'] as const)('the writer remains stopped after %s', async change => {
    const { x, admit, events } = await missed();
    admit();
    await x.execute();
    if (change === 'changed status') x.issue.status = 'ready';
    if (change === 'lost proof') delete x.job().baseBoardPreflight;
    if (change === 'new owner') x.owner('owned');
    if (change === 'changed event time') events[0][0].createdAt = '2026-12-01T15:00:03Z';
    await x.runStage();
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(1);
});

test.each(['same delivery', 'other delivery', 'other field'] as const)('an unsettled Effect appearing at final writer observation blocks reservation: %s', async owner => {
    const { x, job, effect, admit } = await missed();
    const request = admit();
    await x.execute(request);
    const competing = {
        ...effect, id: 'competing-status',
        ...(owner === 'other delivery' ? { work: { ...effect.work, id: 'other-job' }, attemptId: 'other-job' } : {}),
        ...(owner === 'other field' ? { target: 'project:unrelated-card' } : {}),
    };
    let reads = 0;
    x.afterRead(query => {
        if (query.includes('timelineItems') && query.includes('issue(number:') && ++reads === 2)
            x.store.putEffect(competing);
    });
    await x.runStage();
    expect(reads).toBe(2);
    expect(request.boardMissSettlement!.writer).toBeUndefined();
    expect(job.status).toBe('blocked');
    expect(x.store.getEffect(competing.id)).toEqual(competing);
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(1);
});

test.each(['effect', 'preflight'] as const)('a stale %s is refused before admission and again before settlement', async field => {
    const { x, job, effect, selection, admit } = await missed();
    const saved = selection[field];
    selection[field] += '-other';
    expect(admit).toThrow();
    expect(x.store.state.coordination!.requests ?? []).toHaveLength(0);
    selection[field] = saved;
    const request = admit();
    request.boardMiss![field] += '-other';
    await x.execute(request);
    expect(request.status).toBe('blocked');
    expect(job.stoppedCard?.phase).toBe('pending');
    expect(x.store.getEffect(effect.id)).toEqual(effect);
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(1);
});

test.each(['interrupted', 'active', 'missing', 'mismatched'] as const)('reopen after settlement with %s reader', async state => {
    const { x, admit } = await missed();
    const id = await x.execute(admit(), true);
    expect(x.job().baseBoardPreflight?.missed?.claim).toBe(id);
    x.reopen();
    if (state !== 'active') x.store.recover();
    if (state === 'missing') x.store.db.prepare('delete from work_claims where id=?').run(id);
    if (state === 'mismatched') x.store.db.prepare("update work_claims set body=json_set(body,'$.stage','other') where id=?").run(id);
    await x.runStage();
    expect(x.work).toHaveBeenCalledTimes(state === 'interrupted' ? 1 : 0);
    expect(!!x.request().boardMissSettlement?.writer).toBe(state === 'interrupted');
    expect(x.f.state.mutations).toHaveLength(1);
});

test.each(['reader', 'writer'] as const)('another queued operation at the %s boundary blocks continuation', async phase => {
    const { x, job, effect, admit } = await missed();
    const request = admit();
    if (phase === 'writer') await x.execute(request);
    x.afterRead(query => {
        if (query.includes('timelineItems')) enqueueRequest(x.store, 'repair-pr-conflicts', job.key, job.head);
    });
    if (phase === 'reader') {
        await x.execute(request);
        expect(request.status).toBe('blocked');
        expect(x.store.getEffect(effect.id)).toEqual(effect);
        expect(job.stoppedCard?.phase).toBe('pending');
    } else {
        await x.runStage();
        expect(request.boardMissSettlement!.writer).toBeUndefined();
    }
    expect(x.store.state.coordination!.requests!.some(r => r.action === 'repair-pr-conflicts')).toBe(true);
    expect(x.work).not.toHaveBeenCalled();
    expect(x.f.state.mutations).toHaveLength(1);
});

test('the proof belongs to the original job, not a replacement with the same head', async () => {
    const { x, job, admit } = await missed();
    await x.execute(admit());
    expect(() => requireMissedProof(x.store, { ...job, id: 'replacement', baseBoardPreflight: undefined })).not.toThrow();
});

test.each(['verified','unrelated','contradiction'] as const)('live target ahead of advertised base with %s comparison', async mode => {
    const { x, job, selection, effect, admit } = await missed();
    selection.target = x.laggingBase(mode);
    expect(selection.target).not.toBe(x.f.state.prs[0].base.sha);
    await x.execute(admit());
    if (mode === 'verified') {
        expect(job.baseBoardPreflight?.target).toBe(selection.target);
        await x.runStage();
        expect(x.work).toHaveBeenCalledTimes(1);
    } else {
        expect(x.request().status).toBe('blocked');
        expect(x.store.getEffect(effect.id)).toEqual(effect);
        expect(x.work).not.toHaveBeenCalled();
    }
    expect(x.f.state.mutations).toHaveLength(1);
});
