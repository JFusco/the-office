import { existsSync, readdirSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { realHistoryFixture } from './git-history-fixture';
import { HistorySource } from '../../../../../server/delivery/closeout/covered-alert/history-source';
import { pinHistory } from '../../../../../server/delivery/closeout/covered-alert/history-pin';
import { HistoryBudget, historyLimits } from '../../../../../server/delivery/closeout/covered-alert/history-budget';
import { landedFix } from '../../../../../server/delivery/closeout/covered-alert/landed-fix';

afterEach(cleanupFakes);

test('a connected provider list must also match the actual native parents of the original head', async () => {
    const f = realHistoryFixture({ shape: 'rebase' });
    f.history.commits[0] = { sha: f.graph.firstHead, parents: [{ sha: f.graph.previous }] };
    await expect(f.poll()).rejects.toThrow(/single-parent landing/);
    expect(f.diffs).toHaveLength(0);
    expect(f.writes).toHaveLength(0);
});

test('an unchanged pre-merge OID still requires the same exact activity in repeated proof', async () => {
    const f = realHistoryFixture({ shape: 'rebase' });
    const history = new HistorySource(f.execute);
    try {
        const pin = await pinHistory(f.store, history.budget.execute, f.record);
        const read = () => landedFix(f.delivery, f.record, f.owner, '', false, history, pin);
        await expect(read()).resolves.toMatchObject({ previous: f.graph.previous });
        history.seal();
        f.history.activities = [{ ...f.history.activities[0] as object, id: 999 }];
        await expect(read()).rejects.toThrow(/landing evidence changed/);
    } finally { await history.budget.dispose(); }
    expect(f.writes).toHaveLength(0);
});

test('native diff overflow refuses attribution and releases private output', async () => {
    const f = realHistoryFixture({ shape: 'rebase' });
    const budget = new HistoryBudget(f.execute, { ...historyLimits, diff: 128 });
    const history = new HistorySource(f.execute, budget);
    const root = budget.root();
    try {
        const pin = await pinHistory(f.store, budget.execute, f.record);
        await expect(landedFix(f.delivery, f.record, f.owner, '', false, history, pin)).rejects.toThrow(/could not be read completely/);
        expect(readdirSync(root)).toEqual([]);
    } finally { await budget.dispose(); }
    expect(existsSync(root)).toBe(false);
    expect(f.writes).toEqual([]);
});
