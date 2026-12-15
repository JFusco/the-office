import { realpathSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { investigate } from '../../../../server/overlord/investigation/session';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { latest, observe } from '../../../../server/overlord/investigation/journal';
import { command } from '../../../../server/workers/process';
import { repairSession } from '../../../../server/overlord/repair-session';
import { stopped } from '../recovery-fixture';

test.each([false, true])('the model sees its experiment diagnostic when failure is %s', async failed => {
    const { store, dir: path, blocked, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'unknown'))[0], commit)!;
    const tool = vi.fn<typeof command>(async (_program, args, options) => {
        if (args.includes('rev-parse')) return commit;
        if (args.at(-1) !== 'node reproduce.js') return '';
        if (failed) {
            options?.onOutput?.('stdout', 'wrong units ghp_private');
            options?.onOutput?.('stdout', 'value');
            throw Error('Experiment exited 1');
        }
        return 'wrong units ghp_privatevalue';
    });
    const model = vi.fn<typeof repairSession>(async ({ prompt }) => {
        const revised = prompt.includes('wrong units');
        expect(prompt).not.toContain('ghp_privatevalue');
        if (revised && failed) expect(prompt).toContain('Experiment exited 1');
        return { session: 'receipt', provider: 'codex', model: 'test', effort: 'high', result: {
            command: revised ? '' : 'node reproduce.js', read: '', next: 'Verify the conversion',
            finding: revised ? 'Scale mismatch' : 'Maybe missing data', briefTeam: false, revisitMinutes: 0 } };
    });
    const checkpoint = vi.fn();
    await investigate(store, entry, dir, { repo: dir } as never, () => true, checkpoint, tool, model);
    expect(model).toHaveBeenCalledTimes(2);
    expect(checkpoint).toHaveBeenCalledTimes(2);
    expect(tool.mock.calls.filter(([, args]) => args.at(-1) === 'node reproduce.js')).toHaveLength(1);
    expect(entry.finding).toBe('Scale mismatch');
    expect(entry.session).toBe('receipt');
});

test.each([
    ['feature', 'feature'], ['recovery', 'recovery'], ['investigation', 'investigation'], ['improvement', 'orchestration'],
])('the exact %s guidance, Morgan answer and incident evidence reach the next turn', async (kind, prefix) => {
    const { store, dir: path, incident, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const subject = incident.subjects[0];
    Object.assign(subject, { kind, id: 'match', evidence: 'The isolated source diagnostic' });
    const knowledge = store.state.knowledge!;
    const id = prefix + ':match';
    const follow = { id, handoffId: 'exact-request', nextAction: 'Read the matching Harper guidance' };
    knowledge.followups = [follow, { id: prefix + ':other', nextAction: 'Unrelated Harper guidance', handoffId: 'other-request' }] as never;
    const recovery = { status: 'needs-human', detail: 'Exact recovery diagnostic' };
    const diagnosis = { id: 'match', source: { kind: 'slack' }, status: 'diagnosed', report: { summary: 'Exact IT diagnosis', recommendation: 'Read the field' } };
    store.state.it = { recoveries: { other: { ...recovery, detail: 'Unrelated IT recovery' },
        ...(kind === 'recovery' ? { match: recovery } : {}) }, investigations: [diagnosis] } as never;
    const request = { id: 'exact-request', requestId: 'correlation-id', status: 'queued', from: 'knowledge', to: 'pm',
        receipts: [{ detail: 'Request-only receipt' }] };
    store.state.messages.push(request as never);

    const read = () => leads(store, [], [incident], () => 'unknown');
    const initial = read()[0];
    store.state.messages.push({ ...request, id: 'unrelated-answer', requestId: 'other-request', status: 'answered',
        from: 'pm', body: 'Unrelated PM answer' } as never);
    expect(read()[0].evidence).toBe(initial.evidence);
    const answer = { ...request, id: 'pm-answer', from: 'pm', status: 'answered', body: 'Morgan saw the missing field ghp_hiddenvalue',
        question: 'Can the field be absent?', receipts: [{ detail: 'Exact field read-back receipt' }] };
    store.state.messages.push(answer as never);
    request.status = 'answered';
    const answered = read()[0];
    expect(answered.evidence).not.toBe(initial.evidence);
    answer.question = 'Can the field be empty?';
    expect(read()[0].evidence).not.toBe(answered.evidence);
    const beforeGuidance = read()[0];
    follow.nextAction = 'Read the revised Harper guidance';
    expect(read()[0].evidence).not.toBe(beforeGuidance.evidence);

    const entry = reserve(candidates(store, read)[0], commit)!;
    const execute = vi.fn<typeof command>(async (_program, args) => args.includes('rev-parse') ? commit : '');
    const worker = vi.fn<typeof repairSession>(async ({ prompt }) => {
        for (const expected of ['The isolated source diagnostic', follow.nextAction, 'Morgan saw the missing field',
            answer.question, 'Exact field read-back receipt']) expect(prompt).toContain(expected);
        for (const excluded of ['Unrelated Harper guidance', 'Unrelated PM answer', 'Unrelated IT recovery', 'Request-only receipt', 'ghp_hiddenvalue'])
            expect(prompt).not.toContain(excluded);
        if (kind === 'recovery') expect(prompt).toContain(recovery.detail);
        if (kind === 'investigation') expect(prompt).toContain(diagnosis.report.summary);
        return { session: 'receipt', provider: 'codex', model: 'fixture', effort: 'high', result: {
            command: '', read: '', finding: 'Source still stopped', next: 'Check the original source', briefTeam: false, revisitMinutes: 0 } };
    });
    await investigate(store, entry, dir, { repo: dir } as never, () => true, () => {}, execute, worker);
    expect(worker).toHaveBeenCalledOnce();
    observe(store, [{ ...entry, state: 'waiting' }], []);
    expect(latest(store)[0].state).toBe('unconfirmed');
});

test('the project snapshot uses the recorded Jira candidate while the Office snapshot uses its release', async () => {
    const { store, dir: path, blocked, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const candidateCommit = '3'.repeat(40);
    const ticket = { key: 'ABC-10', runId: 'pilot', commit: candidateCommit };
    store.state.tickets = [ticket] as never;
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: 'ticket:' + ticket.key };
    const read = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, read)[0], commit)!;
    const execute = vi.fn<typeof command>(async (_program, args) => args.includes('rev-parse') ? args[2].slice(0, 40) : '');
    const worker = vi.fn<typeof repairSession>(async ({ prompt }) => {
        expect(prompt).toContain(candidateCommit);
        return { session: 'receipt', provider: 'codex', model: 'fixture', effort: 'high', result: {
            command: '', read: '', finding: '', next: 'Review the candidate', briefTeam: false, revisitMinutes: 0 } };
    });
    await investigate(store, entry, dir, { repo: dir } as never, () => true, () => {}, execute, worker);
    const refs = execute.mock.calls.filter(([, args]) => args.includes('rev-parse')).map(([, args]) => args[2]);
    expect(refs).toEqual([candidateCommit + '^{commit}', commit + '^{commit}']);
    ticket.commit = '4'.repeat(40);
    expect(read()[0].evidence).not.toBe(entry.evidence);
});
