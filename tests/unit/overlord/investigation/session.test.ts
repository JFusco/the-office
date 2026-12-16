import { appendFileSync, realpathSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { investigate } from '../../../../server/overlord/investigation/session';
import { candidates, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { savedEvidence } from '../../../../server/overlord/investigation/saved-evidence';
import { command } from '../../../../server/workers/process';
import { repairSession } from '../../../../server/overlord/repair-session';
import { stopped } from '../recovery-fixture';

vi.mock('node:fs', { spy: true });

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
    expect(checkpoint).toHaveBeenCalledTimes(3); // request, result and final answer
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

test.each([false, true])('the first prompt and reopened log show the same HEAD snapshot when unavailable is %s', async unavailable => {
    const { store, dir: path, blocked, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'clear'))[0], commit)!;
    const projectCommit = '6'.repeat(40);
    const execute = vi.fn<typeof command>(async (_, args) => {
        if (!args.includes('rev-parse')) return '';
        if (args[2] !== 'HEAD^{commit}') return commit;
        if (unavailable) throw Error('Snapshot unavailable');
        return projectCommit;
    });
    const worker = vi.fn<typeof repairSession>(async ({ prompt }) => {
        const summary = JSON.parse(prompt.split('\n')[2]);
        expect(summary.snapshots).toEqual([
            unavailable ? { name: 'project', ref: 'HEAD', unavailable: true } : { name: 'project', commit: projectCommit },
            { name: 'office', commit },
        ]);
        return { session: 'receipt', provider: 'codex', model: 'fixture', effort: 'high', result: {
            command: '', read: '', finding: '', next: 'Review the source evidence', briefTeam: false, revisitMinutes: 0 } };
    });
    await investigate(store, entry, dir, { repo: dir } as never, () => true, () => {}, execute, worker);
    expect(execute.mock.calls.filter(([, args]) => args.includes('rev-parse')).map(([, args]) => args[2]))
        .toEqual(['HEAD^{commit}', commit + '^{commit}']);
    const snapshotCalls = execute.mock.calls.length;
    await investigate(store, entry, dir, { repo: dir } as never, () => true, () => {}, execute, worker);
    expect(worker).toHaveBeenCalledTimes(2);
    expect(execute).toHaveBeenCalledTimes(snapshotCalls);
});

test.each(['requested', 'completed'])('a fresh claim reconciles a command interrupted at %s without replay', async status => {
    const { store, dir: path, blocked, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const read = () => leads(store, blocked, [], () => 'clear');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    const script = 'node write-local-report.js';
    const large = 'Start of private output ghp_supersecret ' + 'A'.repeat(32000) + ' final observation';
    const execute = vi.fn<typeof command>(async (_, args) =>
        args.includes('rev-parse') ? commit : args.at(-1) === script ? large : '');
    const answer = (command = '', read = '') => ({ session: 'receipt', provider: 'codex' as const, model: 'test',
        effort: 'high', result: { command, read, finding: 'Inspect evidence', next: 'Read back the report',
            briefTeam: false, revisitMinutes: 0 } });
    const worker = vi.fn<typeof repairSession>(async () => answer(script));
    await expect(runInvestigation(candidate, entry, () => true, (current, checkpoint) =>
        investigate(store, entry, dir, { repo: dir } as never, current, () => {
            checkpoint();
            if (entry.turn?.tools.command?.status === status) throw Error('Lost worker');
        }, execute, worker))).rejects.toThrow('Lost worker');
    const last = latest(store)[0];
    expect(last.state).toBe('interrupted');
    expect(last.turn?.tools.command?.status).toBe(status);
    expect(store.activeClaims()).toHaveLength(0);
    vi.spyOn(store.clock, 'now').mockReturnValue(new Date(last.nextAt!));
    const retry = candidates(store, read)[0], fresh = reserve(retry, commit)!;
    expect(fresh.claim).not.toBe(entry.claim);
    const resumed = vi.fn<typeof repairSession>(async ({ prompt }) => {
        const rows = prompt.split('\n').slice(1).map(line => JSON.parse(line));
        expect(prompt).not.toContain('ghp_supersecret');
        expect(prompt).toContain(script);
        if (status === 'requested') {
            expect(rows[1].missing).toEqual([{ id: last.turn!.id, unknown: ['command'] }]);
            expect(prompt).not.toContain('private output');
        } else if (rows.at(-1).page) {
            expect(rows.at(-1).page.text).toContain('final observation');
            expect(rows.at(-1).page.next).toBeNull();
        } else {
            expect(rows[1].missing).toEqual([]);
            const saved = rows[2].results[0].output.saved;
            expect(saved).toBe(last.turn!.tools.command!.result);
            expect(prompt).not.toContain('final observation');
            return answer('', saved.replace(/:0$/, ':31200'));
        }
        return answer();
    });
    await runInvestigation(retry, fresh, () => true, (current, checkpoint) =>
        investigate(store, fresh, dir, { repo: dir } as never, current, checkpoint, execute, resumed));
    expect(resumed).toHaveBeenCalledTimes(status === 'requested' ? 1 : 2);
    expect(execute.mock.calls.filter(([, args]) => args.at(-1) === script)).toHaveLength(status === 'requested' ? 0 : 1);
    const log = readFileSync(join(dir, 'overlord', 'investigations', entry.folder, 'turns.jsonl'), 'utf8');
    expect(log.match(/final observation/g) || []).toHaveLength(status === 'requested' ? 0 : 1);
    expect(log).not.toContain('ghp_supersecret');
    expect(store.db.prepare('SELECT * FROM effects').all()).toEqual([]);
});

test('an ended claim cannot open the log or run a worker even with unchanged evidence', async () => {
    const { store, dir, blocked, commit } = stopped();
    const entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'unknown'))[0], commit)!;
    store.finishClaim(entry.claim, 'interrupted');
    const execute = vi.fn<typeof command>(), worker = vi.fn<typeof repairSession>();
    await expect(investigate(store, entry, realpathSync(dir), {} as never, () => true, vi.fn(), execute, worker))
        .rejects.toThrow('Case changed');
    expect(execute).not.toHaveBeenCalled();
    expect(worker).not.toHaveBeenCalled();
});

