import { expect, test } from 'vitest';
import { APP, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { actions, branch, head, providerFixture, repo, web } from './trial-provider-fixture';

const routes = ['issue', 'push', 'draft', 'ready', 'merge'] as const;

test.each(routes)('a supervised %s sends once as the App and independently reads the actual transition', async kind => {
    const f = await providerFixture(kind);
    const proof = await f.qualify();
    const principal = 'app:' + APP.installationId;
    expect(f.writes).toHaveLength(1);
    expect(f.writes[0].principal).toBe(principal);
    expect(f.reads.at(-1)?.principal).toBe(principal);
    expect(f.reads.filter(r => r.path === 'user').map(r => r.principal)).toContain('operator');
    const record = kind === 'issue' ? web + '/issues/12' : kind === 'push' ? repo + ':' + branch + '@' + head : web + '/pull/13';
    expect(proof).toMatchObject({ status: 'verified', receipt: { record }, qualification: {
        record, actor: { id: APP.botId, login: APP.botLogin }, observedAt: f.store.clock.now().toISOString(),
    } });
    expect(JSON.stringify([proof, f.reads, f.writes])).not.toContain(SYNTHETIC_TOKEN);
    const { program, args, input } = f.writes[0];
    if (kind === 'issue') {
        expect(args).toEqual(['issue', 'create', '--repo', repo, '--title', actions.issue.title, '--body-file', '-',
            '--label', 'area:ui', '--label', 'bug']);
        expect(input).toBe(actions.issue.body);
    } else if (kind === 'push') {
        expect(program).toBe('git');
        expect(args).toEqual(['push', '--porcelain', '--no-follow-tags', '--recurse-submodules=no',
            '--force-with-lease=refs/heads/' + branch + ':', 'origin', head + ':refs/heads/' + branch]);
    } else if (kind === 'draft') {
        expect(args).toEqual(['api', 'repos/' + repo + '/pulls', '--method', 'POST', '--input', '-']);
        expect(JSON.parse(input!)).toEqual({ head: branch, base: 'main', draft: true, title: actions.draft.title, body: actions.draft.body });
    } else {
        expect(args).toEqual(['pr', kind, '13', '--repo', repo, ...(kind === 'merge' ? ['--merge', '--match-head-commit', head] : [])]);
    }
});

test.each(routes)('a lost %s response settles by App reads only, even after another invocation', async kind => {
    const f = await providerFixture(kind);
    f.state.lose = true;
    await expect(f.qualify()).rejects.toThrow();
    const row = f.store.getEffect(f.id);
    expect(row).toMatchObject({ status: 'uncertain', receipt: null });
    expect(JSON.stringify(row)).not.toContain(SYNTHETIC_TOKEN);
    await expect(f.qualify()).rejects.toThrow();
    f.reads.length = 0;
    await expect(f.trial.reconcile(f.id)).resolves.toMatchObject({ status: 'verified' });
    expect(f.writes).toHaveLength(1);
    expect(new Set(f.reads.map(r => r.principal))).toEqual(new Set(['app:' + APP.installationId]));
});
