import { mkdirSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import type { OfficeProject } from '../../../../src/shared';
import type { Execute } from '../../board/project-graphql';
import { readInstructionsAt } from '../../pipeline/fresh-instructions';
import type { Candidate } from './candidate';

/** Use a private object database. No project checkout, user credentials, templates or repository hooks. */
export async function prepareMajorSource(execute: Execute, scratch: string, project: Pick<OfficeProject, 'repository' | 'githubProject' | 'target'>,
    pr: number, input: Candidate, mode: 'qa' | 'review' | 'replay') {
    const { repository, githubProject, target } = project;
    if (!/^[a-zA-Z0-9-]+\/[\w-][\w.-]*$/.test(repository) || repository.split('/')[0] !== githubProject?.owner ||
        !Number.isSafeInteger(pr) || pr < 1 ||
        ![input.base, input.after].every(sha => /^[a-f0-9]{40}$/.test(sha))) throw Error('Invalid public major source');
    const root = realpathSync(scratch);
    const options = { cwd: root, timeout: 180000, replaceEnv: { HOME: root, PATH: '/usr/bin:/bin', GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } };
    const git = (...args: string[]) => execute('/usr/bin/git', ['-c', 'core.hooksPath=/dev/null', ...args], options);
    await git('init', '--bare', '--template=', '.');
    await git('fetch', '--depth=1', '--no-tags', '--no-recurse-submodules', 'https://github.com/' + repository + '.git',
        'refs/heads/' + target + ':refs/heads/accepted-base', ...(mode === 'review' ? [] : ['refs/pull/' + pr + '/merge:refs/heads/test-merge']));
    if ((await git('rev-parse', 'refs/heads/accepted-base')).trim() !== input.base)
        throw Error('Major upgrade base changed before instruction delivery. Recheck the candidate.');
    if (mode !== 'review' && (await git('rev-parse', 'refs/heads/test-merge')).trim() !== input.after)
        throw Error('GitHub test merge moved before QA');
    // Review needs only the accepted base. Replaying saved QA never dispatches a worker.
    const instructions = mode === 'replay' ? undefined : await readInstructionsAt(target, input.base, git);
    if (mode === 'review') return { root, instructions };
    for (const [name, sha] of [['before', input.base], ['after', input.after]]) {
        mkdirSync(resolve(root, name));
        await git('archive', '--format=tar', '--output=' + name + '.tar', sha);
        await execute('/usr/bin/tar', ['-xf', name + '.tar', '-C', name], options);
    }
    return { root, instructions };
}
