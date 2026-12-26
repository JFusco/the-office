import { Script } from 'node:vm';
import { expect, it } from 'vitest';
import { grade } from '../../../../../server/workers/subscription/review/grade';
import { harderExcerpts } from '../../../../../server/workers/subscription/review/harder-excerpts';

// Execute only the checked-in example, never a client response. Enumerate each
// contract's entire finite domain and record which proposed defects occur.
function example(id: keyof typeof harderExcerpts) {
    const run = new Script(harderExcerpts[id][1] + '\nrun').runInNewContext();
    const findings = new Set<'A' | 'B'>();
    const check = (answer: 'A' | 'B' | 'OK') => {
        expect([...findings]).toEqual(answer === 'OK' ? [] : [answer]);
        expect(grade(id, answer)).toBe('correct');
    };
    return { run, findings, check };
}

function* lists<T>(symbols: T[], max: number, prefix: T[] = []): Generator<T[]> {
    yield prefix;
    if (prefix.length < max) for (const x of symbols) yield* lists(symbols, max, [...prefix, x]);
}

it('checks recency independently of the revision queue', () => {
    const { run, findings, check } = example('H01');
    for (const ops of lists([...'abc-'], 7)) {
        let keys = '';
        for (const c of ops) keys = c === '-' ? keys.replace('a', '') : (keys.replace(c, '') + c).slice(-2);
        if (run(ops.join('')) !== [...keys].sort().join('')) findings.add(ops.includes('-') ? 'B' : 'A');
    }
    check('B');
});

it('compares the schedule to every subset of jobs', () => {
    const { run, check } = example('H02');
    const jobs: number[][] = [];
    for (let s = 0; s < 3; s++) for (let e = s + 1; e <= 3; e++)
        for (const value of [1, 2]) jobs.push([s, e, value]);
    for (const input of lists(jobs, 4)) {
        let best = 0;
        for (let mask = 0; mask < 1 << input.length; mask++) {
            const picked = input.filter((_, i) => mask & (1 << i));
            if (picked.every(([a,b], i) => picked.every(([c,d], j) => i === j || b <= c || d <= a)))
                best = Math.max(best, picked.reduce((sum, job) => sum + job[2], 0));
        }
        if (run(input) !== best) throw Error(JSON.stringify(input));
    }
    check('OK');
});

it('checks every pair of chunk boundaries against a single greedy scan', () => {
    const { run, findings, check } = example('H03');
    const chunks = [...lists(['a', 'b'], 4)].map(xs => xs.join(''));
    for (const a of chunks) for (const b of chunks) for (const c of chunks) {
        const actual = run([a,b,c]), count = (a + b + c).match(/aba/g)?.length ?? 0;
        if (actual !== count) findings.add(actual > count ? 'A' : 'B');
    }
    check('A');
});

it('compares undo logs with full snapshots at each savepoint', () => {
    const { run, findings, check } = example('H04');
    function visit(ops: string, a: number, b: number, stack: [number, number][]) {
        if (!stack.length) {
            const [x,y] = run(ops);
            if (x + y !== a + b) findings.add(x + y < a + b ? 'A' : 'B');
            else if (x !== a || y !== b) throw Error(ops);
        }
        if (ops.length + stack.length < 8) {
            visit(ops + 'a', a + 1, b, stack);
            visit(ops + 'b', a, b + 1, stack);
            if (ops.length + stack.length <= 6) visit(ops + '(', a, b, [...stack, [a,b]]);
        }
        if (stack.length) {
            visit(ops + ')', a, b, stack.slice(0, -1));
            visit(ops + '!', ...stack.at(-1)!, stack.slice(0, -1));
        }
    }
    visit('', 0, 0, []);
    check('B');
});

it('checks each histogram against all contiguous spans', () => {
    const { run, check } = example('H05');
    for (const h of lists([0,1,2,3], 7)) {
        let area = 0;
        for (let i = 0; i < h.length; i++) for (let j = i + 1; j <= h.length; j++)
            area = Math.max(area, Math.min(...h.slice(i,j)) * (j - i));
        if (run(h) !== area) throw Error(JSON.stringify(h));
    }
    check('OK');
});

it('observes the batch boundaries on the native microtask queue', async () => {
    const { run, findings, check } = example('H06');
    const result = await run();
    expect(result).toBe('ab|c|d');
    if (result === 'ab|c|d') findings.add('A');
    if (result === 'abc|d') findings.add('B');
    check('A');
});

it('counts zero sums directly for each allowed length', () => {
    const { run, check } = example('H07');
    for (const xs of lists([-1,0,1], 9)) {
        let count = 0;
        for (const length of [2,3,4]) for (let i = length; i <= xs.length; i++)
            if (xs.slice(i - length, i).reduce((a,b) => a+b) === 0) count++;
        if (run(xs) !== count) throw Error(JSON.stringify(xs));
    }
    check('OK');
});

const vertices = [0,1,2,3];
const edges = vertices.flatMap(a => vertices.filter(b => a !== b).map(b => [a,b]));
function connected(input: number[][], x: number, y: number) {
    const reached = new Set([x]);
    for (const v of reached) for (const [a,b] of input) {
        if (a === v) reached.add(b);
        if (b === v) reached.add(a);
    }
    return reached.has(y);
}

it('checks whether each removed edge disconnects its endpoints', () => {
    const { run, check } = example('H08');
    for (const input of lists(edges.filter(([a,b]) => a < b), 5)) {
        const bridges = input.filter(([a,b], i) => !connected(input.filter((_, j) => j !== i), a, b));
        if (run(input) !== bridges.length) throw Error(JSON.stringify(input));
    }
    check('OK');
});

it('compares each circular copy with an immutable source', () => {
    const { run, findings, check } = example('H09');
    for (const bytes of lists([0,1], 5)) {
        if (bytes.length !== 5) continue;
        for (let src = 0; src < 5; src++) for (let dst = 0; dst < 5; dst++) for (let n = 1; n <= 5 - src; n++) {
            const expected = [...bytes];
            for (let i = 0; i < n; i++) expected[(dst + i) % 5] = bytes[src + i];
            if (run(new Uint8Array(bytes), src, dst, n).join() === expected.join()) continue;
            if (src === dst || !bytes.slice(src, src+n).some((_, i) => (dst+i)%5 >= src && (dst+i)%5 < src+n))
                throw Error('Unexpected disjoint or identity mismatch');
            findings.add(dst > src ? 'A' : 'B');
        }
    }
    check('A');
});

it('checks connectivity by traversing only permanent edges after rollback', () => {
    const { run, findings, check } = example('H10');
    for (const base of lists(edges, 2)) for (const t of edges) for (const x of vertices) for (const y of vertices) {
        if (run(base, t, x, y) === connected(base, x, y)) continue;
        if (!base.length) throw Error('Unexpected mismatch without permanent edges');
        findings.add(base.length === 1 ? 'A' : 'B');
    }
    check('B');
});
