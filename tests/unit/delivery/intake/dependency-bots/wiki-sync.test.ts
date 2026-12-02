import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD, REPOSITORY } from '../../support/fake-github';
import { wikiSync } from '../../../../../server/delivery/intake/dependency-bots/wiki-sync';
import { adoptDependencyBot } from '../../../../../server/delivery/intake/dependency-bots/adopt';
import { automationMergePolicy } from '../../../../../server/delivery/readiness/automation-merge';
import { dependabotReviewGuidance } from '../../../../../server/delivery/intake/dependabot/review-guidance';
import { trackingMarker } from '../../../../../server/delivery/intake/dependabot/tracking-issue';
import { HOLDS } from '../../../../../server/office/config';

afterEach(() => { cleanupFakes(); delete HOLDS['GH-314']; });
function fixture(card: string | null = 'review', { repository = REPOSITORY, number = 314, source = 139 } = {}) {
    const f = fakeGitHub(5, { repository });
    f.store.state.coordination!.enabled = true;
    f.store.project.autoAdopt = ['wiki-sync'];
    f.state.cards = card ? [{ id: 'pr-card', kind: 'PullRequest', number, status: card }] : [];
    Object.assign(f.state.issue, { title: '', body: '', assignees: [] });
    const pr = { number, html_url: `https://github.com/${repository}/pull/${number}`, state: 'open', draft: false, commits: 1, changed_files: 2,
        user: { login: 'JFusco', id: 486049 }, title: `docs(wiki): reconcile PR #${source}`, body: `Automated, reviewable wiki reconciliation for merged PR #${source}.`,
        head: { sha: HEAD, ref: `bot/wiki-sync/${source}`, repo: { full_name: repository } }, base: { ref: 'main', sha: BASE, repo: { full_name: repository } } };
    f.state.prs.push(pr);
    const actor = { login: 'github-actions[bot]', id: 41898282 };
    const commit = { author: { ...actor }, committer: { ...actor } };
    const files: any[] = [{ filename: 'wiki/journal/source.md' }, { filename: 'scripts/wiki/graph/data/graph.json' }];
    const parent = { merged: true, merged_at: '2026-11-07T15:37:10Z', base: { ref: 'main' }, head: { ref: 'codex/profile' } };
    // Board writes are GraphQL mutations, which the fake's call log does not show as POST or PATCH.
    const mutations: string[] = [];
    const execute = async (program: string, args: string[], options?: any) => {
        if (args[1] === 'graphql' && /^\s*mutation\b/.test(JSON.parse(options?.input || '{}').query || '')) mutations.push(options.input);
        if (args[1]?.includes(`/pulls/${number}/commits?`)) return JSON.stringify([[{ ...commit, sha: pr.head.sha }]]);
        if (args[1]?.includes(`/pulls/${number}/files?`)) return JSON.stringify([files]);
        if (args[1]?.endsWith(`/pulls/${source}`)) return JSON.stringify(parent);
        return f.execute(program, args, options);
    };
    const adopt = (run = execute) => adoptDependencyBot(f.store, run, f.delivery.jobs, f.store.state.coordination!.pickup!, wikiSync);
    const writes = () => [...f.state.calls.filter(call => /POST|PATCH/.test(call)), ...mutations];
    return { f, pr, files, commit, parent, execute, adopt, writes };
}

