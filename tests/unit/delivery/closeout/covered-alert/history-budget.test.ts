import { expect, test } from 'vitest';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HistoryBudget, historyLimits } from '../../../../../server/delivery/closeout/covered-alert/history-budget';

test('proof output reserves remaining aggregate capacity and frees the consumed file', async () => {
    const budget = new HistoryBudget(async () => '', { ...historyLimits, scratch: 10 });
    const root = budget.root();
    writeFileSync(join(root, 'already-retained'), Buffer.alloc(7));
    let path = '';
    try {
        const bytes = await budget.capture(async (output, limit) => {
            path = output;
            expect(limit).toBe(3);
            writeFileSync(output, Buffer.from([0, 1, 2]));
            return '';
        }, 8);
        expect(bytes).toEqual(Buffer.from([0, 1, 2]));
        expect(existsSync(path)).toBe(false);
        await expect(budget.capture(async output => {
            writeFileSync(output, Buffer.alloc(4));
            return '';
        }, 8)).rejects.toThrow(/aggregate limit/);
    } finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});

test('charges four failed fetches and stops all evidence work at the monotonic deadline', async () => {
    let now = 0, calls = 0;
    const budget = new HistoryBudget(async (_program, _args, options) => {
        calls++;
        expect(options?.timeout).toBeLessThanOrEqual(119_999);
        throw new Error('synthetic fetch refusal');
    }, historyLimits, () => now);
    const root = budget.root();
    try {
        for (let i = 0; i < 4; i++) {
            now++;
            await expect(budget.fetch('git', ['fetch'], { cwd: root })).rejects.toThrow(/synthetic fetch refusal/);
        }
        await expect(budget.fetch('git', ['fetch'], { cwd: root })).rejects.toThrow(/fetch attempts/);
        now = historyLimits.ms;
        await expect(budget.execute('git', ['log'])).rejects.toThrow(/deadline/);
        expect(calls).toBe(4);
    } finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});

test('a command failure within the shared budget keeps the runner error', async () => {
    const failure = new Error('Synthetic read failure');
    let now = 0;
    const budget = new HistoryBudget(async () => {
        now += 25;
        throw failure;
    }, historyLimits, () => now);
    try {
        await expect(budget.execute('gh', ['api', 'fixture'], { timeout: 25, readOnly: true })).rejects.toBe(failure);
        expect(budget.remaining()).toBe(historyLimits.ms - 25);
    } finally { await budget.dispose(); }
});

test('timeout cleanup waits for the owned runner and leaves the concurrent observation alone', async () => {
    let resume!: () => void, now = 0;
    const hold = new Promise<void>(resolve => { resume = resolve; });
    const a = new HistoryBudget(async (_program, _args, options) => {
        await hold;
        writeFileSync(join(options!.cwd!, 'late-pack'), 'completed');
        return '';
    }, historyLimits, () => now);
    const b = new HistoryBudget(async () => '');
    const first = a.root(), second = b.root();
    try {
        expect(first).not.toBe(second);
        const rejection = expect(a.fetch('git', ['fetch'], { cwd: first })).rejects.toThrow(/deadline/);
        const disposal = a.dispose();
        expect(existsSync(first)).toBe(true);
        now = historyLimits.ms;
        resume();
        await rejection;
        await disposal;
        expect(existsSync(first)).toBe(false);
        expect(existsSync(second)).toBe(true);
    } finally { resume(); await a.dispose(); await b.dispose(); }
    expect(existsSync(second)).toBe(false);
});

test('an exception while writing bounded output removes its private file and leaves no retained output', async () => {
    const budget = new HistoryBudget(async () => '');
    const root = budget.root();
    let path = '';
    try {
        await expect(budget.capture(async output => {
            path = output;
            writeFileSync(path, 'partial output');
            throw new Error('synthetic writer failure');
        }, 32)).rejects.toThrow(/synthetic writer failure/);
        expect(existsSync(path)).toBe(false);
    } finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
});
