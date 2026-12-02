import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { fixedPrewriter, prewriterOwner } from '../../../../../server/delivery/closeout/covered-alert/prewriter';
import { prewriterFixture } from './provider-fixture';
afterEach(cleanupFakes);
test.each([true, false])('settles an active first-writer handoff with a known fixed timestamp %s', async (known) => {
    const f = prewriterFixture(known),
        { job, record, delivery } = f;
    expect(fixedPrewriter(delivery, job, record)?.state).toBe('fixed');
    delete (job as any).dependabotWriterWait;
    expect(fixedPrewriter(delivery, job, record)).toBeUndefined();
    await f.poll();
    expect(f.writes).toEqual([]);
    Object.assign(job, { dependabotWriterWait: { fixedHandoff: true } });
    await f.poll();
    expect(record.covered?.retired?.fixedAt).toBe(f.alert.fixed_at);
    expect(record.covered?.worker).toBe('');
});

test.each([1, 3])('a fix after the saved observation on alert read %s creates neither close Effect', async (read) => {
    const f = prewriterFixture();
    let reads = 0;
    f.delivery.execute = async (program, args, options) => {
        if (args[1]?.endsWith('/dependabot/alerts/' + f.record.alert) && ++reads === read) {
            f.alert.fixed_at = '2026-11-03T00:00:00Z';
        }
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/observation/);
    expect(f.writes).toEqual([]);
    for (const key of ['close-comment', 'close'])
        expect(f.store.getEffect('harness:' + f.record.id + ':' + key)).toBeUndefined();
});

test('owner discovery skips a confirmed later merge and holds on unreadable plausible candidates', async () => {
    const f = prewriterFixture();
    const later = {
        ...f.owner, id: 'later', pr: 131, key: 'GH-130', branch: 'renovate/later',
        prUrl: 'https://github.com/' + f.store.project.repository + '/pull/131', mergeCommit: '9'.repeat(40)
    };
    const pull = {
        ...f.pr, number: later.pr, html_url: later.prUrl, merge_commit_sha: later.mergeCommit,
        head: { ...f.pr.head, ref: later.branch }, merged_at: '2026-11-02T12:00:00Z'
    };
    f.delivery.jobs.push(later);
    let fail = 0;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'log' && args.includes('-n')) return later.mergeCommit + '\n' + f.owner.mergeCommit + '\n';
        if (fail && args[1]?.endsWith('/pulls/' + fail)) throw new Error('Incomplete provider read');
        if (args[1]?.endsWith('/pulls/' + later.pr)) return JSON.stringify(pull);
        return f.execute(program, args, options);
    };
    const select = () => prewriterOwner(f.delivery, f.record, f.hint);
    expect((await select()).owner).toBe(f.owner);
    fail = f.owner.pr;
    await expect(select()).rejects.toThrow('Incomplete provider read');
    fail = 0;
    pull.base = { ...pull.base, ref: 'elsewhere' };
    await expect(select()).rejects.toThrow(/no confirmed merge/);
});
