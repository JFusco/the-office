import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { coordination } from '../../../../server/scheduling/coordination';
import { recoverReadOnly } from '../../../../server/conversations/recover-read-only';
import { workKey, type TeamMessage } from '../../../../src/shared';
import { due, latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { stopped } from '../recovery-fixture';

test('restart preserves an interrupted investigation. A missing row is unverified until the owner completes the same job', () => {
    const { store, blocked, commit } = stopped();
    blocked[0].work.kind = 'delivery';
    const job = { id: blocked[0].work.id, key: 'GH-12', status: 'blocked', steps: [] };
    store.state.coordination = { jobs: [job] } as never;
    const read = () => leads(store, blocked, [], () => 'clear');
    const active = reserve(candidates(store, read)[0], commit)!;
    observe(store, [active], read());
    expect(latest(store)[0].state).toBe('working');
    store.finishClaim(active.claim, 'interrupted');
    observe(store, [active], read());
    expect(latest(store)[0].state).toBe('interrupted');
    expect(due(latest(store)[0], read()[0], store.clock.now())).toBe(true);
    for (const [status, expected] of [['blocked','unconfirmed'], ['working','progressing'], ['completed','verified']]) {
        job.status = status;
        observe(store, latest(store), []);
        expect(latest(store)[0].state).toBe(expected);
    }
    record(store, { ...active, state: 'waiting', nextAt: null });
    expect(due(latest(store)[0], read()[0], store.clock.now())).toBe(false);
});

test('checkpoint completion requires the original reciprocal run and its owner receipt', () => {
    const { store, blocked, commit } = stopped('native');
    const run = store.state.maintenance!.runs[0];
    run.checkpointId = 'companion';
    const checkpoint = { id: run.checkpointId, runId: run.id, status: 'blocked' };
    store.state.coordination = { ...coordination(), checkpoints: [checkpoint] as never };
    const read = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, read)[0], commit)!;
    store.finishClaim(entry.claim, 'completed');
    const check = (state: string) => {
        observe(store, latest(store), []);
        expect(latest(store)[0].state).toBe(state);
    };

    run.status = 'completed';
    check('unconfirmed');
    checkpoint.status = 'completed';
    check('unconfirmed');
    const action = 'checkpoint-completion-readback';
    const receipt = { id: 'checkpoint:other:' + run.id, action, target: run.id, verified: true, uncertain: false,
        detail: JSON.stringify({ originalRunId: run.id, prior: { id: checkpoint.id, runId: run.id } }) };
    run.steps.push({ stage: action, result: { outcome: 'passed', receipts: [receipt] } } as never);
    check('unconfirmed');
    receipt.id = 'checkpoint:' + checkpoint.id + ':' + run.id;
    receipt.uncertain = true;
    check('unconfirmed');
    receipt.uncertain = false;
    checkpoint.runId = 'replacement-run';
    check('unconfirmed');
    checkpoint.runId = run.id;
    check('verified');
});

test.each([false, true])('Jira completion learning follows the investigated pilot when replacement is %s', replaced => {
    const { store, blocked, commit } = stopped();
    const ticket = { key: 'ABC-10', runId: 'original', pilot: true, stage: 'qa' };
    store.state.tickets = [ticket] as never;
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: 'ticket:' + ticket.key };
    store.state.knowledge!.enabled = true;
    const follow = (runId: string) => ({ id: 'ticket:' + runId, source: { kind: 'ticket', id: runId },
        key: ticket.key, disposition: 'unresolved' });
    store.state.knowledge!.followups = [follow('original'), follow('replacement')] as never;
    const read = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, read)[0], commit)!;
    store.finishClaim(entry.claim, 'completed');
    record(store, { ...entry, state: 'waiting', finding: 'Original candidate had incomplete QA' });

    if (replaced) {
        ticket.runId = '';
        ticket.pilot = false;
        observe(store, latest(store), []);
        expect(latest(store)[0].state).toBe('unconfirmed');
        ticket.runId = 'replacement';
        ticket.pilot = true;
        expect(read()[0].id).not.toBe(entry.id);
        const next = reserve(candidates(store, read)[0], commit)!;
        expect(next.folder).not.toBe(entry.folder);
        expect(next.finding).toBe('');
        store.finishClaim(next.claim, 'completed');
    }
    ticket.stage = 'complete';
    observe(store, latest(store), []);
    expect(latest(store).find(item => item.id === entry.id)?.state).toBe(replaced ? 'unconfirmed' : 'verified');
    expect((store.state.knowledge!.learningConsumed || []).filter(id => id.startsWith('ticket:original:'))).toHaveLength(replaced ? 0 : 1);
});

