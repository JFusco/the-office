import { appendFileSync, readFileSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { savedEvidence } from '../../../../server/overlord/investigation/saved-evidence';
import { leads } from '../../../../server/overlord/investigation/sources';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { stopped } from '../recovery-fixture';

function setup() {
    const { dir, store, blocked, commit } = stopped();
    const root = realpathSync(dir);
    const entry = reserve(candidates(store, () => leads(store, blocked, [], () => 'clear'))[0], commit)!;
    const open = (current = entry, repository = store.project.repository, authorized?: () => boolean) =>
        savedEvidence(root, root, repository, current, authorized);
    return { open, root, path: join(root, 'turns.jsonl'), entry };
}

test('only a matching source can page complete sanitized output, verified against the bytes on disk', () => {
    const { open, entry, path, root } = setup();
    const log = open();
    const text = 'a'.repeat(2399) + '😀' + 'b'.repeat(78000) + ' last record ' + root + ' xoxb-private-token';
    log.save({ kind: 'snapshot', name: 'project', commit: entry.release });
    const ref = log.save({ kind: 'result', tool: 'command', id: 'turn', output: text });
    log.close();
    for (const other of [
        open({ ...entry, evidence: 'changed' }), open({ ...entry, release: 'other' }),
        open({ ...entry, work: { ...entry.work, id: 'other' } }), open(entry, 'other/project'),
    ]) {
        expect(other.notes).toEqual([]);
        expect(() => other.read(ref)).toThrow('Unknown evidence');
        other.close();
    }
    const reopened = open();
    let complete = '';
    for (let next: string | null = ref; next;) {
        const page: ReturnType<typeof reopened.read> = reopened.read(next);
        expect(page.offset).toBe(complete.length);
        expect(page.text).not.toMatch(/^[\uDC00-\uDFFF]|[\uD800-\uDBFF]$/);
        complete += page.text;
        next = page.next;
    }
    expect(complete).toBe(text.split(root)[0] + '<office> [redacted]');
    for (const invalid of ['../../other', ref + ' --method POST', ref.replace(/:0$/, ':-1'), ref.replace(/:0$/, ':9999999')])
        expect(() => reopened.read(invalid)).toThrow();
    writeFileSync(path, readFileSync(path, 'utf8').replace('last record', 'fake record'));
    expect(() => reopened.read(ref)).toThrow('Evidence changed');
    reopened.close();
    expect(() => open()).toThrow('Investigation evidence changed');
});

test('a torn final record cannot report success and a link cannot substitute a different log', () => {
    const { open, path, root } = setup();
    appendFileSync(path, '{"scope":"unknown","status":"completed"', { mode: 0o600 });
    expect(() => open()).toThrow('Incomplete investigation record');
    const alternate = setup();
    symlinkSync(join(root, 'turns.jsonl'), alternate.path);
    expect(() => alternate.open()).toThrow();
});

test('tail recovery requires a claim and all committed references in the complete prefix', () => {
    const { open, entry, path } = setup();
    const log = open();
    const request = log.save({ kind: 'request', id: 'turn', command: 'inspect' });
    const result = log.save({ kind: 'result', id: 'turn', tool: 'command', status: 'completed', output: 'observation' });
    log.close();
    const [requestRow, resultRow] = readFileSync(path, 'utf8').split('\n');
    const turn = { id: 'turn', request, tools: { command: { status: 'completed' as const, result } } };
    const torn = requestRow + '\n' + resultRow.slice(0, -1);
    writeFileSync(path, torn);
    expect(() => open()).toThrow('Incomplete investigation record');
    expect(() => open({ ...entry, turn }, undefined, () => true)).toThrow('Missing investigation checkpoint');
    expect(() => open({ ...entry, evidence: 'changed', turn: { ...turn, evidence: entry.evidence } },
        undefined, () => true)).toThrow('Missing investigation checkpoint');
    expect(readFileSync(path, 'utf8')).toBe(torn);
    writeFileSync(path, requestRow + '\n' + resultRow.replace('observation', 'forged') + '\n');
    expect(() => open(entry, undefined, () => true)).toThrow('Investigation evidence changed');
});
