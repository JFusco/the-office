import { expect, test } from 'vitest';
import { branchQuality } from '../../../server/overlord/branch-quality';
import { TrialGitHub } from '../../../server/overlord/trial-github';
import { APP } from '../github/identity/support/route-fixture';
import { branchQualityFixture } from './branch-quality-fixture';
import { base as source, head, providerFixture, tree } from './trial-provider-fixture';

const candidate = { source, head, tree, branch: 'codex/12-repair-012345abcdef' };
const { pushWindow } = branchQualityFixture(candidate);

async function fixture() {
    const remote = await providerFixture('push', candidate.branch);
    const github = new TrialGitHub(remote.store, APP, remote.store.dataRoot, remote.execute);
    const fresh = () => {
        const sample = branchQualityFixture(candidate);
        Object.assign(remote.data, sample.data);
        return sample;
    };
    return { remote, fresh, read: () => branchQuality(github, candidate, pushWindow), github };
}

test('branch proof needs a complete later App push run and the exact candidate with no write', async () => {
    const { remote, fresh, read } = await fixture();
    for (const type of ['branch_creation', 'push']) {
        const { proof, run, inventory, activity, runsPath } = fresh();
        inventory.workflow_runs.unshift({ ...run, run_number: 41, id: 86, conclusion: 'failure' });
        inventory.total_count++;
        activity[0].activity_type = type;
        remote.reads.length = 0;
        expect(await read()).toEqual({ state: 'proven', proof, pushedAt: Date.parse(activity[0].timestamp) });
        expect(remote.reads.filter(r => r.path === runsPath)).toHaveLength(2);
    }
    expect(remote.writes).toEqual([]);
});

test('malformed branch or object identities are refused before any read', async () => {
    const { remote, github } = await fixture();
    remote.reads.length = 0;
    for (const branch of ['codex/0-repair-012345abcdef', 'codex/02-repair-012345abcdef', 'codex/1-repair-012345abcdef0',
        'codex/1-repair-012345abcde', 'codex/1-repair-012345abcdeF', 'other/1-repair-012345abcdef', candidate.branch + '?x=1'])
        expect(await branchQuality(github, { ...candidate, branch }, pushWindow)).toMatchObject({ state: 'refused' });
    for (const field of [{ head: source }, { source: '0'.repeat(40) }, { head: 'bad' }, { tree: 'bad' }])
        expect(await branchQuality(github, { ...candidate, ...field }, pushWindow)).toMatchObject({ state: 'refused' });
    expect(remote.reads).toEqual([]);
});

test('a green run never hides a missing, newer, conflicting or foreign push record', async () => {
    const { fresh, read } = await fixture();
    for (const patch of [{ conclusion: 'skipped' }, { conclusion: 'failure' },
        { head_sha: source }, { head_branch: 'main' }, { run_number: 42 }, { id: 87 }, { actor: null }]) {
        const { inventory, run } = fresh();
        inventory.total_count++;
        inventory.workflow_runs.push(Object.assign({ ...run, id: 88, run_number: 43 }, patch));
        expect(await read()).toMatchObject({ state: 'refused' });
    }
    for (const patch of [{ event: 'pull_request' }, { path: '.github/workflows/other.yml' }, { workflow_id: 0 },
        { run_attempt: 0 }, { id: 0 }, { run_number: 0 }]) {
        Object.assign(fresh().run, patch);
        expect(await read()).toMatchObject({ state: 'refused' });
    }
    for (const key of ['repository', 'head_repository'] as const) {
        for (const patch of [{ id: 1 }, { full_name: 'other/office' }, { fork: true }]) {
            Object.assign(fresh().run[key], patch);
            expect(await read()).toMatchObject({ state: 'refused' });
        }
    }
    for (const key of ['actor', 'triggering_actor'] as const) {
        for (const patch of [{ id: 1 }, { login: 'another[bot]' }, { type: 'User' }]) {
            Object.assign(fresh().run[key], patch);
            expect(await read()).toMatchObject({ state: 'refused' });
        }
    }
    fresh().inventory.total_count++;
    expect(await read()).toMatchObject({ state: 'refused' });
    const { inventory } = fresh();
    inventory.workflow_runs.length = inventory.total_count = 0;
    expect(await read()).toEqual({ state: 'pending' });
});