test.each(['before append', 'torn append', 'before journal', 'changed evidence'])(
    'a fresh claim reconciles a command that already executed before interruption at %s', async boundary => {
        const { store, dir: path, blocked, commit } = stopped();
        const dir = realpathSync(path);
        mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
        let owner = 'clear';
        const read = () => leads(store, blocked, [], () => owner);
        const entry = reserve(candidates(store, read)[0], commit)!;
        const folder = join(dir, 'overlord', 'investigations', entry.folder);
        const history = join(folder, 'turns.jsonl');
        const script = 'node write-report.js ' + 'x'.repeat(1800);
        const output = 'Completed output ' + 'A'.repeat(32000) + ' final proof';
        const completed = boundary === 'before journal';
        const changed = boundary === 'changed evidence';
        const { appendFileSync: append } = await vi.importActual<typeof import('node:fs')>('node:fs');
        const appends = vi.mocked(appendFileSync).mockImplementation((path, bytes, options) => {
            if (!completed && JSON.parse(String(bytes)).note?.kind === 'result') {
                if (boundary === 'torn append') append(path, String(bytes).slice(0, 16000), options);
                throw Error('Power loss');
            }
            append(path, bytes, options);
        });
        const execute = vi.fn<typeof command>(async (_, args) =>
            args.includes('rev-parse') ? commit : args.at(-1) === script ? output : '');
        const answer = (command = '', read = '') => ({ session: 'receipt', provider: 'codex' as const, model: 'test',
            effort: 'high', result: { command, read, finding: 'Inspect evidence', next: 'Read back the report',
                briefTeam: false, revisitMinutes: 0 } });
        const worker = vi.fn<typeof repairSession>(async () => answer(script));
        try {
            // Reopen from the last durable journal record, as a process death would.
            await expect(investigate(store, entry, dir, { repo: dir } as never, () => true, () => {
                if (completed && entry.turn?.tools.command?.status === 'completed') throw Error('Power loss');
                record(store, entry);
            }, execute, worker)).rejects.toThrow('Power loss');
        } finally { appends.mockReset(); }
        const last = latest(store)[0];
        expect(last.turn?.tools.command?.status).toBe('requested');
        expect(execute.mock.calls.filter(([, args]) => args.at(-1) === script)).toHaveLength(1);
        const interruptedBytes = readFileSync(history, 'utf8');
        if (boundary === 'torn append') expect(interruptedBytes.endsWith('\n')).toBe(false);
        if (completed) expect(interruptedBytes).toContain('final proof');

        // Generate enough subsequent turns to age this operation out of the prompt.
        if (boundary === 'before append' || completed) {
            const log = savedEvidence(folder, dir, store.project.repository, last);
            try {
                for (let id = 0; id < 32; id++) {
                    log.save({ kind: 'request', id, command: 'inspect later evidence' });
                    log.save({ kind: 'result', id, tool: 'command', output: 'B'.repeat(1100) });
                }
            } finally { log.close(); }
        }
        if (changed) owner = 'held';
        store.finishClaim(entry.claim, 'interrupted');
        const retry = candidates(store, read)[0], fresh = reserve(retry, commit)!;
        expect(fresh.claim).not.toBe(entry.claim);
        expect(fresh.folder).toBe(entry.folder);
        expect(fresh.evidence === entry.evidence).toBe(!changed);
        let resultRef = '';
        const resumed = vi.fn<typeof repairSession>(async ({ prompt }) => {
            const [, , summary, ...turns] = prompt.split('\n').map((line, i) => i ? JSON.parse(line) : line);
            expect(summary.snapshots).toEqual([
                { name: 'project', commit }, { name: 'office', commit },
            ]);
            const unknown = [{ id: last.turn!.id, unknown: ['command'] }];
            if (changed) {
                expect(summary.priorMissing).toEqual(unknown);
                expect(summary.missing).toEqual([]);
                expect(summary.missingRequests).toBeUndefined();
                const staleRead = turns.at(-1)?.results?.[0];
                if (staleRead) {
                    expect(staleRead.error).toBe('Read unavailable');
                    return answer();
                }
                return answer('', last.turn!.request);
            }
            expect(summary.missing).toEqual(completed ? [] : unknown);
            const page = turns.at(-1)?.page;
            if (!completed) {
                expect(summary.missingRequests).toEqual([{ id: last.turn!.id, saved: last.turn!.request }]);
                if (page) {
                    expect(JSON.parse(page.text).command).toBe(script);
                    expect(page.next).toBeNull();
                    return answer();
                }
                expect(prompt).not.toContain('Completed output');
                return answer('', summary.missingRequests[0].saved);
            }
            expect(turns.some(turn => turn.request?.id === last.turn!.id)).toBe(false);
            if (!page) return answer('', summary.largeResults);
            if (!resultRef) {
                const [result] = JSON.parse(page.text);
                expect(result).toMatchObject({ id: last.turn!.id, tool: 'command' });
                resultRef = result.saved;
                return answer('', resultRef.replace(/:0$/, ':31200'));
            }
            expect(page.text).toContain('final proof');
            expect(page.next).toBeNull();
            return answer();
        });
        await runInvestigation(retry, fresh, () => true, (current, checkpoint) =>
            investigate(store, fresh, dir, { repo: dir } as never, current, checkpoint, execute, resumed));
        expect(resumed).toHaveBeenCalledTimes(completed ? 3 : 2);
        expect(execute.mock.calls.filter(([, args]) => args.at(-1) === script)).toHaveLength(1);
        expect(execute.mock.calls.filter(([, args]) => args.includes('rev-parse'))).toHaveLength(2);
        const recovered = readFileSync(history, 'utf8');
        if (changed) expect(recovered).toContain('Read unavailable');
        if (boundary === 'torn append') {
            const saved = readdirSync(folder).find(name => name.startsWith('incomplete-'))!;
            expect(readFileSync(join(folder, saved), 'utf8')).toBe(interruptedBytes.split('\n').at(-1));
            expect(recovered).not.toContain('Completed output');
        }
        expect(recovered.match(/final proof/g) || []).toHaveLength(completed ? 1 : 0);
    });