test.each(['review', 'ready', 'backlog', null])('canonical wiki PR in %s gets one linked issue and ordinary current-head review', async lane => {
    const { f, pr, adopt, writes } = fixture(lane);
    await adopt();
    expect(f.state.issue).toMatchObject({ title: '[Task] Merge wiki-sync PR #314', assignees: [{ login: 'JFusco' }] });
    expect(f.state.issue.body).toContain(trackingMarker(314, 'wiki-sync')); expect(f.state.issue.body).toContain('wiki reconciliation');
    expect(pr.body).toContain('Closes #5'); expect(f.state.cards.every(card => card.status === 'review')).toBe(true);
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ bot: 'wiki-sync', issue: 5, status: 'adopted' });
    await f.delivery.discover([{ key: 'GH-5', url: f.issueUrl }] as any);
    expect(f.delivery.jobs[0]).toMatchObject({ existingPR: true, pr: 314, stage: 'prepare-pr' });
    expect(dependabotReviewGuidance(f.store, { ...f.delivery.jobs[0], stage: 'lead-pr' })).toBe('');
    const count = writes().length; await adopt(); expect(writes()).toHaveLength(count);
});
test.each(['block', 'done', 'progress'])('wiki adoption preserves a human %s lane', async lane => {
    const { adopt, writes } = fixture(lane); await adopt(); expect(writes()).toHaveLength(0);
});
test('by default a hands-off project adopts a canonical wiki PR In review', async () => {
    const { f, pr, adopt } = fixture('review');
    delete f.store.project.autoAdopt;
    await adopt();
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ bot: 'wiki-sync', issue: 5, status: 'adopted' });
    expect(pr.body).toContain('Closes #5');
});
test.each(['not-opted-in', 'pin-courier-only', 'paused', 'draining', 'held', 'pickup-disabled'])('wiki PR in review waits when %s', async scenario => {
    const { f, adopt, writes } = fixture();
    if (scenario === 'not-opted-in') f.store.project.autoAdopt = [];
    if (scenario === 'pin-courier-only') f.store.project.autoAdopt = ['pin-courier'];
    if (scenario === 'paused') f.store.state.paused = true;
    if (scenario === 'draining') f.store.state.draining = true;
    if (scenario === 'held') HOLDS['GH-314'] = 'Joe hold';
    if (scenario === 'pickup-disabled') f.store.state.coordination!.pickup!.enabled = false;
    await adopt(); expect(writes()).toHaveLength(0);
});
test.each(['wrong-author-id', 'draft', 'fork', 'base', 'branch', 'title', 'parent-open', 'parent-base', 'recursive-parent', 'commit-author', 'commit-committer', 'missing-commits', 'missing-files', 'source-file', 'renamed-source', 'traversal'])('qualification refuses %s before any adoption mutation', async scenario => {
    const { f, pr, files, parent, commit, execute, adopt, writes } = fixture();
    if (scenario === 'wrong-author-id') pr.user.id = 1;
    if (scenario === 'draft') pr.draft = true;
    if (scenario === 'fork') pr.head.repo.full_name = 'another/repo';
    if (scenario === 'base') pr.base.ref = 'release';
    if (scenario === 'branch') pr.head.ref = 'bot/wiki-sync/139/other';
    if (scenario === 'title') pr.title = 'docs(wiki): reconcile PR #138';
    if (scenario === 'parent-open') parent.merged = false;
    if (scenario === 'parent-base') parent.base.ref = 'release';
    if (scenario === 'recursive-parent') parent.head.ref = 'bot/wiki-sync/138';
    if (scenario === 'commit-author') commit.author.id = 1;
    if (scenario === 'commit-committer') commit.committer.login = 'human';
    if (scenario === 'missing-commits') pr.commits = 2;
    if (scenario === 'missing-files') pr.changed_files = 3;
    if (scenario === 'source-file') files[0].filename = 'server/index.ts';
    if (scenario === 'renamed-source') files[0].previous_filename = 'server/index.ts';
    if (scenario === 'traversal') files[0].filename = 'wiki/../server.md';
    expect(await wikiSync.refusal(f.store, execute, pr)).not.toBe('');
    await adopt(); expect(writes()).toHaveLength(0);
});
test.each(['docs(wiki): reconcile missed merges', 'docs(wiki): weekly issue and merge reconciliation', 'docs(wiki): reconcile missed merges [skip release]', 'docs(wiki): weekly issue and merge reconciliation [skip release]'])('canonical maintenance PR %s qualifies without inventing a parent', async title => {
    const { f, pr, execute, adopt } = fixture(); pr.head.ref = 'bot/wiki-maintenance'; pr.title = title;
    pr.body = title.includes('weekly') ? 'Automated, reviewable weekly refresh of cited issue state and missed merge reconciliation. Processed 2 merged PRs.' : 'Automated, reviewable batch wiki reconciliation. Processed 2 merged PRs.';
    expect(await wikiSync.refusal(f.store, execute, pr)).toBe(''); await adopt(); expect(f.store.state.coordination!.adoptions![0].status).toBe('adopted');
});
test('a head or qualification change at the write boundary cannot create an issue', async () => {
    const { f, pr, execute, adopt, writes } = fixture();
    const changed = async (program: string, args: string[], options?: any) => args[1]?.endsWith('/pulls/314') ? JSON.stringify({ ...pr, head: { ...pr.head, sha: 'e'.repeat(40) } }) : execute(program, args, options);
    await adopt(changed); expect(writes()).toHaveLength(0); expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ status: 'blocked' });
});
test('list responses without counts are qualified against detailed current metadata', async () => {
    const { f, pr, execute } = fixture();
    expect(await wikiSync.refusal(f.store, execute, { ...pr, commits: undefined, changed_files: undefined })).toBe('');
});
test('an existing unrelated closing reference never creates another issue', async () => {
    const { pr, adopt, writes } = fixture(); pr.body += '\nCloses #42';
    await adopt(); expect(writes()).toHaveLength(0);
});
test('a workflow rebase reuses its wiki tracking issue and restores the closing link once', async () => {
    const { f, pr, adopt } = fixture(); await adopt(); await f.delivery.discover([{ key: 'GH-5', url: f.issueUrl }] as any);
    pr.head.sha = 'e'.repeat(40); pr.body = 'Automated, reviewable wiki reconciliation for merged PR #139.';
    await adopt(); expect(pr.body).toContain('Closes #5'); expect(f.state.calls.filter(call => call.includes('POST') && call.includes('/issues '))).toHaveLength(1);
    const count = f.state.calls.filter(call => call.includes('PATCH')).length; await adopt(); expect(f.state.calls.filter(call => call.includes('PATCH'))).toHaveLength(count);
});
test('a lost issue-create response is settled by read-back without duplicate issue creation', async () => {
    const { f, execute, adopt } = fixture(); let lost = false;
    const run = async (program: string, args: string[], options?: any) => {
        const result = await execute(program, args, options);
        if (!lost && args[1]?.endsWith('/issues') && args.includes('POST')) { lost = true; throw new Error('Lost response after dispatch'); }
        return result;
    };
    await adopt(run); await adopt(run);
    expect(f.state.calls.filter(call => call.includes('POST') && call.includes('/issues '))).toHaveLength(1);
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ status: 'adopted', issue: 5 });
});
const MARKED = 'docs(wiki): reconcile PR #139 [skip release]';
test('a numbered wiki PR titled with the [skip release] marker qualifies and is adopted automatically', async () => {
    const { f, pr, execute, adopt, writes } = fixture(); pr.title = MARKED;
    expect(await wikiSync.refusal(f.store, execute, pr)).toBe('');
    await adopt();
    expect(writes().some(write => write.includes('updateProjectV2ItemFieldValue'))).toBe(true);
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ bot: 'wiki-sync', issue: 5, status: 'adopted' });
    expect(f.state.calls.filter(call => call.includes('POST') && call.includes('/issues '))).toHaveLength(1);
    expect(f.state.cards.map(card => [card.kind, card.status]).sort()).toEqual([['Issue', 'review'], ['PullRequest', 'review']]);
});
test.each([
    ['bot/wiki-sync/139', 'docs(wiki): reconcile PR #138 [skip release]'],
    ['bot/wiki-sync/139', 'docs(wiki): reconcile PR #139 [skip ci]'],
    ['bot/wiki-sync/139', 'docs(wiki): reconcile PR #139 and more'],
    ['bot/wiki-sync/139', 'docs(wiki): reconcile PR #139[skip release]'],
    ['bot/wiki-sync/139', 'docs(wiki): reconcile PR #139 [skip release] [skip release]'],
    ['bot/wiki-sync/139', 'docs(wiki): reconcile PR #139 [skip release] '],
    ['bot/wiki-sync/139', 'Re: docs(wiki): reconcile PR #139 [skip release]'],
    ['bot/wiki-maintenance', 'docs(wiki): reconcile missed merges [skip ci]'],
])('on %s, the title %j is refused before any adoption write', async (ref, title) => {
    const { f, pr, execute, adopt, writes } = fixture(); pr.head.ref = ref; pr.title = title;
    if (ref === 'bot/wiki-maintenance') pr.body = 'Automated, reviewable batch wiki reconciliation. Processed 2 merged PRs.';
    expect(await wikiSync.refusal(f.store, execute, pr)).not.toBe('');
    await adopt(); expect(writes()).toHaveLength(0);
});
test('automationMergePolicy accepts an adopted wiki PR whose title carries the marker', async () => {
    const { f, pr, execute, adopt } = fixture(); await adopt();
    await f.delivery.discover([{ key: 'GH-5', url: f.issueUrl }] as any);
    const job = f.delivery.jobs.find(j => j.key === 'GH-5' && j.pr === 314)!;
    pr.title = MARKED;
    f.delivery.execute = execute as any;
    expect(await automationMergePolicy(f.delivery, { ...job, head: pr.head.sha }, pr)).toBe('wiki-sync');
});
test('a refused wiki adoption whose marked PR qualifies is adopted on the next poll and its outbox item resolves', async () => {
    const { f, pr, adopt } = fixture(); pr.title = MARKED;
    const detail = 'wiki-sync PR #314 was not adopted automatically: the wiki PR does not match its source merge. Handle it manually.';
    f.store.state.coordination!.adoptions = [{ id: 'refused-314', bot: 'wiki-sync', pr: 314, url: pr.html_url, title: pr.title, issue: 0, status: 'refused', detail, at: '2026-11-24T00:00:00.000Z' }];
    f.store.emit('wiki-sync-refused', detail, 'pm', '');
    expect(f.store.state.outbox.find(item => item.id === 'dependabot:314')).toMatchObject({ status: 'open' });
    await adopt();
    expect(f.store.state.coordination!.adoptions).toEqual([expect.objectContaining({ id: 'refused-314', status: 'adopted', issue: 5 })]);
    expect(f.store.state.outbox.find(item => item.id === 'dependabot:314')).toMatchObject({ status: 'resolved' });
});

