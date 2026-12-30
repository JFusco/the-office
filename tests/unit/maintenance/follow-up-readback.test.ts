import { afterEach, expect, test, vi } from 'vitest';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Conversations } from '../../../server/conversations/conversations';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { withAssignment } from '../../../server/workers/assignment-context';
import { conversationRecheck } from '../../../src/conversations/recheck';
import type { Engine } from '../../../server/scheduling/engine';
import { markAwaitingRepair } from '../incidents/repair/mark-fixture';
import * as processes from '../../../server/workers/process';
import { cleanup, comment, interrupted } from './follow-up-fixture';

afterEach(cleanup);

test('two confirmed comments and one board update stay bound to the same failed run across repeat checks and restart', async () => {
    const f = await interrupted();
    const error = readFileSync(resolve(f.dir, 'error.json'));
    const log = readFileSync(f.path);
    f.reopen();
    const first = structuredClone(f.current()), worker = structuredClone(f.store.state.workLog);
    for (let i = 1; i <= 2; i++) {
        const { followUpReadback, ...unchanged } = await f.check();
        expect(unchanged).toEqual(first);
        expect(followUpReadback).toMatchObject({ otherCalls: 0, summary: expect.stringContaining('confirmed 3 of 3'),
            receipts: [
                { verified: true, uncertain: false, target: comment(17, f.stamp).html_url },
                { verified: true, uncertain: false, target: comment(18, f.stamp).html_url },
                { verified: true, uncertain: false, action: 'Board status on #19 (In review)' },
            ] });
        expect(f.execute).toHaveBeenCalledTimes(i * 3);
        expect(f.dispatch).toHaveBeenCalledTimes(1);
        expect(f.store.state.workLog).toEqual(worker);
        expect(f.store.state.maintenance).toMatchObject({ lastDaily: '', lastWeekly: '', ledger: '', runs: [{ status: 'blocked', steps: [] }] });
        expect(f.store.db.prepare('SELECT * FROM effects').all()).toHaveLength(0);
        expect(readFileSync(resolve(f.dir, 'error.json'))).toEqual(error);
        expect(readFileSync(f.path)).toEqual(log);
        f.reopen();
    }
    expect(f.execute.mock.calls.every(([, , opts]) => opts?.readOnly && !String(opts.input).includes('mutation'))).toBe(true);
    expect(f.current().followUpReadback?.receipts).toHaveLength(3);
});

test('each known provider object stands alone when another receipt is missing, ambiguous, rejected or differs', async () => {
    const f = await interrupted([17, 18, 20, 'board', 21, 21, 22], rows => {
        rows[10].payload.output[1].text = 'incomplete';
        rows[20].payload.input = 'unknown nested call';
    });
    f.execute.mockRejectedValueOnce(new Error('Refused. Bearer ghp_providersecret'))
        .mockResolvedValueOnce(JSON.stringify(comment(17, f.stamp)));
    const run = await f.check();
    expect(run.followUpReadback?.receipts.map(row => row.verified)).toEqual([false, false, false, true, false, false]);
    expect(run.followUpReadback?.otherCalls).toBe(1);
    expect(run.followUpReadback?.receipts[2].detail).toContain('incomplete or ambiguous');
    expect(f.execute).toHaveBeenCalledTimes(3);
    expect(f.execute.mock.calls.map(([, args]) => args[5])).toEqual([
        'repos/Synthetic/Example/issues/comments/1017', 'repos/Synthetic/Example/issues/comments/1018', '-',
    ]);
    expect(JSON.stringify(run)).not.toContain('providersecret');
    expect(f.dispatch).toHaveBeenCalledTimes(1);
});

test('a historical worker with the sealed log but no projection can be checked without manufacturing a report', async () => {
    const f = await interrupted([17]);
    delete f.current().followUpEvidence;
    f.store.save();
    f.reopen();
    expect(await f.check()).toMatchObject({ status: 'blocked', steps: [], followUpReadback: { receipts: [{ verified: true }] } });
    f.execute.mockResolvedValueOnce(JSON.stringify({ ...comment(17, f.stamp), body: 'Edited' }));
    expect(await f.check()).toMatchObject({ status: 'blocked', steps: [], followUpReadback: { receipts: [{ verified: false, uncertain: true }] } });
    expect(f.dispatch).toHaveBeenCalledTimes(1);
});

