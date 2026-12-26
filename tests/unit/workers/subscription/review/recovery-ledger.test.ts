import { existsSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, it } from 'vitest';
import { fixture } from '../fixture';
import type { RecoveryClaim } from '../../../../../server/workers/subscription/review/recovery-ledger';
import { readRecovery } from '../../../../../server/workers/subscription/review/read-recovery';

const study = 'r6-' + '0f'.repeat(16);
function record(provider: RecoveryClaim['provider'] = 'codex') {
    const { state, claim } = fixture(provider);
    const dir = join(state.dir, 'slot');
    const filename = join(dir, 'manual.sqlite');
    let dispatched = 0;
    const row: RecoveryClaim = {
        review: { id: '01', approach: 'native', recovery: { study, attempt: 'first' } },
        provider, revision: '1'.repeat(40), identity: 'private-operator', tag: '',
    };
    function send(answer?: string) {
        const slot = claim();
        try {
            row.tag = (++dispatched).toString(16).padStart(24, '0');
            slot.prepare(row);
            slot.dispatch();
            if (answer) slot.release(answer);
        } finally { slot.close(); }
    }
    function change(sql: string) {
        const db = new DatabaseSync(filename);
        try { db.exec(sql); } finally { db.close(); }
    }
    return { row, claim, send, change, filename, dir, report: () => readRecovery(dir, study) };
}

it.each(['codex', 'claude'] as const)('reports twenty firsts and twenty separately scored retries on %s', provider => {
    const { row, send, report } = record(provider);
    const correct = ['A','OK','B','A','OK','B','OK','B','A','OK'];
    for (const [index, key] of correct.entries()) {
        row.review.id = String(index + 1).padStart(2, '0');
        const order = ['native', 'checklist'] as const;
        for (const approach of index % 2 ? [...order].reverse() : order) {
            row.review.approach = approach;
            row.review.recovery!.attempt = 'first';
            send('format-retryable');
            row.review.recovery!.attempt = 'retry';
            send(approach === 'native' ? key : 'HELP');
        }
    }
    expect(() => send('A')).toThrow();
    expect(report()).toEqual({
        provider, revision: row.revision, model: expect.any(String), effort: expect.any(String),
        status: 'complete', requests: 40, retryAvailable: false, firstAttemptsComplete: true,
        ...Object.fromEntries(['native', 'checklist'].map(arm => [arm, {
            first: { requests: 10, correct: 0, missed: 0, falseAlarms: 0, deferred: 0, formatFailures: 10, interventions: 10 },
            retries: { requests: 10, recovered: 10, correct: arm === 'native' ? 10 : 0, incorrect: 0,
                deferred: arm === 'native' ? 0 : 10, formatFailures: 0 },
        }])),
    });
    const data = JSON.stringify(report());
    for (const value of [row.identity, row.tag, study, 'HELP', 'account']) expect(data).not.toContain(value);
    expect(data).not.toMatch(/[a-f0-9]{64}/);
});

it('refuses provider and login changes and late recovery even after reopening the slot', () => {
    const { row, send, report } = record();
    send('format-retryable');
    row.review.recovery!.attempt = 'retry';
    row.provider = 'claude';
    expect(() => send('A')).toThrow('Changed recovery settings');
    row.provider = 'codex';
    row.identity = 'another';
    expect(() => send('A')).toThrow('Changed recovery settings');
    row.identity = 'private-operator';
    row.review.recovery!.attempt = 'first';
    row.review.approach = 'checklist';
    send('OK');
    row.review.recovery!.attempt = 'retry';
    row.review.approach = 'native';
    expect(() => send('A')).toThrow();
    expect(report()).toMatchObject({ requests: 2, retryAvailable: false });
});

it('blocks competitors, keeps the dispatch on interruption and never reopens a pending row', () => {
    const { send, claim, report, change, row } = record();
    const active = claim();
    try { expect(claim).toThrow(); } finally { active.close(); }
    send();
    expect(claim).toThrow('Outstanding launch');
    expect(report()).toMatchObject({ status: 'held', requests: 1, retryAvailable: false });
    change('DELETE FROM pending');
    row.review.recovery!.attempt = 'retry';
    expect(() => send('A')).toThrow('Unexpected recovery position');
});

it('rolls back settlement with the hold if release fails', () => {
    const { change, send, report, claim, row } = record();
    send('format-retryable');
    change("CREATE TRIGGER fail BEFORE DELETE ON pending BEGIN SELECT RAISE(ABORT, 'interrupted'); END");
    row.review.recovery!.attempt = 'retry';
    expect(() => send('OK')).toThrow('interrupted');
    expect(claim).toThrow('Outstanding launch');
    const held = report();
    expect(held).toMatchObject({ status: 'held', retryAvailable: false, requests: 2, firstAttemptsComplete: false });
    expect(held).not.toHaveProperty('native');
    expect(held).not.toHaveProperty('checklist');
});

it('withholds both totals during a pending first attempt and after it settles mid-study', () => {
    const { send, claim, report, row } = record();
    send('A');
    row.review.approach = 'checklist';
    row.tag = '2'.repeat(24);
    const slot = claim();
    try {
        slot.prepare(row);
        slot.dispatch();
        const held = report();
        expect(held).toMatchObject({ status: 'held', requests: 2, firstAttemptsComplete: false, retryAvailable: false });
        expect(held).not.toHaveProperty('native');
        expect(held).not.toHaveProperty('checklist');
        slot.release('OK');
    } finally { slot.close(); }
    const progress = report();
    expect(progress).toMatchObject({ status: 'in-progress', requests: 2, firstAttemptsComplete: false, retryAvailable: false });
    expect(progress).not.toHaveProperty('native');
    expect(progress).not.toHaveProperty('checklist');
});

it('reports both totals while the final retry is held after twenty settled first attempts', () => {
    const { row, send, report } = record();
    for (let index = 1; index <= 10; index++) {
        row.review.id = String(index).padStart(2, '0');
        row.review.approach = index % 2 ? 'native' : 'checklist';
        send('A');
        row.review.approach = index % 2 ? 'checklist' : 'native';
        send(index === 10 ? 'format-retryable' : 'A');
    }
    row.review.recovery!.attempt = 'retry';
    send();
    expect(report()).toMatchObject({
        status: 'held', requests: 21, firstAttemptsComplete: true, retryAvailable: false,
        native: { first: { requests: 10, formatFailures: 1 }, retries: { requests: 1, recovered: 0 } },
        checklist: { first: { requests: 10 }, retries: { requests: 0 } },
    });
});

it.each(["model = 'other'", 'position = 3', "outcome = 'other'"])('refuses corrupt evidence %s', mutation => {
    const { change, send, report, row } = record();
    send('format-retryable');
    row.review.recovery!.attempt = 'retry';
    send('B');
    change('UPDATE review_recovery SET ' + mutation + ' WHERE position = 2');
    expect(report).toThrow();
    row.review.approach = 'checklist';
    row.review.recovery!.attempt = 'first';
    expect(() => send('OK')).toThrow();
});

it('does not create a reservation, follow a link or read an unknown experiment', () => {
    const { dir, filename, send, report } = record();
    expect(report).toThrow();
    expect(existsSync(filename)).toBe(false);
    send('A');
    symlinkSync(dir, dir + '-link');
    expect(() => readRecovery(dir + '-link', study)).toThrow();
    expect(() => readRecovery(dir, study.slice(3))).toThrow();
    expect(() => readRecovery(dir, 'r6-' + 'a'.repeat(32))).toThrow('Unknown recovery study');
});
