import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import type { WorkTime } from '../../../../../src/shared';
import { restartStoppedWriters } from '../../../../../server/delivery/attempts/restart-stopped-writers';
import * as processes from '../../../../../server/workers/process';
import { fakeGitHub } from '../../support/fake-github';

export function writer(dirty = true) {
    const f = fakeGitHub(5, { onDisk: true });
    const { store, delivery, state } = f;
    const job = f.candidate({ stage: 'update-base', status: 'blocked', admittedAssignees: ['JFusco'] });
    const cwd = job.worktree!, branch = job.branch!, ref = 'refs/office/salvage/' + job.id + '/run-1';
    const env = { PATH: process.env.PATH, HOME: f.root, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null',
        GIT_AUTHOR_NAME: 'Fixture', GIT_AUTHOR_EMAIL: 'test@example.test', GIT_COMMITTER_NAME: 'Fixture', GIT_COMMITTER_EMAIL: 'test@example.test' };
    const git = (...args: string[]) => execFileSync('git', args, { cwd, env, encoding: 'utf8' }).trimEnd();
    git('init', '-q', '--template=', '-b', branch);
    const tracked = resolve(cwd, 'source'), extra = resolve(cwd, 'draft');
    writeFileSync(tracked, 'accepted');
    git('add', '-A');
    git('commit', '-qm', 'accepted');
    const accepted = git('rev-parse', 'HEAD');
    job.head = state.remote[branch] = accepted;
    writeFileSync(tracked, 'partial');
    git('commit', '-qam', 'unfinished');
    const abandoned = git('rev-parse', 'HEAD');
    if (dirty) { writeFileSync(tracked, 'edited'); writeFileSync(extra, 'new'); }
    const alive = vi.spyOn(processes, 'processGroupAlive').mockReturnValue(false);
    const endedAt = new Date(Date.now() - 600000).toISOString();
    job.stop = { kind: 'uncertain-effect', at: endedAt };
    const work = { id: 'run-1', requestId: job.id, stage: 'github-update-base', status: 'interrupted',
        startedAt: new Date(Date.now() - 900000).toISOString(), endedAt, processId: 98765,
        failure: { category: 'cancelled', dispatched: true, detail: 'lost worker' } } as WorkTime;
    store.state.workLog = [work];
    store.save();

    const writes: string[] = [], beforeReset: string[][] = [];
    const remote = delivery.execute;
    delivery.execute = async (program, args, options) => {
        if (program !== 'git' || options?.cwd !== cwd) return remote(program, args, options);
        if (!options.readOnly) writes.push(args[0]);
        if (dirty && args[0] === 'reset') beforeReset.push(saved());
        if (!['for-each-ref', 'branch', 'cat-file', 'rev-parse', 'status', 'submodule', 'add', 'write-tree',
            'commit-tree', 'update-ref', 'reset', 'clean'].includes(args[0])) throw new Error('Unexpected local command');
        return git(...args);
    };
    function saved() { return [git('show', ref + ':source'), git('show', ref + ':draft'), git('rev-parse', ref + '^')]; }
    function retained() { return [readFileSync(tracked, 'utf8'), readFileSync(extra, 'utf8'), git('rev-parse', 'HEAD')]; }
    const pushes = () => state.calls.filter(call => call.startsWith('git push ')).length;
    function outcome() {
        return { status: job.status, accepted: job.head, head: git('rev-parse', 'HEAD'), restarts: job.writerRestarts?.length ?? 0,
            claims: store.activeClaims().length, effects: state.mutations.length, pushes: pushes(), workers: store.state.workLog?.map(w => w.id) };
    }
    return { f, job, alive, git, accepted, abandoned, ref, branch, writes, beforeReset, saved, retained, pushes, outcome,
        sweep: () => restartStoppedWriters(delivery) };
}