test.each(['Blocked by the previous check', '', 'unrelated error'])('a historical check can account for a recorded read-back blocker (%s)', async blocker => {
    const f = await interrupted([17]);
    const run = f.current();
    delete run.followUpEvidence;
    run.steps.push({ role: 'pm', stage: 'maintenance-readback', at: f.stamp, result: {
        outcome: 'blocked', summary: '', ledger: '', receipts: [], candidates: [],
        blocker: blocker === 'unrelated error' ? 'Recorded blocker' : blocker,
    } });
    run.error = blocker || 'Original effects remain uncertain';
    const previous = structuredClone(run);
    const { followUpEvidence, followUpReadback, ...unchanged } = await f.check();
    expect(unchanged).toEqual(previous);
    if (blocker === 'unrelated error') {
        expect(followUpReadback).toMatchObject({ evidenceUnavailable: true, receipts: [] });
        expect(f.execute).not.toHaveBeenCalled();
    } else {
        expect(followUpReadback?.receipts).toMatchObject([{ verified: true }]);
        expect(f.execute.mock.calls.map(([, args]) => args[5])).toEqual(['repos/Synthetic/Example/issues/comments/1017']);
    }
});

test.each(['original rejection', 'different diagnostic', 'different rejection', 'live worker', 'completed claim'])(
    'startup interruption requires its exact disposition and original worker rejection (%s)', async scenario => {
        const f = await interrupted([17]);
        const run = f.current(), checkpointId = 'original-checkpoint';
        delete run.followUpEvidence;
        Object.assign(run, { status: 'working', endedAt: '', error: '', checkpointId });
        f.store.state.coordination!.checkpoints.push({
            id: checkpointId, date: f.stamp.slice(0, 10), dueAt: run.requestedAt, requestedAt: run.requestedAt,
            startedAt: run.startedAt, endedAt: '', status: 'working', runId: run.id, detail: '',
        });
        f.store.finishClaim(f.claim.id, 'running');
        f.store.recover();
        if (scenario === 'different diagnostic') run.error += ' Different diagnostic.';
        if (scenario === 'different rejection') f.store.state.workLog![0].failure!.detail = 'Different worker rejection';
        if (scenario === 'live worker') vi.mocked(processes.processGroupAlive).mockReturnValue(true);
        if (scenario === 'completed claim') f.store.finishClaim(f.claim.id, 'completed');
        f.store.save();
        f.reopen();
        const previous = structuredClone(f.current());
        const checkpoints = structuredClone(f.store.state.coordination!.checkpoints);
        expect(previous.status).toBe('interrupted');
        expect(checkpoints[0].status).toBe('interrupted');
        const { followUpEvidence, followUpReadback, ...unchanged } = await f.check();
        expect(unchanged).toEqual(previous);
        expect(f.store.state.coordination!.checkpoints).toEqual(checkpoints);
        if (scenario === 'original rejection') {
            expect(followUpReadback?.receipts).toMatchObject([{ verified: true }]);
            expect(f.execute.mock.calls.map(([, args]) => args[5])).toEqual(['repos/Synthetic/Example/issues/comments/1017']);
        } else {
            expect(followUpReadback).toMatchObject({ evidenceUnavailable: true, receipts: [] });
            expect(f.execute).not.toHaveBeenCalled();
        }
        expect(f.dispatch).toHaveBeenCalledTimes(1);
    });

