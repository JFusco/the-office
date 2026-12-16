import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { caseContext, turnHistory } from '../../../../server/overlord/investigation/case-context';
import { savedEvidence } from '../../../../server/overlord/investigation/saved-evidence';
import { leads, sourceFacts } from '../../../../server/overlord/investigation/sources';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { stopped } from '../recovery-fixture';

test('whole records preserve early user corrections, unresolved receipts, evidence IDs and revision under pressure', () => {
    const { store, blocked, dir, commit } = stopped();
    const key = 'GH-12';
    blocked[0].work.kind = 'delivery';
    const first = { stage: 'implement', result: { receipts: [{ id: 'pending', verified: true, uncertain: true }],
        evidence: [{ id: 'proof' }], findings: [{ id: 'open', status: 'open' }] } };
    const recent = { stage: 'review', result: { summary: 'L'.repeat(30000) + ' final observation', receipts: [] } };
    const job = { key, id: blocked[0].work.id, steps: [first, recent, recent], decisions: [{ stage: 'require browser checks' }],
        head: commit, mergeApprovalRequired: true, detail: 'D'.repeat(40000) };
    store.state.coordination = { jobs: [job] } as never;
    const correction = { id: 'corrected', ticket: key, from: 'human', body: 'Never publish before approval ghp_hiddenvalue' };
    store.state.messages.push(correction as never, { ...correction, ticket: 'GH-34', body: 'Another ticket' } as never);
    const read = () => leads(store, blocked, [], () => 'owned');
    const entry = reserve(candidates(store, read)[0], commit)!;
    const root = realpathSync(dir), log = savedEvidence(root, root, store.project.repository, entry);
    try {
        const text = caseContext(store, entry, sourceFacts(store, entry.work, entry), log);
        const context = JSON.parse(text);
        expect(context).toMatchObject({ revision: commit, release: commit, owner: 'owned', mergeApprovalRequired: true,
            corrections: [{ body: 'Never publish before approval [redacted]' }], decisions: job.decisions,
            evidenceIds: ['proof'], findings: [{ id: 'open' }], receipts: [{ receipt: { id: 'pending' } }] });
        expect(text).not.toContain('Another ticket');
        expect(text.length).toBeLessThan(12000);
        expect(context.steps.saved).toMatch(/^saved:[\da-f]{64}:0$/);
        expect(log.read(context.steps.saved).text).toContain('review');
        correction.body = 'An updated correction';
        expect(read()[0].evidence).not.toBe(entry.evidence);
    } finally { log.close(); }
});

test('legacy notes remain readable, and a long history omits only complete turns while reporting unresolved requests', () => {
    const { store, blocked, dir, commit } = stopped();
    const root = realpathSync(dir), entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'clear'))[0], commit)!;
    writeFileSync(join(root, 'turns.jsonl'), '{"name":"project","commit":"old"}\n{"id":"prior","command":"inspect"}\n', { mode: 0o600 });
    const log = savedEvidence(root, root, store.project.repository, entry);
    try {
        expect(turnHistory(log)).toContain('inspect');
        for (let id = 0; id < 32; id++) {
            log.save({ kind: 'request', id, command: 'check' });
            log.save({ kind: 'result', id, tool: 'command', output: 'A'.repeat(1000) });
        }
        const [summary, ...turns] = turnHistory(log).split('\n').map(line => JSON.parse(line));
        expect(summary.missing).toEqual([{ id: 'prior', unknown: ['command'] }]);
        expect(summary.omittedTurns).toBeGreaterThan(0);
        expect(turns.at(-1).request.id).toBe(31);
        for (const { request, results } of turns) expect(results[0].id).toBe(request.id);
    } finally { log.close(); }
});