const DESIGN_BRAIN = 'JFusco/ui-design-brain';
const DESIGN_GRAPH = 'scripts/graph/data/graph.json';
const observedMerges = [
    { number: 165, source: 110, sha: '7ccb6855ea7f0ba32489a5a219cb464b45d74247', branch: 'renovate/lock-file-maintenance' },
    { number: 166, source: 108, sha: 'b3d85957d3d4f35f18ca64225b602a20b1048451', branch: 'renovate/github-actions-maintenance' },
];
function designBrainFixture(merge = observedMerges[0]) {
    const x = fixture('review', { repository: DESIGN_BRAIN, number: merge.number, source: merge.source });
    x.pr.title = `docs(wiki): reconcile merged PR #${merge.source}`;
    x.pr.head.sha = merge.sha;
    x.parent.head.ref = merge.branch;
    x.files[0].filename = 'wiki/journal/2026-07-30-add-stat-pattern.md';
    x.files[1].filename = DESIGN_GRAPH;
    if (merge.number === 166) x.files.push({ filename: 'wiki/topics/graph-wiki-subsystem.md' });
    x.pr.changed_files = x.files.length;
    return x;
}

test.each(observedMerges)('UI Design Brain #$number is adopted and qualified for merge on its generated head', async merge => {
    const { f, pr, execute, adopt } = designBrainFixture(merge);
    await adopt();
    expect(f.store.state.coordination!.adoptions).toMatchObject([{ pr: merge.number, issue: 5, status: 'adopted' }]);
    expect(f.state.issue.body).toContain(trackingMarker(merge.number, 'wiki-sync'));
    expect(f.state.calls.filter(call => call.includes('POST') && call.includes('/issues '))).toHaveLength(1);
    expect(pr.body).toContain('Closes #5');
    expect(f.state.cards).toEqual(expect.arrayContaining([
        expect.objectContaining({ kind: 'PullRequest', number: merge.number, status: 'review' }),
        expect.objectContaining({ kind: 'Issue', number: 5, status: 'review' }),
    ]));
    await f.delivery.discover([{ key: 'GH-5', url: f.issueUrl }] as any);
    const job = f.delivery.jobs.find(j => j.pr === merge.number)!;
    expect(job).toMatchObject({ existingPR: true, key: 'GH-5' });
    f.delivery.execute = execute;
    expect(await automationMergePolicy(f.delivery, { ...job, head: merge.sha }, pr)).toBe('wiki-sync');
});

