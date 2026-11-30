import { afterEach, expect, test } from 'vitest';
import { publishCandidate } from '../../../../server/delivery/publication/publish-pr';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { cleanupFakes, REPOSITORY } from '../support/fake-github';
import { markedPublication } from '../support/marker-publication';

afterEach(cleanupFakes);

/** The PR still shows its opening base. A marked README commit is already published on its branch. */
function staleSnapshot() {
    const f = markedPublication();
    const published = f.commit({ 'README.md': 'published docs\n' }, 'docs: packaged readme [skip release]');
    f.git(['checkout', '-q', 'main']);
    const target = f.commit({ 'wiki/main.md': 'target\n' }, 'docs: target wiki [skip release]');
    f.git(['checkout', '-q', f.job.branch]);
    f.git(['merge', '-q', '--no-ff', '-m', 'chore: update base', target]);
    f.at(f.git(['rev-parse', 'HEAD']).trim());
    f.job.pr = 192;
    f.state.remote[f.job.branch] = published;
    f.state.targetTip = target;
    const repo = { full_name: REPOSITORY };
    f.state.prs.push({ number: 192, state: 'open', draft: true, html_url: `https://github.com/${REPOSITORY}/pull/192`,
        base: { ref: 'main', sha: f.base, repo }, head: { ref: f.job.branch, sha: published, repo } });
    const run = (beforeRead?: (pairRead: number) => void) => {
        let reads = 0;
        const execute: typeof f.execute = (program, args, options) => {
            if (program === 'git' && args[0] === 'ls-remote' && args.includes('refs/heads/main')) beforeRead?.(++reads);
            return f.execute(program, args, options);
        };
        return claimedDelivery(f.store, f.job, () => publishCandidate(f.store, execute, f.delivery.jobs, f.job, f.root));
    };
    const effect = () => f.store.getEffect(`harness:${f.job.id}:push:${f.job.head}`);
    const pushes = () => f.provider.filter(call => call.startsWith('git push ')).length;
    return { ...f, published, target, run, effect, pushes };
}

test('publishes the unmarked base merge once, excluding already published and imported markers', async () => {
    const f = staleSnapshot();
    expect(await f.run()).toMatchObject({ pr: 192, pushed: true, created: false });
    expect(f.effect()).toMatchObject({ status: 'verified', receipt: { head: f.job.head } });
    expect(f.state.prs[0].head.sha).toBe(f.job.head);
    expect(await f.run()).toMatchObject({ pushed: false, created: false });
    expect(f.pushes()).toBe(1);
    expect(f.npm).toEqual([]);
});

test.each(['ahead', 'rewound', 'unknown', 'changed branch'] as const)('refuses %s live refs before creating an intent', async problem => {
    const f = staleSnapshot();
    if (problem === 'ahead') {
        f.git(['checkout', '-q', 'main']);
        f.state.targetTip = f.commit({ 'wiki/next.md': 'next\n' }, 'docs: next');
        f.git(['checkout', '-q', f.job.branch]);
    } else if (problem === 'rewound') {
        f.state.prs[0].base.sha = f.published; // In the candidate, but not an ancestor of the live target.
    } else if (problem === 'unknown') f.state.targetTip = 'f'.repeat(40);
    else f.state.remote[f.job.branch] = f.base;
    await expect(f.run()).rejects.toThrow('remote refs moved');
    expect(f.effect()).toBeFalsy();
    expect(f.pushes()).toBe(0);
});

test.each([[2, 'target'], [3, 'branch']] as const)('detects drift at ref read %i before sending the push', async (read, ref) => {
    const f = staleSnapshot();
    await expect(f.run(n => {
        if (n !== read) return;
        if (ref === 'target') f.state.targetTip = f.base;
        else f.state.remote[f.job.branch] = f.base;
    })).rejects.toThrow('remote refs moved');
    if (read === 2) expect(f.effect()).toBeFalsy();
    else expect(f.effect()).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.pushes()).toBe(0);
    expect(f.npm).toEqual([]);
});

test.each(['README.md', 'wiki/new.md'])('classifies a new marked change to %s after binding current main', async path => {
    const f = staleSnapshot();
    f.at(f.commit({ [path]: 'new content\n' }, 'docs: new change [skip release]'));
    if (path === 'README.md') {
        await expect(f.run()).rejects.toMatchObject({ evidence: { reason: 'marked-package-change' } });
        expect(f.effect()).toBeFalsy();
        expect(f.pushes()).toBe(0);
    } else {
        await expect(f.run()).resolves.toMatchObject({ pushed: true });
        expect(f.effect()).toMatchObject({ status: 'verified' });
    }
    expect(f.npm.some(call => call.args.includes('pack'))).toBe(true);
});