test.each(['missing outer call', 'duplicate result with missing completion'])(
    'a mixed inventory checks only the independently bound comment (%s)', async scenario => {
        const f = await interrupted(scenario === 'missing outer call' ? [17, 19] : [17, 18, 19], rows => {
            if (scenario === 'missing outer call') rows.splice(2, 1);
            else {
                rows[7].payload.output[1].text = rows[7].payload.output[1].text.replace('chunk-1', 'chunk-0');
                rows.splice(6, 1);
            }
        });
        f.reopen();
        const readback = (await f.check()).followUpReadback!;
        if (scenario === 'missing outer call') {
            expect(readback.otherCalls).toBe(1);
            expect(readback.summary).toContain('1 other tool call remains unverified');
            expect(readback.receipts.map(row => row.verified)).toEqual([true]);
        } else {
            expect(readback.receipts.map(row => row.verified)).toEqual([false, false, true]);
        }
        expect(f.execute.mock.calls.map(([, args]) => args[5])).toEqual(['repos/Synthetic/Example/issues/comments/1019']);
        expect(f.dispatch).toHaveBeenCalledTimes(1);
    });

test.each(['native log', 'assignment', 'worker', 'effect', 'rejection', 'claim'])('in-flight %s drift invalidates even earlier positive reads', async change => {
    const f = await interrupted();
    f.execute.mockResolvedValueOnce(JSON.stringify(comment(17, f.stamp))).mockImplementationOnce(async () => {
        if (change === 'native log') appendFileSync(f.path, '\n');
        if (change === 'assignment') writeFileSync(resolve(f.dir, 'provider.json'), '{}');
        if (change === 'worker') f.store.state.workLog![0].sessionId = 'foreign';
        if (change === 'rejection') writeFileSync(resolve(f.dir, 'error.json'), '{}');
        if (change === 'claim') f.store.finishClaim(f.claim.id, 'interrupted');
        if (change === 'effect') f.store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('other',
            `${f.store.project.id}:maintenance:${f.current().id}`, 'verified', JSON.stringify({ attemptId: f.current().id }));
        return JSON.stringify(comment(18, f.stamp));
    });
    expect(await f.check()).toMatchObject({ status: 'blocked', followUpReadback: { evidenceUnavailable: true, receipts: [] } });
    expect(f.execute).toHaveBeenCalledTimes(2);
    expect(f.dispatch).toHaveBeenCalledTimes(1);
});

test.each(['paused', 'draining', 'different run', 'reader revoked'])('losing reader ownership (%s) refuses the commit', async change => {
    const f = await interrupted([17]);
    f.execute.mockImplementationOnce(async () => {
        if (change === 'paused') f.store.state.paused = true;
        if (change === 'draining') f.store.state.draining = true;
        if (change === 'different run') f.current().error = 'New stop';
        if (change === 'reader revoked') f.store.finishClaim(f.store.activeClaims()[0].id, 'interrupted');
        return JSON.stringify(comment(17, f.stamp));
    });
    await expect(f.check()).rejects.toThrow('assigned reader');
    expect(f.current().followUpReadback).toBeUndefined();
    expect(f.execute).toHaveBeenCalledTimes(1);
});

