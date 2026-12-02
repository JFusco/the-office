import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { checkoutReader } from '../../../../../server/delivery/recovery/superseded-base/checkout';
import { spawnCommand } from '../../../../../server/workers/spawn-command';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import { fixture, refs, temporary } from './fixture';

function init(path: string) {
    const git = (...args: string[]) => execFileSync('git', ['-C', path, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
    git('init', '--quiet');
    git('config', 'user.email', 'fixture@example.invalid');
    git('config', 'user.name', 'Fixture');
    writeFileSync(join(path, 'tracked'), 'original\n');
    writeFileSync(join(path, 'skipped'), 'also original\n');
    git('add', 'tracked', 'skipped');
    const tree = git('write-tree');
    const commit = (...args: string[]) => git('commit-tree', tree, ...args);
    return { git, commit };
}

test('raw Git uses the original checkout and object database without inspecting the index or running hooks', async () => {
    const f = fixture(), worktree = f.job.worktree;
    const actual = init(worktree);
    const accepted = actual.commit('-m', 'accepted'), target = actual.commit('-m', 'target');
    const candidate = actual.commit('-p', accepted, '-p', target, '-m', 'candidate');
    const branch = 'refs/heads/' + f.job.branch;
    actual.git('update-ref', branch, candidate);
    actual.git('symbolic-ref', 'HEAD', branch);
    actual.git('config', 'remote.origin.url', 'original:example/fixture.git');
    actual.git('config', 'url.https://github.com/.insteadOf', 'original:');
    actual.git('config', 'remote.origin.promisor', 'true');
    actual.git('config', 'extensions.partialClone', 'origin');

    const elsewhere = temporary(), other = init(elsewhere);
    const outside = other.commit('-m', 'unrelated object');
    other.git('update-ref', branch, outside);
    other.git('symbolic-ref', 'HEAD', branch);
    other.git('config', 'remote.origin.url', 'https://github.com/other/project.git');

    const marker = join(worktree, 'hook-ran');
    const hook = join(worktree, 'marker.sh');
    writeFileSync(hook, '#!/bin/sh\ntouch "' + marker + '"\ncat\n', { mode: 0o700 });
    writeFileSync(join(worktree, '.gitattributes'), 'tracked filter=fixture\n');
    actual.git('update-index', '--assume-unchanged', 'tracked');
    actual.git('update-index', '--skip-worktree', 'skipped');
    actual.git('update-index', '--add', '--cacheinfo', '160000,' + outside + ',module');
    writeFileSync(join(worktree, 'tracked'), 'changed\n');
    writeFileSync(join(worktree, 'skipped'), 'also changed\n');
    writeFileSync(join(worktree, 'untracked'), 'new\n');
    actual.git('config', 'core.fsmonitor', hook);
    actual.git('config', 'filter.fixture.clean', hook);
    expect(existsSync(marker)).toBe(false);
    const index = readFileSync(join(worktree, '.git', 'index'));
    const branchBytes = readFileSync(join(worktree, '.git', branch));

    vi.stubEnv('GIT_DIR', join(elsewhere, '.git'));
    vi.stubEnv('GIT_WORK_TREE', worktree);
    vi.stubEnv('GIT_ALTERNATE_OBJECT_DIRECTORIES', join(elsewhere, '.git', 'objects'));
    vi.stubEnv('GIT_CONFIG_COUNT', '1');
    vi.stubEnv('GIT_CONFIG_KEY_0', 'remote.origin.url');
    vi.stubEnv('GIT_CONFIG_VALUE_0', 'https://github.com/other/project.git');
    const calls: string[] = [];
    const execute: Execute = async (program, args, options) => {
        calls.push(args[0]);
        expect(options).toMatchObject({ readOnly: true, env: { GIT_ALLOW_PROTOCOL: '', GIT_NO_LAZY_FETCH: '1', GIT_OPTIONAL_LOCKS: '0' } });
        return spawnCommand(program, args, options);
    };
    const read = checkoutReader(f.project, f.job, execute);
    const first = await read.identity();
    expect(first).toMatchObject({ head: candidate, repository: f.project.repository });
    expect(await read.parents(candidate, accepted)).toEqual({ accepted, target });
    expect(await read.parents(candidate, refs.other)).toBeNull();
    expect(await read.object(outside)).toBe('missing');
    appendFileSync(join(worktree, '.git', 'config'), '\n[filter "fixture"]\n\tprocess = ' + hook + '\n');
    expect(await read.identity()).toEqual(first);
    expect(calls.every(call => ['rev-parse', 'symbolic-ref', 'remote', 'cat-file'].includes(call))).toBe(true);
    expect(existsSync(marker)).toBe(false);
    expect(readFileSync(join(worktree, '.git', 'index'))).toEqual(index);
    expect(readFileSync(join(worktree, '.git', branch))).toEqual(branchBytes);
});