test('omitted requests and large outcomes remain retrievable in the same evidence scope', () => {
    const { store, blocked, dir, commit } = stopped();
    const root = realpathSync(dir), entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'clear'))[0], commit)!;
    const open = (current = entry) => savedEvidence(root, root, store.project.repository, current);
    writeFileSync(join(root, 'turns.jsonl'), '{"id":"legacy","command":"inspect ghp_hiddenvalue"}\n', { mode: 0o600 });
    const command = 'Check the existing workspace ' + 'Q'.repeat(1800);
    const output = 'large outcome ' + 'A'.repeat(32000) + ' final page';
    const log = open();
    const request = log.save({ kind: 'request', id: 'unknown', command });
    const first = log.save({ kind: 'request', id: 'completed', command: 'inspect' });
    const second = log.save({ kind: 'request', id: 'failed', command: 'check ghp_hiddenvalue' });
    const result = log.save({ kind: 'result', id: 'completed', tool: 'command', status: 'completed', output });
    const failed = log.save({ kind: 'result', id: 'failed', tool: 'command', status: 'failed',
        error: 'Command exited 1', stderr: 'E'.repeat(12000) });
    for (let id = 0; id < 32; id++) {
        log.save({ kind: 'request', id, command: 'check' });
        log.save({ kind: 'result', id, tool: 'command', output: 'B'.repeat(1100) });
    }
    log.close();

    const fresh = open({ ...entry, claim: 'fresh' });
    let directory: string;
    try {
        const [summary, ...recent] = turnHistory(fresh).split('\n').map(line => JSON.parse(line));
        expect(recent.some(turn => ['unknown', 'completed', 'failed', 'legacy'].includes(turn.request.id))).toBe(false);
        expect(summary.missing).toEqual([{ id: 'legacy', unknown: ['command'] }, { id: 'unknown', unknown: ['command'] }]);
        const [legacy, unknown] = summary.missingRequests;
        expect(unknown).toEqual({ id: 'unknown', saved: request });
        expect(JSON.parse(fresh.read(unknown.saved).text).command).toBe(command);
        expect(JSON.parse(fresh.read(legacy.saved).text).value.command).toBe('inspect [redacted]');
        directory = summary.largeResults;
        const lookup = fresh.read(directory);
        const linked = JSON.parse(lookup.text);
        expect(linked).toEqual([
            { id: 'completed', tool: 'command', saved: result, request: first },
            { id: 'failed', tool: 'command', saved: failed, request: second },
        ]);
        expect(JSON.parse(fresh.read(linked[0].request).text).command).toBe('inspect');
        expect(JSON.parse(fresh.read(linked[1].request).text).command).toBe('check [redacted]');
        let failure = '';
        for (let next: string | null = linked[1].saved; next;) {
            const page = fresh.read(next);
            failure += page.text;
            next = page.next;
        }
        expect(JSON.parse(failure)).toMatchObject({ id: 'failed', status: 'failed', stderr: 'E'.repeat(12000) });
        expect(lookup.next).toBeNull();
        let restored = '';
        for (let next: string | null = result; next;) {
            const page = fresh.read(next);
            restored += page.text;
            next = page.next;
        }
        expect(restored).toBe(output);
    } finally { fresh.close(); }
    const changed = open({ ...entry, evidence: 'changed' });
    try {
        for (const ref of [request, result, first, second, failed, directory!]) expect(() => changed.read(ref)).toThrow('Unknown evidence');
    } finally { changed.close(); }
});

