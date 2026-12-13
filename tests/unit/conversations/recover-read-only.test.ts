import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { recoverReadOnly } from '../../../server/conversations/recover-read-only';
import { advanceRecovery } from '../../../server/overlord/advance-recovery';
import { recoveryCases } from '../../../server/overlord/recovery-cases';
import { caseHistory } from '../../../server/overlord/recovery-journal';
import { projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Store } from '../../../server/store/store';
import { subjectKey } from '../../../src/contracts/incidents';
import { workKey, type TeamMessage, type WorkTime } from '../../../src/shared';

let root: string, store: Store;
afterEach(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
function fixture() {
    root = mkdtempSync(resolve(tmpdir(), 'office-report-'));
    store = new Store(resolve(root, 'fixture.sqlite'), projectById('brain'), root);
    store.state.coordination = { ...coordination(), enabled: true };
    const id = 'it-report:original', project = store.project;
    const claim = store.claimWork({ projectId: project.id, kind: 'conversation', id }, 'scheduler', 'conversation:pm')!;
    const at = claim.claimedAt;
    store.finishClaim(claim.id, 'completed');
    const question: TeamMessage = { id: 'original', requestId: 'original', status: 'answered', from: 'human', to: 'it',
        createdAt: at, body: 'What happened?', error: '', actionId: '', sessionId: 'it', ticket: '', recheck: false, receipts: [], recipients: [] };
    const response: TeamMessage = { ...question, id: 'response', from: 'it', recipients: ['pm'], body: 'Checking the records.' };
    const source: TeamMessage = { ...question, id, requestId: id, status: 'failed', from: 'it', to: 'pm', sessionId: 'reader',
        error: 'Error: A ticket update could not be verified. Read back the saved session before another instruction; the update will not be replayed.',
        body: "Ellis's verified operational report: Checking the records.\nJoe's request: What happened?" };
    const answer: TeamMessage = { ...source, id: 'answer', status: 'answered', from: 'pm', error: '', body: 'The lookup timed out.', question: '',
        receipts: [{ id: 'get', action: 'read guidance', target: 'lookup', detail: 'timeout', verified: false, uncertain: false }] };
    store.state.messages = [question, response, source, answer];
    const work = { id: 'worker', requestId: id, claimId: claim.id, status: 'completed', sessionId: source.sessionId, role: 'pm',
        provider: 'codex', executionStatus: 'completed', stage: 'conversation', ticket: '', lane: 'delivery', startedAt: at, endedAt: at } as WorkTime;
    store.state.workLog = [work];
    const dir = resolve(root, 'sessions', work.id);
    mkdirSync(dir, { recursive: true });
    const write = (name: string, value: object) => writeFileSync(resolve(dir, name + '.json'), JSON.stringify(value));
    write('assignment', { id: work.id, claimId: claim.id, work: claim.work, stage: work.stage, lane: work.lane, role: 'pm',
        profile: 'reader', scope: { repository: project.repository, worktree: project.repo, artifacts: dir } });
    write('assignment-identity', { projectId: project.id, repository: project.repository, attemptId: work.id, requestId: id, role: 'pm', threadId: 'reader' });
    write('provider', { project: project.id, repository: project.repository, role: 'pm', provider: 'codex', readOnly: true });
    write('capabilities', { name: 'reader', readOnly: true, cutover: 'verified' });
    const seal = (extra = {}) => {
        const saved = { session: work.sessionId, provider: 'codex', result: { reply: answer.body, receipts: answer.receipts, notes: [], pickupChange: null,
            goalChanges: [], goalReport: null, question: '', handoffProject: '', slackRequests: [], notifyRoles: [], ...extra } };
        write('result', saved);
        write('execution-completion', { workerId: work.id, provider: 'codex', session: work.sessionId,
            resultSha256: createHash('sha256').update(JSON.stringify(saved)).digest('hex') });
    };
    seal();
    const status = () => scheduledWork({ store, engine: {} as any, conversations: {} as any }, new Map([[project.id, store]]))
        .find(item => item.work.id === id)!.eligibility.state;
    const effect = (key: string) => store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('effect', key, 'uncertain', JSON.stringify({ attemptId: work.id }));
    return { source, answer, id, claim, work, write, seal, status, effect };
}

test('the sealed PM reader answer reconciles exactly one IT report without replay or a verified lookup', () => {
    const { source, answer, id, status, write } = fixture();
    const original = structuredClone(source), copy = structuredClone(answer);
    expect(status()).toBe('blocked');
    const read = recoverReadOnly(store, id);
    expect(read).toMatchObject({ state: 'verified', proof: expect.stringMatching(/^[a-f0-9]{64}$/) });
    expect(source).toEqual({ ...original, readOnlyResolution: { proof: read.proof, verifiedAt: expect.any(String), workerId: 'worker', answerId: answer.id } });
    expect(answer).toEqual(copy);
    expect(store.state.messages).toHaveLength(4);
    expect(status()).toBe('terminal');
    const revision = store.state.revision;
    expect(recoverReadOnly(store, id)).toEqual(read);
    expect(store.state.revision).toBe(revision);
    expect(store.state.outbox.filter(row => row.status === 'open')).toHaveLength(0);
    expect(store.db.prepare('SELECT count(*) AS n FROM effects').get()?.n).toBe(0);
    write('capabilities', { name: 'writer', readOnly: false, cutover: 'verified' });
    expect(status()).toBe('blocked');
    expect(recoverReadOnly(store, id).state).toBe('held');
});

test('restoring the exact reader artifact reopens a hold without replaying the conversation', async () => {
    const { source, answer, id, work, claim, status } = fixture();
    const artifact = resolve(root, 'sessions', work.id, 'capabilities.json');
    rmSync(artifact);
    const stage = 'conversation:pm';
    const subjects = new Map([[subjectKey(claim.work), { id: 'incident', digest: 'episode', stage }]]);
    const read = () => status() === 'blocked'
        ? recoveryCases(store, [{ work: claim.work, stage, eligibility: { state: 'blocked' } } as never], subjects) : [];
    const reader = vi.fn(recoverReadOnly);
    const wake = () => advanceRecovery(store, 'release', read, { reader, source: vi.fn(), native: vi.fn() });
    const before = read()[0];
    expect(before).toMatchObject({ route: 'reader', id });
    expect(await wake()).toMatchObject([{ state: 'held', key: before.key }]);
    const [held] = caseHistory(store);

    const unrelated = resolve(root, 'sessions', 'unrelated');
    mkdirSync(unrelated);
    writeFileSync(resolve(unrelated, 'capabilities.json'), JSON.stringify({ name: 'reader', readOnly: true, cutover: 'verified' }));
    await wake();
    expect(reader).toHaveBeenCalledTimes(1);
    expect(caseHistory(store)).toEqual([held]);

    const original = structuredClone(source), originalAnswer = structuredClone(answer);
    writeFileSync(artifact, JSON.stringify({ name: 'reader', readOnly: true, cutover: 'verified' }));
    const restored = read()[0];
    expect(restored.key).toBe(before.key);
    expect(restored.evidence).not.toBe(before.evidence);
    expect(await wake()).toMatchObject([{ state: 'verified', key: before.key }]);
    await wake();
    expect(reader).toHaveBeenCalledTimes(2);
    expect(caseHistory(store)).toMatchObject([{ key: before.key, state: 'verified', attempt: 1 }]);
    expect(source).toEqual({ ...original, readOnlyResolution: expect.any(Object) });
    expect(answer).toEqual(originalAnswer);
    expect(store.state.messages).toHaveLength(4);
    expect(store.state.outbox.filter(row => row.status === 'open')).toHaveLength(0);
    expect(store.db.prepare('SELECT count(*) AS n FROM effects').get()?.n).toBe(0);
});

test.each(['other-source', 'different-parent', 'human', 'ticket', 'other-error', 'duplicate-answer', 'uncertain', 'stale', 'writer', 'side-request',
    'missing-claim', 'active', 'different-worker', 'other-effect', 'direct-effect', 'slack', 'tamper', 'duplicate-worker'])('holds %s without a resolution', scenario => {
    const { source, answer, id, claim, work, write, seal, status, effect } = fixture();
    if (scenario === 'other-source') source.requestId = 'elsewhere';
    if (scenario === 'different-parent') store.state.messages[0].body = 'another question';
    if (scenario === 'human') source.from = 'human';
    if (scenario === 'ticket') source.ticket = 'assigned';
    if (scenario === 'other-error') source.error = 'not a lookup failure';
    if (scenario === 'duplicate-answer') store.state.messages.push({ ...answer, id: 'other' });
    if (scenario === 'uncertain') { answer.receipts[0].uncertain = true; seal(); }
    if (scenario === 'stale') answer.body = 'a changed reply';
    if (scenario === 'writer') write('capabilities', { name: 'writer', readOnly: false, cutover: 'verified' });
    if (scenario === 'side-request') seal({ slackRequests: [{}] });
    if (scenario === 'missing-claim') store.db.prepare('DELETE FROM work_claims WHERE id=?').run(claim.id);
    if (scenario === 'active') store.claimWork(claim.work, 'other', 'conversation:pm');
    if (scenario === 'different-worker') write('assignment-identity', { attemptId: 'other' });
    if (scenario === 'other-effect') effect('other');
    if (scenario === 'direct-effect') effect(workKey(claim.work));
    if (scenario === 'slack') store.state.slackDeliveries = [{ requestId: id } as any];
    if (scenario === 'tamper') write('result', {});
    if (scenario === 'duplicate-worker') store.state.workLog!.push({ ...work, id: 'other' });
    const before = structuredClone(store.state);
    expect(recoverReadOnly(store, id).state).toBe('held');
    expect(store.state).toEqual(before);
    expect(status()).not.toBe('terminal');
});

test('failure recording Overlord proof rolls back the message disposition and events', () => {
    const { id, source, status } = fixture(), before = structuredClone(store.state);
    expect(() => recoverReadOnly(store, id, result => {
        expect(store.db.isTransaction).toBe(true);
        expect(source.readOnlyResolution?.proof).toBe(result.proof);
        expect(result.state).toBe('verified');
        store.emit('synthetic', 'synthetic', 'pm');
        throw Error('journal failed');
    })).toThrow('journal failed');
    expect(store.state).toEqual(before);
    expect(status()).toBe('blocked');
});
