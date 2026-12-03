import { lstatSync, realpathSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import type { OfficeProject, TicketJob } from '../../../../src/shared';
import { isSha, originalGit, type Execute } from '../../publication/original-git';
import { boundedOutput } from './bounded-output';

const inheritedOverrides = [
    'GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_NAMESPACE', 'GIT_INDEX_FILE',
    'GIT_SHALLOW_FILE', 'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES',
    'GIT_CONFIG', 'GIT_REPLACE_REF_BASE', 'GIT_QUARANTINE_PATH',
];

export const inspectionEnv = { GIT_OPTIONAL_LOCKS: '0' };

export function inspectionOverrides() {
    return [...inheritedOverrides, ...Object.keys(process.env).filter(key =>
        key.startsWith('GIT_CONFIG_') || key.startsWith('GIT_TRACE'))];
}

export function classifyCommitProbe(output: string, sha: string): 'present' | 'missing' | 'unavailable' {
    const line = output.endsWith('\n') ? output.slice(0, -1) : output;
    if (line === sha + ' commit') return 'present';
    if (line === sha + ' missing') return 'missing';
    return 'unavailable';
}

export function checkoutReader(project: OfficeProject, job: TicketJob, execute: Execute) {
    const git = originalGit((program, args, options) => {
        return boundedOutput(execute, program, args, { ...options, envRemove: inspectionOverrides() }, 128 * 1024);
    }, job.worktree);
    const read = (args: string[], input?: string) => git(args, {
        timeout: 10_000, input, env: inspectionEnv,
    });

    async function identity() {
        try {
            if (!isAbsolute(job.worktree) || realpathSync(job.worktree) !== job.worktree ||
                realpathSync(project.repo) === job.worktree) return null;
            const dir = lstatSync(job.worktree);
            if (!dir.isDirectory()) return null;
            const root = (await read(['rev-parse', '--show-toplevel'])).trim();
            const branch = (await read(['symbolic-ref', '--quiet', 'HEAD'])).trim();
            const head = (await read(['rev-parse', '--verify', 'HEAD'])).trim();
            const origin = (await read(['remote', 'get-url', '--all', 'origin'])).trim();
            const repository = /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([\w.-]+\/[\w.-]+?)(?:\.git)?$/.exec(origin)?.[1];
            if (root !== job.worktree || branch !== 'refs/heads/' + job.branch || !isSha(head) ||
                repository?.toLowerCase() !== project.repository.toLowerCase()) return null;
            return { head, repository: project.repository, device: dir.dev, inode: dir.ino };
        } catch {
            return null;
        }
    }

    async function object(sha: string): Promise<'present' | 'missing' | 'unavailable'> {
        if (!isSha(sha)) return 'unavailable';
        try {
            return classifyCommitProbe((await read(['cat-file', '--batch-check=%(objectname) %(objecttype)'], sha + '\n')).trim(), sha);
        } catch { /* A Git failure does not establish absence. */ }
        return 'unavailable';
    }

    async function parents(head: string, accepted: string | null) {
        if (!accepted || await object(head) !== 'present') return null;
        try {
            const bytes = await read(['cat-file', 'commit', head]);
            const headerEnd = bytes.indexOf('\n\n');
            if (headerEnd < 0) return null;
            const parents = bytes.slice(0, headerEnd).split('\n')
                .filter(line => line.startsWith('parent ')).map(line => line.slice(7));
            if (parents.length === 2 && parents[0] === accepted && isSha(parents[1]) &&
                await object(parents[0]) === 'present' && await object(parents[1]) === 'present')
                return { accepted: parents[0], target: parents[1] };
        } catch { /* Parentage remains unverified. */ }
        return null;
    }

    async function clean(head: string) {
        // A single bounded snapshot closes the HEAD/base/dirty race, including hidden untracked files.
        const status = await read(['status', '--porcelain=v2', '-z', '--branch', '--untracked-files=all', '--ignore-submodules=none']);
        const rows = status.split('\0');
        const oid = '# branch.oid ' + head, branch = '# branch.head ' + job.branch;
        return rows.pop() === '' && rows.filter(r => r === oid).length === 1 && rows.filter(r => r === branch).length === 1 &&
            rows.every(r => r === oid || r === branch || /^# branch\.(upstream|ab) /.test(r));
    }

    async function assertAncestor(ancestor: string, head: string) {
        if (!isSha(ancestor) || !isSha(head)) throw new Error('Ancestry requires two immutable commit IDs.');
        await read(['merge-base', '--is-ancestor', ancestor, head]);
    }

    return { identity, object, parents, clean, assertAncestor };
}
