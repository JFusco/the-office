import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { HistorySource } from '../../../../../server/delivery/closeout/covered-alert/history-source';
import { pinHistory } from '../../../../../server/delivery/closeout/covered-alert/history-pin';
import { realHistoryFixture } from './git-history-fixture';

afterEach(cleanupFakes);

test.each(['failed probe', 'unexpected type', 'unexpected output'] as const)('a %s cannot select scratch even for a missing target', async fault => {
    const f = realHistoryFixture({ stale: 'merge-present' });
    f.delivery.execute = (program, args, options) => {
        if (args.includes('--batch-check=%(objectname) %(objecttype)') && options?.input === f.graph.landing + '\n') {
            if (fault === 'failed probe') return Promise.reject(new Error('Synthetic cat-file failure'));
            return Promise.resolve(f.graph.landing + (fault === 'unexpected type' ? ' blob\n' : ' commit\nspurious\n'));
        }
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/could not be verified|could not be read completely/);
    expect(f.downloads).toHaveLength(0);
    expect(f.writes).toHaveLength(0);
});

test('a required local head lost after sealing asks for a fresh observation', async () => {
    const f = realHistoryFixture({ shape: 'rebase' });
    let lost = false;
    const history = new HistorySource((program, args, options) => lost && args.includes('--batch-check=%(objectname) %(objecttype)') &&
        options?.input === f.graph.head + '\n' ? Promise.resolve(f.graph.head + ' missing\n') : f.execute(program, args, options));
    try {
        const pin = await pinHistory(f.store, history.budget.execute, f.record);
        const pull = { number: f.owner.pr, merge: f.graph.landing, head: f.graph.head };
        await history.git(pin, pull);
        history.seal();
        lost = true;
        await expect(history.git(pin, pull)).rejects.toThrow(/missing after the source was sealed/);
        expect(f.downloads).toHaveLength(0);
    } finally { await history.budget.dispose(); }
});

test('a missing original PR head is fetched once and stays available for repeated proof', async () => {
    const f = realHistoryFixture({ shape: 'rebase', stale: 'head-missing' });
    await f.poll();
    expect(f.downloads.map(call => call.args.at(-1))).toEqual([
        'refs/heads/main:refs/office/target', 'refs/pull/' + f.owner.pr + '/head:refs/office/pull/' + f.owner.pr,
    ]);
    expect(f.writes).toEqual(['note', 'close']);
});
