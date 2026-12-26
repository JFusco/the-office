import { expect, it } from 'vitest';
import { example, sequences } from './example';

it('M01 compares every pair of feeds with one global sort after visibility filtering', () => {
    type Slot = [number, boolean] | null;
    const { run, verify } = example<(red: Slot[], blue: Slot[]) => string[]>('M01');
    const slots: Slot[] = [null, [0,false], [0,true], [1,false], [1,true]];
    const feeds = slots.flatMap(a => slots.flatMap(b => slots.map(c => [a,b,c])));
    for (const red of feeds) for (const blue of feeds) {
        const expected: string[] = [];
        for (const time of [1, 0]) for (let id = 0; id < 3; id++) {
            if (red[id]?.[0] === time && red[id]?.[1]) expected.push('red/' + id);
            if (blue[id]?.[0] === time && blue[id]?.[1]) expected.push('blue/' + id);
        }
        if (JSON.stringify(run(red, blue)) !== JSON.stringify(expected)) throw Error(JSON.stringify([red, blue]));
    }
    verify('OK');
});

it('M04 checks every partial delivery order against the release rule', () => {
    type Update = [number, string, number, string];
    const { run, verify, modules } = example<(events: Update[]) => boolean>('M04');
    const events: Update[] = [
        [1,'lint',3,'pass'], [1,'test',2,'fail'],
        [2,'lint',1,'pass'], [2,'lint',2,'running'],
        [2,'lint',2,'fail'], [2,'test',1,'fail'],
        [2,'test',2,'running'], [2,'test',2,'pass'],
    ];
    expect(modules.get('events.cjs')).toMatchObject({ catalog: events });
    // With this catalog lint can only pass on its first attempt and test on its second.
    function check(order: Update[]) {
        const lint = order.includes(events[2]) && !order.includes(events[3]) && !order.includes(events[4]);
        if (run(order) !== (lint && order.includes(events[7]))) throw Error(JSON.stringify(order));
        for (const update of events) if (!order.includes(update)) check([...order, update]);
    }
    check([]);
    verify('OK');
});

it('M05 prices both plans by integer minute arithmetic with exact half-up ties', () => {
    const { run, found, verify } = example<(plan: string, a: number, b: number) => number>('M05');
    for (const [plan, rate] of [['basic', 2010], ['plus', 2870]] as const) {
        for (let a = 1; a <= 30; a++) for (let b = 1; b <= 30; b++) {
            const expected = Math.floor(((a + b) * rate + 30) / 60);
            const gap = expected - run(plan, a, b);
            if (gap === 1) found.add(plan === 'basic' ? 'A' : 'B');
            else if (gap !== 0) throw Error(JSON.stringify([plan,a,b]));
        }
    }
    expect(run('plus', 27, 30)).toBe(2726);
    verify('B');
});

it('M08 compares every UTC minute to the local start night of its quiet period', () => {
    const { run, found, verify } = example<(day: number, minute: number, offset: number) => boolean>('M08');
    for (const offset of [-300, 330]) for (let d = 0; d < 7; d++) for (let m = 0; m < 1440; m++) {
        const local = new Date(Date.UTC(2026, 0, 5 + d, 0, m + offset)); // Jan 5 is Monday.
        const hour = local.getUTCHours(), day = local.getUTCDay(); // Sunday = 0
        const muted = (hour >= 22 && day <= 4) || (hour < 7 && day >= 1 && day <= 5);
        const actual = run(d, m, offset);
        if (actual !== muted) found.add(actual ? 'A' : 'B');
    }
    expect(run(0, 89, 330)).toBe(false);
    verify('B');
});

it('M10 compares every pair of byte cuts to parsing the complete Unicode message', () => {
    const { run, verify } = example<(s: string, i: number, j: number) => string[]>('M10');
    for (const text of sequences('xé🐝\r\n', 4)) {
        const expected = text.split(/\r?\n/);
        if (!expected.at(-1)) expected.pop();
        const size = Buffer.byteLength(text);
        for (let i = 0; i <= size; i++) for (let j = i; j <= size; j++) {
            if (JSON.stringify(run(text, i, j)) !== JSON.stringify(expected)) throw Error(JSON.stringify([text, i, j]));
        }
    }
    verify('OK');
});
