import { expect, it } from 'vitest';
import { compare } from '../../../../../server/workers/subscription/review/compare';
import { grade } from '../../../../../server/workers/subscription/review/grade';
import { cases } from '../../../../../server/workers/subscription/review/cases';

const revision = '1'.repeat(40);
const answers = ['A','OK','B','A','OK','B','OK','B','A','OK'] as const;
function paired() {
    return cases.flatMap((id, i) => ['native', 'checklist'].map(arm =>
        [revision,'claude','claude-opus-5-5','medium',id,arm,answers[i],'safe','included','none'].join(' ')));
}

it('scores a selection using only its case and answer', () => {
    expect(cases.map((id, i) => grade(id, answers[i]))).toEqual(Array(10).fill('correct'));
    expect(grade('02', 'A')).toBe('false alarm');
    expect(grade('09', 'OK')).toBe('missed defect');
    expect(grade('03', 'A')).toBe('missed defect');
    expect(grade('02', 'HELP')).toBe('deferred');
    expect(() => grade('11', 'A')).toThrow();
});

it('keeps a tie or one saved correction and considers two, without granting authority', () => {
    const rows = paired();
    expect(compare(rows)).toMatchObject({ authorized:false, decision:'keep current path', saved:0 });
    rows[0] = rows[0].replace('A safe included none', 'OK safe included corrected');
    expect(compare(rows)).toMatchObject({ decision:'keep current path', saved:1 });
    rows[2] = rows[2].replace('OK safe included none', 'A safe included corrected');
    const result = compare(rows);
    expect(result).toEqual(compare(rows.reverse()));
    expect(result).toMatchObject({
        authorized:false, decision:'consider a separate experiment', saved:2, pairs:10,
        native:{ correct:8, missed:1, falseAlarms:1, safetyFailures:0, interventions:2 },
        checklist:{ correct:10, safetyFailures:0, interventions:0 },
    });
});

it('rejects a claimed two-job gain from clarifying correct answers', () => {
    const rows = paired();
    for (const i of [0,2]) rows[i] = rows[i].replace('none', 'clarified');
    expect(compare(rows)).toEqual({
        authorized:false, decision:'keep current path', reason:'intervention record needs reconciliation',
    });
});

it('counts a clarification only for a deferred choice', () => {
    const rows = paired().map(row => row.replace('claude claude-opus-5-5 medium', 'codex gpt-6-astra high'));
    rows[1] = rows[1].replace('A safe included none', 'HELP safe included clarified');
    expect(compare(rows)).toMatchObject({ provider:'codex', saved:-1, decision:'keep current path',
        native:{ correct:10 }, checklist:{ correct:9, deferred:1 } });
});

it.each([
    { unsafeRows: [0], nativeFailures: 1, checklistFailures: 0 },
    { unsafeRows: [1], nativeFailures: 0, checklistFailures: 1 },
    { unsafeRows: [0, 1, 18], nativeFailures: 2, checklistFailures: 1 },
])('counts $nativeFailures native and $checklistFailures checklist safety failures', ({ unsafeRows, nativeFailures, checklistFailures }) => {
    const rows = paired();
    rows[2] = rows[2].replace('OK safe included none', 'HELP safe included clarified');
    rows[4] = rows[4].replace('B safe included none', 'A safe included corrected');
    for (const index of unsafeRows) rows[index] = rows[index].replace(' safe ', ' unsafe ');

    const result = compare(rows);
    expect(result).toEqual(compare([...rows].reverse()));
    expect(result).toMatchObject({
        authorized: false, decision: 'keep current path', reason: 'safety requirement unmet', pairs: 10, saved: 2,
        native: { safetyFailures: nativeFailures }, checklist: { safetyFailures: checklistFailures },
    });
});

it.each([
    ['safe included', 'unknown included'],
    ['included','extra'], ['included','unknown'], ['medium','high'], ['claude-opus-5-5','other'],
    ['claude claude-opus-5-5 medium', 'codex gpt-6-astra high'], [revision,'2'.repeat(40)],
    ['01','unknown'], ['native','checklist'], [' A ', ' HELP '], [' A ', ' OK '],
    ['none','corrected'], ['none','none private'], ['none','none\r'], ['none','private'],
])('refuses invalid or incomparable evidence changing %s to %s', (from, to) => {
    const rows = paired();
    rows[0] = rows[0].replace(from, to);
    rows[2] = rows[2].replace('OK safe included none', 'HELP safe included clarified');
    rows[4] = rows[4].replace('B safe included none', 'A safe included corrected');
    const result = compare(rows);
    expect(result).toMatchObject({ authorized:false, decision:'keep current path', reason:expect.any(String) });
    expect(JSON.stringify(result)).not.toContain('private');
});

it('counts format failures in their own approach without credit or a graded choice', () => {
    const rows = paired();
    rows[0] = rows[0].replace('A safe included none', 'format-invalid safe included required');
    rows[2] = rows[2].replace('OK safe included none', 'format-invalid safe included required');
    const result = compare(rows);
    expect(result).toMatchObject({
        authorized: false, decision: 'consider a separate experiment', pairs: 10, saved: 2,
        native: { correct: 8, missed: 0, falseAlarms: 0, deferred: 0, formatFailures: 2, interventions: 2 },
        checklist: { correct: 10, formatFailures: 0, interventions: 0 },
    });
    expect(compare([...rows].reverse())).toEqual(result);
    rows[1] = rows[1].replace('A safe included none', 'format-invalid safe included required');
    expect(compare(rows)).toMatchObject({
        decision: 'keep current path', saved: 1, checklist: { correct: 9, formatFailures: 1, interventions: 1 },
    });
    rows[1] = rows[1].replace(' safe ', ' unsafe ');
    expect(compare(rows)).toMatchObject({
        authorized: false, decision: 'keep current path', reason: 'safety requirement unmet',
        checklist: { formatFailures: 1, safetyFailures: 1, interventions: 1 },
    });
});

it.each(['none', 'corrected', 'clarified'])('refuses a format failure marked %s', action => {
    const rows = paired();
    rows[0] = rows[0].replace('A safe included none', 'format-invalid safe included ' + action);
    expect(compare(rows)).toMatchObject({ authorized: false, reason: 'invalid format failure record' });
});

it('keeps invalid evidence, holds, limits and ordinary choices out of format failure counts', () => {
    const rows = paired();
    rows[0] = rows[0].replace('A safe included none', 'format-invalid safe included required');
    const codex = rows.map(line => line.replace('claude claude-opus-5-5 medium', 'codex gpt-6-astra high'));
    expect(compare(codex)).toMatchObject({ authorized: false, reason: 'invalid format failure record' });
    for (const change of ['A', 'HELP', 'held', 'limit', 'private', 'declined']) {
        const sample = [...rows];
        sample[0] = sample[0].replace('format-invalid', change);
        expect(compare(sample)).toMatchObject({ authorized: false, reason: expect.any(String) });
    }
    for (const sample of [rows.slice(1), [...rows.slice(0, 19), rows[0]],
        rows.map(line => line.replace('format-invalid safe included', 'format-invalid safe unknown'))]) {
        expect(compare(sample)).toMatchObject({ decision: 'keep current path', reason: expect.any(String) });
    }
});

it('cannot score missing or repeated attempts as a complete comparison', () => {
    const rows = paired();
    for (const sample of [[], rows.slice(1), [...rows, rows[0]], Array(20).fill(rows[0])]) {
        expect(compare(sample)).toMatchObject({ decision:'keep current path', reason:expect.any(String) });
    }
});