test.each([true, false])('oversized stderr is marked incomplete and never triggers another command on failure=%s', async failed => {
    const { store, dir: path, blocked, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'unknown'))[0], commit)!;
    let commands = 0;
    const tool = vi.fn<typeof command>(async (_program, args, options) => {
        if (args.includes('rev-parse')) return commit;
        if (args.at(-1) !== 'node check.js') return '';
        commands++;
        for (let i = 0; i < 100; i++) options?.onOutput?.('stderr', 'D'.repeat(4000));
        options?.onOutput?.('stderr', 'end of diagnostic');
        if (failed) throw Error('Experiment exited 1');
        return 'complete';
    });
    const model = vi.fn<typeof repairSession>(async ({ prompt }) => {
        if (commands) {
            expect(prompt).toContain('"stderrIncomplete":true');
            expect(prompt).not.toContain('end of diagnostic');
        }
        return { session: 'receipt', provider: 'codex', model: 'test', effort: 'high', result: {
            command: commands ? '' : 'node check.js', read: '', next: 'Inspect the saved record', finding: 'Diagnostic',
            briefTeam: false, revisitMinutes: 0 } };
    });
    await investigate(store, entry, dir, { repo: dir } as never, () => true, vi.fn(), tool, model);
    const folder = join(dir, 'overlord', 'investigations', entry.folder);
    const rows = readFileSync(join(folder, 'turns.jsonl'), 'utf8').trim().split('\n').map(row => JSON.parse(row).note);
    const outcomes = rows.filter(row => row.kind === 'result');
    expect(outcomes).toHaveLength(1);
    expect(outcomes[0]).toMatchObject({ status: failed ? 'failed' : 'completed', stderrIncomplete: true, stderr: 'D'.repeat(12000) });
    const reopened = savedEvidence(folder, dir, store.project.repository, entry);
    try {
        const outcome = reopened.notes.find(note => note.kind === 'result')!;
        expect(outcome.stderrIncomplete).toBe(true);
        const { saved } = outcome.stderr as { saved: string };
        expect(saved).toMatch(/^saved:[\da-f]{64}:0$/);
        let text = '';
        for (let next: string | null = saved; next;) {
            const page = reopened.read(next);
            expect(page.offset).toBe(text.length);
            text += page.text;
            next = page.next;
        }
        expect(JSON.parse(text)).toEqual(outcomes[0]);
    } finally { reopened.close(); }
    expect(commands).toBe(1);
});