test.each([false, true])('Morgan can check the original outbox action with a later completed run present (%s)', async superseded => {
    const f = await interrupted([17, 18]);
    const nextDay = new Date(Date.parse(f.current().requestedAt) + 86400000).toISOString();
    const later = { ...structuredClone(f.current()), id: 'later-run', stage: 'complete', status: 'completed' as const,
        requestedAt: nextDay, startedAt: nextDay, endedAt: nextDay, error: '' };
    delete later.followUpEvidence;
    if (superseded) {
        f.store.state.maintenance!.runs.push(later);
        f.store.save();
        f.reopen();
    }
    const before = structuredClone(f.current());
    const beforeLater = structuredClone(f.store.state.maintenance!.runs[1]);
    const agents = { active: new Map(), followup: vi.fn(), run: vi.fn() };
    const engine = { agents, ctoAgents: { active: new Set() }, busy: false, maintenance: f.maintenance() } as unknown as Engine;
    const chat = new Conversations(f.store, engine, f.store.dataRoot);
    const actionId = 'maintenance:' + f.current().id;
    const state = { ...f.store.state, outbox: currentOutbox(f.store) };
    const topic = { role: 'pm' as const, ticket: '', actionId };
    const offered = conversationRecheck(state, topic);
    expect(offered?.kind).toBe('maintenance');
    const id = crypto.randomUUID();
    chat.enqueue({ ...topic, id, recheckRevision: offered!.revision, body: 'Check the original GitHub changes.', recheck: true });
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'conversation', id }, 'owner', 'conversation:pm')!;
    await withAssignment(claim, 'delivery', () => chat.pump(id));
    const answer = f.store.state.messages.find(m => m.requestId === id && m.from === 'pm');
    expect(answer).toMatchObject({ body: expect.stringContaining('confirmed 2 of 2'), receipts: [{ verified: true }, { verified: true }] });
    expect(currentOutbox(f.store).find(a => a.id === actionId)).toMatchObject({ status: 'open', detail: answer?.body });
    const { followUpReadback, ...unchanged } = f.current();
    expect(unchanged).toEqual(before);
    expect(f.store.state.maintenance!.runs[1]).toEqual(beforeLater);
    expect(f.execute.mock.calls.map(([, args]) => args[5])).toEqual([
        'repos/Synthetic/Example/issues/comments/1017', 'repos/Synthetic/Example/issues/comments/1018',
    ]);
    expect(agents.followup).not.toHaveBeenCalled();
    expect(f.dispatch).toHaveBeenCalledTimes(1);
});

test('the superseded follow-up action respects repair waits and retirement', async () => {
    const f = await interrupted([17]);
    const run = f.current(), actionId = 'maintenance:' + run.id, state = f.store.state;
    const later = { ...run, id: 'later-run', stage: 'complete', status: 'completed' as const,
        requestedAt: new Date(Date.parse(run.requestedAt) + 86400000).toISOString() };
    state.maintenance!.runs.push(later);
    const open = () => currentOutbox(f.store).some(action => action.id === actionId && action.status === 'open');
    expect(open()).toBe(true);
    run.stage = 'source-review';
    expect(open()).toBe(false);
    run.stage = 'follow-up';
    delete state.workLog![0].failure;
    markAwaitingRepair(state, f.store.project.id, { kind: 'maintenance', id: run.id }, run.stage,
        { since: f.stamp, progressAt: f.stamp });
    expect(open()).toBe(false);
    delete state.coordination!.repairWaits;
    expect(open()).toBe(true);
    run.retirement = { kind: 'incomplete-history', at: f.stamp, requestId: 'retire', recordSha256: '', reason: 'Incomplete' };
    expect(open()).toBe(false);
    expect(f.execute).not.toHaveBeenCalled();
});

test('a saved draft and separate uncertain Effect stay unresolved beside a verified native comment', async () => {
    const f = await interrupted([17], (_, dir) => {
        writeFileSync(resolve(dir, 'completed-output.json'), JSON.stringify({
            outcome: 'passed', receipts: [{ id: 'draft', verified: true, target: 'https://example.invalid' }],
        }));
    });
    const run = f.current(), worker = f.store.state.workLog![0];
    f.store.putEffect({
        id: 'unsettled', work: f.claim.work, attemptId: worker.id, operation: 'github-project-status', target: 'another-card',
        authorization: 'office-harness', payload: {}, expectedState: {}, status: 'uncertain',
        createdAt: f.stamp, dispatchedAt: f.stamp, verifiedAt: '', receipt: null, error: 'Response lost', elapsedMs: null,
    });
    const previous = f.store.getEffect('unsettled');
    const result = await f.check();
    expect(result).toMatchObject({ id: run.id, status: 'blocked', steps: [], followUpReadback: { receipts: [{ verified: true }] } });
    expect(result.followUpReadback?.summary).toContain('draft report remains unverified');
    expect(result.followUpReadback?.summary).toContain('separate harness operation still needs verification');
    expect(f.execute).toHaveBeenCalledTimes(1);
    expect(f.store.getEffect('unsettled')).toEqual(previous);
    expect(f.store.db.prepare('SELECT * FROM effects').all()).toHaveLength(1);
});
