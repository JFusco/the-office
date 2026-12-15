import { expect, test, vi } from 'vitest';
import { publisherWait } from '../../../../server/delivery/readiness/publisher-wait';
import { parseProjectPolicy } from '../../../../server/office/project-policy-config';
import { resolveProjectPolicy } from '../../../../server/office/project-policy';

const project = { id: 'tools', target: 'main', provider: 'github' as const, repository: 'org/tools' };
const sha = 'a'.repeat(40), prior = 'b'.repeat(40);
const now = () => new Date('2026-01-01T12:00:00Z');
const repo = { full_name: project.repository };
const complete = { id: 7, created_at: now().toISOString(), head_branch: 'main', head_sha: sha, path: '.github/workflows/release.yml',
    repository: repo, head_repository: repo, event: 'push', status: 'completed', conclusion: 'success' };
function fixture(patch = {}) {
    const target = { sha, commit: { message: 'feature', committer: { date: now().toISOString() } }, parents: [{ sha: prior }] };
    const inventory = { total_count: 1, workflow_runs: [{ ...complete, ...patch }] };
    const tag = { ref: 'refs/tags/v1.2.3', object: { type: 'commit', sha } };
    const read = vi.fn(async (path: string) => {
        switch (path) {
            case 'commits/main': return target;
            case 'actions/runs/238/attempts/2': return { ...complete,id:238,run_attempt:2,path:'.github/workflows/quality.yml' };
            case 'actions/workflows/release.yml/runs?branch=main&per_page=100': return inventory;
            case 'releases/tags/v1.2.3': return { tag_name: 'v1.2.3', draft: false, prerelease: false, published_at: now().toISOString() };
            case 'git/ref/tags/v1.2.3': return tag;
            default: throw Error('Unexpected provider read');
        }
    });
    const check = (trigger: 'push' | 'quality' = 'push') => publisherWait(project, sha, read, now, trigger);
    return { target, inventory, tag, read, check };
}

test('a publisher must be configured and does not acquire merge authority', async () => {
    const read = vi.fn();
    expect(await publisherWait(project, sha, read, now)).toBeUndefined();
    expect(read).not.toHaveBeenCalled();
    const input = parseProjectPolicy(project, { npmPublisher: 'quality', merge: 'human' });
    expect(resolveProjectPolicy(project, input)).toMatchObject({ merge: 'human', npmPublisher: 'quality' });
    expect(() => parseProjectPolicy({ id: 'jira', provider: 'azure' }, input)).toThrow('GitHub');
});

test.each(['queued','in_progress','pending','waiting'])('recheck catches a %s release after the initial read', async status => {
    const f = fixture();
    expect(await f.check()).toBeUndefined();
    f.inventory.workflow_runs[0].status = status;
    expect(await f.check()).toContain('Release run 7 is ' + status);
    expect(f.read).toHaveBeenCalledTimes(5);
});

test('a newer unrelated green run cannot settle a missing target release', async () => {
    const f = fixture({ head_sha: prior });
    expect(await f.check()).toContain('No successful release trigger');
    f.target.commit.committer.date = '2026-01-01T11:30:00Z';
    await expect(f.check()).rejects.toThrow('Morgan');
});

test('release workflows triggered by Quality bind to the triggering push SHA', async () => {
    const f = fixture({ event: 'workflow_run', display_title: 'Release Quality 238.2 ' + sha });
    expect(await f.check('quality')).toBeUndefined();
    expect(await f.check('push')).toContain('No successful release trigger');
    expect(await fixture({ event: 'workflow_run', display_title: 'Release Quality 238.2 ' + prior }).check('quality')).toContain('No successful release trigger');
});

test('release commits without CI require the published tag and prior successful release', async () => {
    const f = fixture({ head_sha: prior });
    f.target.commit.message = 'chore(release): 1.2.3 [skip ci]\n\nnotes';
    expect(await f.check()).toBeUndefined();
    f.tag.object.sha = prior;
    expect(await f.check()).toContain('tag');
    f.tag.object.sha = sha;
    f.inventory.workflow_runs[0].conclusion = 'failure';
    expect(await f.check()).toContain('No successful');
});

test('incomplete responses, a changed target or unrelated repository cannot clear a merge', async () => {
    const f = fixture();
    f.inventory.total_count++;
    expect(await f.check()).toContain('unavailable');
    f.target.sha = prior;
    expect(await f.check()).toContain('moved');
    expect(await fixture({ repository: { full_name: 'someone/else' } }).check()).toContain('unavailable');
    await expect(publisherWait(project, sha, async () => { throw Error('offline'); }, now, 'push')).rejects.toThrow('Morgan');
});

test('manual success cannot fill a missing push and stale or future-dated gaps surface to Morgan', async () => {
    const f = fixture({ event: 'workflow_dispatch' });
    expect(await f.check()).toContain('No successful');
    f.target.commit.committer.date = '2026-01-01T12:15:00Z';
    await expect(f.check()).rejects.toThrow('Morgan');
    await expect(fixture({ status: 'waiting', created_at: '2026-01-01T11:00:00Z' }).check()).rejects.toThrow('Morgan');
});

test('an older active run on page two prevents a merge, even with a newer success', async () => {
    const f = fixture();
    f.inventory.total_count = 101;
    f.inventory.workflow_runs = Array.from({ length: 100 }, (_,i) => ({ ...complete, id: i+10 }));
    const read = async (path: string) => path.endsWith('&page=2') ?
        { total_count: 101, workflow_runs: [{ ...complete, id: 3, status: 'pending' }] } : f.read(path);
    expect(await publisherWait(project, sha, read, now, 'push')).toContain('Release run 3');
});

test('release coverage is withdrawn if the target moved during the read', async () => {
    const f = fixture();
    let seen = false;
    const read = async (path: string) => {
        if (path === 'commits/main') {
            if (seen) return { ...f.target, sha: prior };
            seen = true;
        }
        return f.read(path);
    };
    expect(await publisherWait(project, sha, read, now, 'push')).toContain('moved');
});
