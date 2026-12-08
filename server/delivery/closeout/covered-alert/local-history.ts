import { lstatSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { localGitRunner, type Execute } from '../../publication/original-git';
import { inspectionEnv, inspectionOverrides } from './inspection-env';
import { classifyCommitProbe } from './commit-probe';
import { assertNoCheckoutFilters } from './checkout-filters';
import { protectedCheckoutStatus } from './checkout-status';
import { HistoryRefusal } from './history-budget';
import { historyOid } from './history-pin';

export type HistoryGit = (args: string[], options?: NonNullable<Parameters<Execute>[2]>) => Promise<string>;

const localOverrides = () => [...inspectionOverrides(), 'GIT_CONFIG_PARAMETERS', 'GIT_CEILING_DIRECTORIES',
    'GIT_EXEC_PATH', 'GIT_EXTERNAL_DIFF', 'GIT_DIFF_OPTS', 'GIT_ATTR_SOURCE', 'GIT_TEMPLATE_DIR'];

/** Git 2.39 can attempt lazy transport even when GIT_NO_LAZY_FETCH is set. The empty protocol list denies it. */
export function offlineGit(execute: Execute): Execute {
    const read = localGitRunner(execute);
    return (program, args, options = {}) => {
        if (program !== 'git') return execute(program, args, options);
        const env = { ...options.env, ...inspectionEnv, GIT_ALLOW_PROTOCOL: '', GIT_ATTR_NOSYSTEM: '1', LC_ALL: 'C' };
        return read(program, args, {
            ...options, env, readOnly: true,
            envRemove: [...localOverrides(), ...(options.envRemove ?? [])],
        });
    };
}

/** The explicit publication lookup keeps its existing transport authority. */
export function checkoutHistoryRunner(execute: Execute): Execute {
    const offline = offlineGit(execute);
    return async (program, args, options = {}) => {
        if (program !== 'git') return execute(program, args, options);
        if (args[0] === 'ls-remote') return execute(program, args, {
            ...options, envRemove: [...localOverrides(), ...(options.envRemove ?? [])],
        });
        if (args[0] === 'status' || args[0] === '--no-optional-locks' && args[1] === 'status') {
            await assertNoCheckoutFilters((read, extra) => offline(program, read, { ...options, ...extra }));
            return protectedCheckoutStatus(execute, args, options);
        }
        return offline(program, args, options);
    };
}

const originRepository = /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([\w.-]+\/[\w.-]+?)(?:\.git)?$/;
const partialClone = /^(?:extensions\.partialclone|remote\.[^\n]+\.partialclonefilter)(?:\n|$)/;

export async function localHistoryComplete(git: HistoryGit, repo: string, repository: string) {
    const identity = (url: string) => originRepository.exec(url)?.[1].toLowerCase() === repository.toLowerCase();
    const root = (await git(['rev-parse', '--show-toplevel'])).trimEnd();
    const origin = (await git(['remote', 'get-url', '--all', 'origin'])).trimEnd();
    const config = (await git(['config', '--null', '--list'])).split('\0').filter(Boolean);
    const origins = config.filter(entry => entry.startsWith('remote.origin.url\n'));
    if (!root || realpathSync(repo) !== realpathSync(root) || !identity(origin) ||
        origins.length !== 1 || !identity(origins[0].slice('remote.origin.url\n'.length)))
        throw new HistoryRefusal('The configured checkout root or origin is ambiguous.');
    const shallow = (await git(['rev-parse', '--is-shallow-repository'])).trim();
    if (shallow !== 'true' && shallow !== 'false') throw new HistoryRefusal('The checkout depth could not be established.');
    if (shallow === 'true' || config.some(entry => partialClone.test(entry))) return false;
    const promisors = config.filter(entry => /^remote\.[^\n]+\.promisor(?:\n|$)/.test(entry));
    for (const entry of promisors) {
        const [, value] = entry.split('\n');
        if (value === undefined || /^(true|yes|on|[1-9]\d*)$/i.test(value)) return false;
        if (!/^(false|no|off|0)?$/i.test(value)) throw new HistoryRefusal('The local promisor state could not be established.');
    }
    const packPath = (await git(['rev-parse', '--git-path', 'objects/pack'])).trimEnd();
    if (!packPath) throw new HistoryRefusal('The local object directory could not be established.');
    const pack = resolve(repo, packPath);
    if (!lstatSync(pack, { throwIfNoEntry: false })) {
        if (!statSync(dirname(pack)).isDirectory())
            throw new HistoryRefusal('The local object directory could not be established.');
        return true;
    }
    return !readdirSync(pack).some(name => name.endsWith('.promisor'));
}

export async function commitPresent(git: HistoryGit, sha: string) {
    if (!historyOid(sha)) throw new HistoryRefusal('A required commit identity is invalid.');
    const result = classifyCommitProbe(await git(['cat-file', '--batch-check=%(objectname) %(objecttype)'], { input: sha + '\n' }), sha);
    if (result === 'unavailable') throw new HistoryRefusal('A required object could not be verified as a commit.');
    return result === 'present';
}
