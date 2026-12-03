import { writeFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { advanceFixture } from './advance-fixture';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); cleanupFakes(); });

test('unchanged targets, stale PR snapshots, changed heads or assignments and indeterminate conflict state cannot create history', async () => {
    const f = await advanceFixture();
    const held = async (reason: RegExp, input = f.input) => {
        const report = await f.call(input);
        expect(report).toMatchObject({observation: null, assessment: {evidence: 'unverified', reasons: expect.arrayContaining([expect.stringMatching(reason)])}});
        expect(f.episode.observations).toBeUndefined();
    };
    for (const message of ['', 'Error']) {
        f.controls.onBoard = () => { throw new Error(message); };
        await held(/Observation evidence is unavailable/);
    }
    f.controls.onBoard = () => { throw new Error('Board permission refused'); };
    await held(/Board permission refused/);
    f.controls.onBoard = () => {};
    f.controls.target = f.controls.base = f.input.admittedTarget;
    await held(/strict descendant/, {...f.input, target: f.controls.target});
    f.controls.target = f.input.target;
    await held(/conflicting PR/);
    f.controls.base = f.input.target;
    f.controls.head = 'b'.repeat(40);
    await held(/conflicting PR/);
    f.controls.head = f.input.published;
    f.controls.ownerAdded = true;
    await held(/ownership/);
    f.controls.ownerAdded = false;
    f.controls.mergeable = null;
    await held(/conflicting PR/);
    f.controls.mergeable = false;
    f.controls.onCompare = () => { f.controls.mergeable = true; };
    await held(/conflicting PR/);
});

test('published ancestry replays against the retained checkout when GIT_DIR points elsewhere', async () => {
    vi.stubEnv('GIT_DIR', undefined);
    const f = await advanceFixture();
    const first = await f.call();
    expect(first).toMatchObject({ observation: { input: f.input }, assessment: { evidence: 'verified' } });
    const other = join(f.store.dataRoot, 'unrelated.git');
    f.git(['init', '--bare', other]);
    vi.stubEnv('GIT_DIR', other);
    expect(await f.call()).toEqual(first);
    expect(f.episode.observations).toEqual([first.observation]);
});

test('both live field reads use github.com and require the original revision across the ancestry read', async () => {
    const f = await advanceFixture(), revision = f.episode.input.revision;
    vi.stubEnv('GH_HOST', 'elsewhere.example');
    f.controls.onCompare = () => { f.state.cards[0].editedAt = '2099-01-01T00:00:00.000Z'; };
    expect(await f.call()).toMatchObject({ observation: null, assessment: {allowance: {used: 4, remaining: 0},
        reasons: expect.arrayContaining([expect.stringMatching(/person changed.*card/)])} });
    expect(f.controls.boardReads).toBe(2);
    const boardCalls = f.calls.filter(args => args.includes('graphql') && args.includes('--input'));
    expect(boardCalls.map(args => args[args.indexOf('--hostname') + 1])).toEqual(['github.com', 'github.com']);
    expect(f.episode.input.revision).toBe(revision);
    expect(f.episode.observations).toBeUndefined();
});

test('switching only the local candidate to another clean head during the final board read prevents an append', async () => {
    const f = await advanceFixture();
    f.controls.onBoard = pass => { if (pass === 2) f.commit({'changed.md': 'separate head'}, 'docs: later candidate'); };
    expect(await f.call()).toMatchObject({ observation: null, assessment: {reasons: expect.arrayContaining([expect.stringMatching(/candidate changed/)])} });
    expect(f.controls.boardReads).toBe(2);
    expect(f.git(['status', '--porcelain'])).toBe('');
    expect(f.episode.observations).toBeUndefined();
});

test('porcelain binds HEAD and all untracked files on the final checkout read', async () => {
    const f = await advanceFixture();
    const hidden = join(f.job.worktree, 'hidden-by-user-setting');
    f.git(['config', 'status.showUntrackedFiles', 'no']);
    writeFileSync(hidden, 'untracked');
    expect(await f.call()).toMatchObject({ observation: null, assessment: {evidence: 'unverified'} });
    unlinkSync(hidden);
    const before = f.checks.length;
    f.controls.onStatus = count => {
        if (count === before + 2) f.commit({'changed.md':'clean head'}, 'docs: moved during final status');
    };
    expect(await f.call()).toMatchObject({ observation: null, assessment: {evidence: 'unverified'} });
    expect(f.checks).toHaveLength(before + 2);
    expect(f.episode.observations).toBeUndefined();
});
