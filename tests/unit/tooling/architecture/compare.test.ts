import { expect, test } from 'vitest';
import { audit } from '../../../../scripts/architecture/audit';
import { compare } from '../../../../scripts/architecture/compare';

const scan = (data: Record<string, string>) => audit(new Map(Object.entries(data)));
const empty = scan({});
const subject = 'server/work/read.ts';
const unit = 'tests/unit/work/status.test.ts';
const fn = 'export function read() { return 42; }';
const imported = "import { read } from '../../../server/work/read'; test('reads', () => expect(read()).toBe(42))";

test('requires a real unit import for new function bodies and retains existing evidence', () => {
    const untested = scan({ [subject]: fn });
    const tested = scan({ [subject]: fn, [unit]: imported });
    expect(compare(empty, untested).errors[0]).toContain('focused unit test');
    expect(compare(empty, tested).errors).toEqual([]);
    expect(compare(untested, untested).errors).toEqual([]);
    expect(compare(tested, untested).errors).toHaveLength(1);
    for (const fake of [imported.replace('import {', 'import type {'), imported.split(';')[0], imported.replace('test(', 'test.skip(')])
        expect(compare(empty, scan({ [subject]: fn, [unit]: fake })).errors).toHaveLength(1);
});
test('compares definitions as a multiset, permitting a field edit and re-export', () => {
    const shared = (text: string) => scan({ 'src/shared.ts': text });
    const base = shared('export interface Work {}');
    expect(compare(base, shared('export interface Work { id: string } export { x } from "./contracts/x"')).errors).toEqual([]);
    for (const extra of ['interface Work {}', 'type Other = Work', 'const x = 2; export {x}'])
        expect(compare(base, shared('export interface Work {} ' + extra)).errors[0]).toContain('src/contracts/');
});
test('length alone never blocks or flags a change, and long modules still need unit evidence', () => {
    const source = (lines: number) => '// context\n'.repeat(lines - 1) + fn;
    const tested = (lines: number) => scan({ [subject]: source(lines), [unit]: imported });
    const clean = { errors: [], review: [] };
    expect(compare(empty, tested(500))).toEqual(clean);
    expect(compare(tested(300), tested(301))).toEqual(clean);
    expect(compare(tested(301), tested(500))).toEqual(clean);
    expect(compare(empty, scan({ [subject]: source(500) })).errors).toEqual([expect.stringContaining('focused unit test')]);
});
test('rejects a new or expanded static cycle, even when an old group disappears', () => {
    const pair = { 'server/a.ts': "import './b'", 'server/b.ts': "import './a'" };
    const base = scan(pair);
    expect(compare(empty, base).errors).toHaveLength(1);
    expect(compare(base, base).errors).toEqual([]);
    const larger = scan({ ...pair, 'server/b.ts': "import './c'", 'server/c.ts': "import './a'" });
    expect(compare(base, larger).errors[0]).toContain('server/c.ts');
    expect(compare(larger, base).errors).toEqual([]);
    expect(compare(base, scan({ 'server/x.ts': "import './x'" })).errors).toHaveLength(1);
    const renamed = scan({ 'server/a.ts': "import './c'", 'server/c.ts': "import './a'" });
    expect(compare(base, renamed, new Map([['server/c.ts','server/b.ts']])).errors).toEqual([]);
});
test('allows splitting a cycle, flags internal edges and blocks rejoining the groups', () => {
    const separate = {
        'server/a.ts': "import './b'", 'server/b.ts': "import './a'",
        'server/c.ts': "import './d'", 'server/d.ts': "import './c'",
    };
    const oneWay = { ...separate, 'server/b.ts': "import './a'; import './c'" };
    const joined = { ...oneWay, 'server/d.ts': "import './c'; import './a'" };
    const internal = { ...joined, 'server/a.ts': "import './b'; import './d'" };
    expect(compare(scan(separate), scan(oneWay))).toEqual({ errors: [], review: [] });
    expect(compare(scan(joined), scan(oneWay))).toEqual({ errors: [], review: [] });
    expect(compare(scan(oneWay), scan(joined)).errors).toEqual([expect.stringContaining('expanded static cycle')]);
    expect(compare(scan(joined), scan(internal))).toEqual({
        errors: [], review: [expect.stringContaining('server/a.ts -> server/d.ts')],
    });
});
test('flags repeated bodies, explicit any and candidate writes for review', () => {
    const body = 'function call(x:any) { const text = "' + 'a'.repeat(160) +
        '"; execute("git", ["push"]); return text + x }';
    const data = scan({ 'server/a.ts': body, 'server/b.ts': body });
    const review = compare(empty, data).review.join(' ');
    expect(review).toContain('repeated logic');
    expect(review).toContain('Trace dispatch');
    expect(review).toContain('explicit any');
    expect(compare(data, data)).toEqual({ errors: [], review: [] });
});

test('removing an inherited stale exception repairs the check', () => {
    const current = scan({ [subject]: fn, [unit]: imported });
    const stale = JSON.stringify({ [subject]: { test: unit, reason: 'Used to reach through a caller' } });
    expect(compare(current, current, new Map(), '{}', stale).errors).toEqual([]);
    expect(() => compare(current, current, new Map(), stale)).toThrow('stale');
});

test('a registered Node script test provides direct evidence', () => {
    const data = scan({
        'scripts/wiki/reconcile-merges.cjs': fn,
        'scripts/wiki/reconcile-merges.test.cjs': "const cmd=require('./reconcile-merges.cjs'); test('case', () => cmd.read())",
    });
    expect(compare(empty, data).errors).toEqual([]);
});
