import { digest } from '../../../server/store/readback-evidence';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Store } from '../../../server/store/store';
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
    const read = (name: string) => JSON.parse(readFileSync(resolve(dir, name + '.json'), 'utf8'));
    const stored = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(claim.id) as { body: string };
    const verifiedAt = store.clock.now().toISOString();
    const proof = digest({ original: source, family: { question, response, answer }, work, claim: JSON.parse(stored.body),
        assignment: read('assignment'), capability: read('capabilities'), identity: read('assignment-identity'),
        provider: read('provider'), result: read('execution-completion').resultSha256, verifiedAt });
    const resolution = { verifiedAt, proof, answerId: answer.id, workerId: work.id };
    return { source, answer, resolution, claim, work, write, seal, status, effect };
}

test('the scheduler verifies a historical read-only answer without replay and reopens it when evidence changes', () => {
    const { source, status, write, resolution } = fixture();
    expect(status()).toBe('blocked');
    source.readOnlyResolution = resolution;
    const before = structuredClone(store.state);
    expect(status()).toBe('terminal');
    expect(store.state).toEqual(before);
    expect(store.db.prepare('SELECT count(*) AS n FROM effects').get()?.n).toBe(0);
    write('capabilities', { name: 'writer', readOnly: false, cutover: 'verified' });
    expect(status()).toBe('blocked');
});

test.each(['other-source', 'different-parent', 'human', 'ticket', 'other-error', 'duplicate-answer', 'uncertain', 'stale', 'writer', 'side-request',
    'missing-claim', 'active', 'different-worker', 'other-effect', 'direct-effect', 'slack', 'tamper', 'duplicate-worker'])('holds %s when reading historical proof', scenario => {
    const { source, answer, resolution, claim, work, write, seal, status, effect } = fixture();
    source.readOnlyResolution = resolution;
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
    if (scenario === 'slack') store.state.slackDeliveries = [{ requestId: source.id } as any];
    if (scenario === 'tamper') write('result', {});
    if (scenario === 'duplicate-worker') store.state.workLog!.push({ ...work, id: 'other' });
    const before = structuredClone(store.state);
    expect(status()).not.toBe('terminal');
    expect(store.state).toEqual(before);
});