test('UI Design Brain numbered sync may change only wiki Markdown', async () => {
    const { f, pr, files, execute } = designBrainFixture();
    files.pop();
    pr.changed_files = files.length;
    expect(await wikiSync.refusal(f.store, execute, pr)).toBe('');
});

type WikiFixture = ReturnType<typeof fixture>;
const designRefusals: [string, (x: WikiFixture) => void][] = [
    ['wrong title parent', x => { x.pr.title = 'docs(wiki): reconcile merged PR #108'; }],
    ['wrong body parent', x => { x.pr.body = 'Automated, reviewable wiki reconciliation for merged PR #108.'; }],
    ['unmerged parent', x => { x.parent.merged = false; }],
    ['standard title', x => { x.pr.title = 'docs(wiki): reconcile PR #110'; }],
    ['release-marked title', x => { x.pr.title += ' [skip release]'; }],
    ['standard graph', x => { x.files[1].filename = 'scripts/wiki/graph/data/graph.json'; }],
    ['unrelated graph', x => { x.files[1].filename = 'scripts/product/data/graph.json'; }],
    ['rename from another graph', x => { x.files[1].previous_filename = 'scripts/product/data/graph.json'; }],
    ['untrusted committer', x => { x.commit.committer.id++; }],
    ['foreign closing reference', x => { x.pr.body += '\nCloses #42'; }],
    ['maintenance with the numbered graph', x => {
        x.pr.head.ref = 'bot/wiki-maintenance';
        x.pr.title = 'docs(wiki): reconcile missed merges';
        x.pr.body = 'Automated, reviewable batch wiki reconciliation.';
    }],
];
test.each(designRefusals)('UI Design Brain refuses %s before any adoption write', async (_label, change) => {
    const x = designBrainFixture();
    change(x);
    expect(await wikiSync.refusal(x.f.store, x.execute, x.pr)).not.toBe('');
    await x.adopt();
    expect(x.writes()).toEqual([]);
});

test.each(['title', 'graph'])('another repository cannot use the UI Design Brain %s', async field => {
    const x = fixture();
    if (field === 'title') x.pr.title = 'docs(wiki): reconcile merged PR #139';
    else x.files[1].filename = DESIGN_GRAPH;
    expect(await wikiSync.refusal(x.f.store, x.execute, x.pr)).not.toBe('');
    await x.adopt();
    expect(x.writes()).toEqual([]);
});