test('a different tree, ancestry, branch replacement or unproved push cannot supply hosted proof', async () => {
    const { fresh, read } = await fixture();
    for (const parents of [[], [{ sha: tree }], [{ sha: source }, { sha: tree }]]) {
        fresh().commit.parents = parents;
        expect(await read()).toMatchObject({ state: 'refused' });
    }
    fresh().commit.sha = tree;
    expect(await read()).toMatchObject({ state: 'refused' });
    fresh().commit.commit.tree.sha = source;
    expect(await read()).toMatchObject({ state: 'refused' });
    fresh().current.object.sha = source;
    expect(await read()).toMatchObject({ state: 'refused' });
    for (const patch of [{ ref: 'refs/heads/main' }, { before: source }, { after: tree }, { activity_type: 'force_push' },
        { actor: { id: APP.botId, login: 'unknown' } }, { actor: { id: 2, login: APP.botLogin } }]) {
        Object.assign(fresh().activity[0], patch);
        expect(await read()).toMatchObject({ state: 'refused' });
    }
    for (const timestamp of ['2026-11-20T12:00:02Z', '2026-11-20T12:00:05Z', 'invalid']) {
        fresh().activity[0].timestamp = timestamp;
        expect(await read()).toMatchObject({ state: 'refused', reason: expect.stringContaining('original App push') });
    }
    const { activity } = fresh();
    activity.push({ ...activity[0], id: 22 });
    expect(await read()).toMatchObject({ state: 'refused' });
});

test('every job and required step must be unique and successful on the selected attempt and runner', async () => {
    const { fresh, read } = await fixture();
    for (const [index, job] of fresh().jobs.entries()) {
        for (const patch of [{ run_id: 12 }, { run_attempt: 1 }, { head_sha: tree }, { head_branch: 'main' },
            { status: 'queued' }, { conclusion: 'skipped' }, { labels: ['other-runner'] }, { name: 'different' }]) {
            Object.assign(fresh().jobs[index], patch);
            expect(await read()).toMatchObject({ state: 'refused' });
        }
        for (const [i, step] of job.steps.entries()) {
            fresh().jobs[index].steps.splice(i, 1);
            expect(await read()).toMatchObject({ state: 'refused' });
            fresh().jobs[index].steps.push(step);
            expect(await read()).toMatchObject({ state: 'refused' });
            fresh().jobs[index].steps[i].conclusion = 'skipped';
            expect(await read()).toMatchObject({ state: 'refused' });
        }
    }
    for (const index of [1, 2]) {
        const step = fresh().jobs[index].steps.at(-1)!;
        step.name = step.name.replace(head, source);
        expect(await read()).toMatchObject({ state: 'refused' });
    }
    fresh().page.total_count++;
    expect(await read()).toMatchObject({ state: 'refused' });
    fresh().jobs[1].id = 1;
    expect(await read()).toMatchObject({ state: 'refused' });
});

test('an interrupted read stays pending and a superseded attempt is refused', async () => {
    const { remote, fresh, read } = await fixture();
    const missing = fresh();
    delete remote.data[missing.runsPath];
    expect(await read()).toEqual({ state: 'pending' });
    const { run, runsPath } = fresh();
    let reads = 0;
    const changed = new TrialGitHub(remote.store, APP, remote.store.dataRoot, (program, args, options) => {
        if (args[1]?.endsWith(runsPath) && ++reads === 2) run.run_attempt++;
        return remote.execute(program, args, options);
    });
    expect(await branchQuality(changed, candidate, pushWindow)).toMatchObject({ state: 'refused' });
    expect(reads).toBe(2);
    expect(remote.writes).toEqual([]);
});
