import { expect, it } from 'vitest';
import { example, sequences } from './example';

it('M02 compares the receiver with a log of distinct sends across restarts', () => {
    const { run, found, verify } = example<(ops: string) => number[]>('M02');
    for (const ops of sequences('+s!r', 7)) {
        const applied = new Set<number>(), pending: number[] = [];
        let ticket = 0;
        for (const op of ops) {
            if (op === '+') pending.push(++ticket);
            if ((op === 's' || op === '!') && pending.length) {
                applied.add(pending[0]);
                if (op === 's') pending.shift();
            }
        }
        const actual = run(ops);
        if (new Set(actual).size < actual.length) found.add('A');
        if (!ops.includes('!') && [...applied].some(n => !actual.includes(n))) found.add('B');
        if (actual.some((n, i) => !applied.has(n) || n < actual[i - 1])) throw Error(ops);
    }
    expect(run('+srr+s')).toEqual([1]);
    verify('B');
});

it('M03 compares delivered panel results with the latest open command, including switches', () => {
    const { run, found, verify } = example<(ops: string) => number | null>('M03');
    for (const ops of sequences('ab-<>', 7)) {
        const pending: number[] = [];
        let current = 0, shown: number | null = null;
        for (const [i, op] of [...ops].entries()) {
            if (op === '<' || op === '>') {
                if ((op === '<' ? pending.shift() : pending.pop()) === current) shown = current;
            } else {
                shown = null;
                current = op === '-' ? 0 : i + 1;
                if (current) pending.push(current);
            }
        }
        const value = run(ops);
        if (value === shown) continue;
        if (!ops.includes('-') && !(ops.includes('a') && ops.includes('b'))) found.add('B');
        if (shown !== null && value !== null && value < shown &&
            ops[value - 1] === ops[shown - 1] &&
            ops.slice(value, shown - 1).includes(ops[shown - 1] === 'a' ? 'b' : 'a')) found.add('A');
    }
    expect(run('aba>')).toBe(3);
    expect(run('aba><')).toBe(1);
    verify('A');
});

it('M06 compares cached renders with a direct count across previews and invalidations', () => {
    const { run, found, verify } = example<(ops: string) => number[]>('M06');
    for (const ops of sequences('abpd', 7)) {
        const expected: number[] = [];
        let total = 0;
        for (const op of ops) {
            if (op === 'a' || op === 'b') total++;
            if (op === 'd') expected.push(total);
        }
        const actual = run(ops);
        if (actual.length !== expected.length || actual.some((n, i) => n > expected[i])) throw Error(ops);
        if (ops.includes('p') || !actual.some((n, i) => n < expected[i])) continue;
        if (ops.includes('a') && ops.includes('b')) found.add('A');
        if (!ops.includes('a')) found.add('B');
    }
    expect(run('dadbd')).toEqual([0, 1, 1]);
    verify('A');
});

it('M07 compares in-flight sharing with a synchronous list of detached and current requests', async () => {
    const { run, verify } = example<(ops: string) => Promise<number[]>>('M07');
    for (const ops of sequences('qrf', 7)) {
        const callers: number[] = [];
        let issued = 0, finished = 0, shared = 0;
        for (const op of ops) {
            if (op === 'r') shared = 0;
            if (op === 'f' && finished < issued) finished++;
            if (op === 'q') {
                if (shared <= finished) shared = ++issued;
                callers.push(shared);
            }
        }
        if ((await run(ops)).join() !== callers.join()) throw Error(ops);
    }
    verify('OK');
});

it('M09 checks ticket identity and global priority after every roster history', () => {
    const { run, found, verify } = example<(ops: string) => number[]>('M09');
    for (const ops of sequences('ab-+', 7)) {
        let present = true;
        const workers: number[] = [];
        for (const c of ops) {
            if (c === '-') workers.fill(0);
            if (c === '+' || c === '-') present = c === '+';
            else workers.push(c === 'a' || !present ? 0 : 1);
        }
        const expected = workers.flatMap((w, i) => w ? [] : [i + 1]);
        const actual = run(ops);
        if (new Set(actual).size < actual.length) found.add('B');
        if (actual.some((n, i) => i && n < actual[i - 1])) found.add('A');
        if (actual.sort((a, b) => a - b).join() !== expected.join()) throw Error(ops);
    }
    expect(run('bab-')).toEqual([1, 3, 2]);
    verify('A');
});