test('the original internal report needs a sealed owner answer and loses proof when its Effects become unsettled', () => {
    const { store, blocked, commit } = stopped();
    const source = store.state.messages[0], workRef = blocked[0].work;
    const claim = store.claimWork(workRef, 'scheduler', 'conversation:pm', 'delivery')!;
    const at = claim.claimedAt;
    store.finishClaim(claim.id, 'completed');
    const human = { ...source, id: 'original', requestId: 'original', from: 'human', to: 'it',
        status: 'answered', createdAt: at, body: 'What happened?', error: '', sessionId: 'it' } as const;
    const it = { ...human, id: 'ellis-answer', from: 'it', recipients: ['pm'], body: 'The read timed out.' } as const;
    Object.assign(source, { createdAt: at, sessionId: 'reader',
        body: "Ellis's verified operational report: The read timed out.\nJoe's request: What happened?" });
    const answer = { ...source, id: 'morgan-answer', from: 'pm', status: 'answered', error: '', question: '',
        body: 'The lookup still times out.', receipts: [{ id: 'lookup', action: 'read', target: 'summary', detail: 'timeout', verified: false, uncertain: false }] };
    store.state.messages = [human, it, source, answer] as TeamMessage[];
    const worker = { id: 'report-reader', sessionId: source.sessionId, requestId: source.id, claimId: claim.id, provider: 'codex',
        role: 'pm', lane: 'delivery', ticket: '', stage: 'conversation', status: 'completed', executionStatus: 'completed',
        startedAt: at, endedAt: at };
    store.state.workLog = [worker] as never;
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    mkdirSync(dir, { recursive: true });
    const write = (name: string, body: object) => writeFileSync(resolve(dir, name + '.json'), JSON.stringify(body));
    const { repository, id: projectId, repo } = store.project;
    write('assignment', { id: worker.id, claimId: claim.id, work: workRef, profile: 'reader', stage: worker.stage,
        role: worker.role, lane: worker.lane, scope: { repository, worktree: repo, artifacts: dir } });
    write('assignment-identity', { attemptId: worker.id, requestId: source.id, projectId, threadId: worker.sessionId, repository, role: 'pm' });
    write('provider', { project: projectId, repository, provider: worker.provider, role: 'pm', readOnly: true });
    write('capabilities', { name: 'reader', readOnly: true, cutover: 'verified' });
    const result = { session: worker.sessionId, provider: worker.provider, result: { reply: answer.body, receipts: answer.receipts,
        question: '', notifyRoles: [], handoffProject: '', pickupChange: null, goalChanges: [], slackRequests: [], notes: [], goalReport: null } };
    write('result', result);
    write('execution-completion', { workerId: worker.id, session: worker.sessionId, provider: worker.provider,
        resultSha256: createHash('sha256').update(JSON.stringify(result)).digest('hex') });

    const read = () => leads(store, blocked, [], () => 'unknown');
    const entry = reserve(candidates(store, read)[0], commit)!;
    store.finishClaim(entry.claim, 'completed');
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('unconfirmed');
    expect(recoverReadOnly(store, source.id).state).toBe('verified');
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('verified');
    store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('report-effect', workKey(workRef), 'uncertain', JSON.stringify({ attemptId: worker.id }));
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('unconfirmed');
    expect(store.state.messages).toHaveLength(4);
});

test('a blocked delivery loses its progressing status before the next model turn and keeps the original receipt', () => {
    const { store, blocked, commit } = stopped();
    blocked[0].work.kind = 'delivery';
    const job = { id: blocked[0].work.id, key: 'GH-12', status: 'blocked', steps: [] };
    store.state.coordination = { jobs: [job] } as never;
    const read = () => leads(store, blocked, [], () => 'clear');
    const original = reserve(candidates(store, read)[0], commit)!;
    const intervention = { episode: original.episode, action: 'reconcile' as const, receipt: 'original', revision: 'saved' };
    store.finishClaim(original.claim, 'completed');
    record(store, { ...original, intervention, state: 'waiting' });
    job.status = 'queued';
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('progressing');
    observe(store, latest(store), read());
    expect(latest(store)[0].state).toBe('progressing');
    job.status = 'blocked';
    blocked[0].stage = 'lead-pr';
    const again = leads(store, blocked, [], () => 'owned');
    const [candidate] = candidates(store, () => again);
    const saved = latest(store)[0];
    expect(saved).toMatchObject({ state: 'interrupted', intervention, owner: 'owned', rows: [{ stage: 'lead-pr' }] });
    expect(saved.next).toContain('blocked again');
    expect(candidate.lead.id).toBe(original.id);
    expect(store.activeClaims()).toHaveLength(0);
    const count = () => store.db.prepare('SELECT COUNT(*) AS n FROM investigation_log').get()!.n;
    const before = count();
    observe(store, latest(store), again);
    expect(count()).toBe(before);
    job.status = 'completed';
    observe(store, latest(store), []);
    expect(latest(store)[0]).toMatchObject({ state: 'verified', intervention });
});
