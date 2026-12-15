import { expect, test, vi } from 'vitest';
import { PROJECT_POLICY_INPUTS } from '../../../../../server/office/projects';
import { verifySuccessorRun, verifySuccessorTag } from '../../../../../server/delivery/closeout/successor-publication/github-proof';
import type { TicketJob } from '../../../../../src/shared';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import type { ProjectPolicyInput } from '../../../../../server/office/project-policy-config';

const HEAD = 'a'.repeat(40), SOURCE = 'b'.repeat(40), RELEASE = 'c'.repeat(40);
const repository = 'fixture/publisher';
const project = { id: 'release-proof-fixture', provider: 'github', target: 'main', repository };
const job = { head: 'd'.repeat(40), mergeCommit: HEAD } as TicketJob;
const request = { failedRun: 1, failedAttempt: 1, successorRun: 2, successorAttempt: 1, version: '1.2.3', auditWorker: '' };
const dateAt = (n: number) => '2026-12-15T00:00:0' + n + 'Z';

function fixture() {
    const run = (id: number, ref: string, conclusion: string, path = '.github/workflows/release.yml') => ({
        id, head_sha: ref, run_attempt: 1, workflow_id: 4, head_branch: 'main', event: 'push', status: 'completed',
        repository: { full_name: repository }, head_repository: { full_name: repository }, path, conclusion,
        run_started_at: dateAt(id), updated_at: dateAt(id + 3),
    });
    const failed = run(1, HEAD, 'failure'), successor = run(2, SOURCE, 'success');
    const quality = run(3, HEAD, 'success', '.github/workflows/quality.yml');
    const compare = { status: 'ahead', ahead_by: 1, total_commits: 1, merge_base_commit: { sha: HEAD },
        commits: [{ sha: SOURCE }], files: [{ filename: 'wiki/journal/example.md' }] };
    const version = 'v' + request.version;
    const url = 'https://github.com/' + repository + '/releases/tag/' + version;
    const release = { tag_name: version, draft: false, prerelease: false, html_url: url, published_at: dateAt(3) };
    const tag = { ref: 'refs/tags/' + version, object: { type: 'commit', sha: RELEASE } };
    const releaseCommit = { sha: RELEASE, parents: [{ sha: SOURCE }], commit: { message: 'chore(release): 1.2.3 [skip ci]\n\nRelease' },
        files: [{ filename: 'package.json' }, { filename: 'CHANGELOG.md' }] };
    const manifest = (version: string) => ({ path: 'package.json', encoding: 'base64',
        content: Buffer.from(JSON.stringify({ name: 'fixture-package', version })).toString('base64') });
    const api = async (path: string) => {
        if (path === 'actions/runs?head_sha=' + HEAD + '&per_page=100') return { total_count: 2, workflow_runs: [failed, quality] };
        if (path === 'actions/runs/1/attempts/1') return failed;
        if (path === 'actions/runs/2' || path === 'actions/runs/2/attempts/1') return successor;
        if (path === 'compare/' + HEAD + '...' + SOURCE) return compare;
        if (path === 'git/ref/tags/' + version) return tag;
        if (path === 'releases/tags/' + version) return release;
        if (path === 'commits/' + RELEASE) return releaseCommit;
        if (path === 'contents/package.json?ref=' + SOURCE) return manifest('1.2.2');
        if (path === 'contents/package.json?ref=' + RELEASE) return manifest('1.2.3');
        throw new Error('Unexpected provider read: ' + path);
    };
    const pr = { state: 'closed', merged_at: dateAt(0), head: { sha: job.head }, merge_commit_sha: HEAD };
    const delivery = { api: vi.fn(api), store: { project }, verifyPR: vi.fn(async () => pr) } as never as GitHubDelivery;
    return { delivery, quality, failed, successor, compare, release, tag, releaseCommit, pr, url };
}

async function withPolicy<T>(run: () => Promise<T>) {
    const configured = PROJECT_POLICY_INPUTS as Map<string, ProjectPolicyInput>;
    configured.set(project.id, { npmPublisher: 'push' });
    try { return await run(); } finally { configured.delete(project.id); }
}

test('verifies an exact later run and the resulting release plus its manifest', async () => {
    const f = fixture();
    const run = await withPolicy(() => verifySuccessorRun(f.delivery, job, request));
    expect(run.head_sha).toBe(SOURCE);
    await expect(verifySuccessorTag(f.delivery, request.version, SOURCE, run.run_started_at, run.updated_at))
        .resolves.toEqual({ name: 'fixture-package', commit: RELEASE, release: f.url });
});
test.each(['failed Quality', 'different workflow', 'new package file', 'unrelated PR'])('refuses %s before reading npm', async reason => {
    const f = fixture();
    if (reason === 'failed Quality') f.quality.conclusion = 'failure';
    if (reason === 'different workflow') f.successor.workflow_id++;
    if (reason === 'new package file') f.compare.files.push({ filename: 'src/index.ts' });
    if (reason === 'unrelated PR') f.pr.merge_commit_sha = RELEASE;
    await expect(withPolicy(() => verifySuccessorRun(f.delivery, job, request))).rejects.toThrow();
});
test.each(['moved tag', 'earlier release', 'different tag parent'])('refuses %s', async reason => {
    const f = fixture();
    if (reason === 'moved tag') f.tag.object.sha = SOURCE;
    if (reason === 'earlier release') f.release.published_at = dateAt(0);
    if (reason === 'different tag parent') f.releaseCommit.parents[0].sha = HEAD;
    await expect(verifySuccessorTag(f.delivery, request.version, SOURCE, dateAt(2), dateAt(5))).rejects.toThrow();
});