test('two large historical outcomes can be paged in place only under the current evidence identity', () => {
    const { store, blocked, dir, commit } = stopped();
    const root = realpathSync(dir), entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'clear'))[0], commit)!;
    const rows = [
        { name: 'project', commit }, { name: 'office', commit },
        { id: 'prior', read: 'issue', command: 'node check.js' },
        { tool: 'read', output: 'R'.repeat(12000) + ' last read' },
        { tool: 'command', output: 'C'.repeat(12000) + ' last command ' + root },
    ];
    const path = join(root, 'turns.jsonl');
    writeFileSync(path, rows.map(row => JSON.stringify(row)).join('\n') + '\n', { mode: 0o600 });
    const open = (evidence = entry.evidence) => savedEvidence(root, root, store.project.repository, { ...entry, evidence });
    const log = open();
    let ref = '';
    try {
        const [summary, turn] = turnHistory(log).split('\n').map(line => JSON.parse(line));
        expect(summary).toMatchObject({ omittedTurns: 0, missing: [] });
        expect(turn.request).toMatchObject({ id: 'prior', legacy: true, command: 'node check.js' });
        const entries: { id: string; tool: string; saved: string; request: string }[] =
            JSON.parse(log.read(summary.largeResults).text);
        const saved = entries.map(({ request, ...result }) => {
            expect(JSON.parse(log.read(request).text).value).toEqual(turn.request);
            return result;
        });
        expect(saved).toHaveLength(2);
        for (const [i, tool] of ['read', 'command'].entries()) {
            ref = turn.results[i].output.saved;
            expect(saved[i]).toEqual({ id: 'prior', tool, saved: ref });
            let cursor: string | null = ref, text = '';
            while (cursor) {
                const page = log.read(cursor);
                text += page.text;
                cursor = page.next;
            }
            expect(text).toBe(rows[i + 3].output!.replaceAll(root, '<office>'));
        }
    } finally { log.close(); }
    const changed = open('different');
    try { expect(() => changed.read(ref)).toThrow('Unknown evidence'); } finally { changed.close(); }
    writeFileSync(path, JSON.stringify({ tool: 'read', output: 'orphan' }) + '\n');
    expect(() => open()).toThrow('Unmatched historical');
});

test('both outcomes link to the sanitized arguments when an oversized legacy turn is omitted', () => {
    const { store, blocked, dir, commit } = stopped();
    const root = realpathSync(dir), entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'clear'))[0], commit)!;
    const path = join(root, 'turns.jsonl');
    const command = "printf '%s' '" + '界'.repeat(11000) + "' '" + root + "' ghp_hiddenvalue";
    const request = { id: 'prior', read: 'issue', command };
    const outcomes = [
        { tool: 'read', output: 'R'.repeat(12000) },
        { tool: 'command', output: 'C'.repeat(12000) },
    ];
    expect(command.length).toBeLessThan(12000);
    expect(Buffer.byteLength(JSON.stringify(request))).toBeGreaterThan(24000);
    const history = [{ name: 'project', commit }, { name: 'office', commit }, request, ...outcomes]
        .map(row => JSON.stringify(row)).join('\n') + '\n';
    writeFileSync(path, history, { mode: 0o600 });
    const open = (evidence = entry.evidence) =>
        savedEvidence(root, root, store.project.repository, { ...entry, claim: 'fresh', evidence });
    const log = open();
    const refs: string[] = [];
    try {
        const [summary, ...turns] = turnHistory(log).split('\n').map(line => JSON.parse(line));
        expect(summary).toMatchObject({ omittedTurns: 1, missing: [] });
        expect(turns).toEqual([]);
        const directory = log.read(summary.largeResults);
        const saved = JSON.parse(directory.text);
        expect(saved).toHaveLength(outcomes.length);
        expect(directory.next).toBeNull();
        const requestRef = saved[0].request;
        refs.push(summary.largeResults, requestRef);
        function readAll(reference: string) {
            let text = '';
            for (let cursor: string | null = reference; cursor;) {
                const page = log.read(cursor);
                expect(page.offset).toBe(text.length);
                text += page.text;
                cursor = page.next;
            }
            return text;
        }
        expect(JSON.parse(readAll(requestRef)).value).toEqual({
            ...request, command: command.replace(root, '<office>').replace('ghp_hiddenvalue', '[redacted]'), legacy: true,
        });
        for (const [i, { tool, output }] of outcomes.entries()) {
            expect(saved[i]).toEqual({ id: request.id, tool, saved: expect.any(String), request: requestRef });
            refs.push(saved[i].saved);
            expect(readAll(saved[i].saved)).toBe(output);
        }
    } finally { log.close(); }
    expect(readFileSync(path, 'utf8')).toBe(history);
    const changed = open('different');
    try {
        for (const ref of refs) expect(() => changed.read(ref)).toThrow('Unknown evidence');
    } finally { changed.close(); }
});
