import { mkdirSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import type { OfficeProject } from '../../../../src/shared';
import type { Execute } from '../../board/project-graphql';
import type { Candidate } from './candidate';

/** Use a private object database. No project checkout, user credentials, templates or repository hooks. */
export async function materializePair(execute: Execute, scratch: string, project: Pick<OfficeProject, 'repository' | 'githubProject'>,
    pr: number, input: Candidate) {
    const { repository, githubProject } = project;
    if (!/^[a-zA-Z0-9-]+\/[\w-][\w.-]*$/.test(repository) || repository.split('/')[0] !== githubProject?.owner ||
        !Number.isSafeInteger(pr) || pr < 1 ||
        ![input.base, input.after].every(sha => /^[a-f0-9]{40}$/.test(sha))) throw Error('Invalid public major source');
    const root = realpathSync(scratch);
    const options = { cwd: root, timeout: 180000, replaceEnv: { HOME: root, PATH: '/usr/bin:/bin', GIT_CONFIG_NOSYSTEM: '1',
        GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } };
    const git = (...args: string[]) => execute('/usr/bin/git', ['-c', 'core.hooksPath=/dev/null', ...args], options);
    await git('init', '--bare', '--template=', '.');
    await git('fetch', '--depth=1', '--no-tags', '--no-recurse-submodules', 'https://github.com/' + repository + '.git',
        input.base, 'refs/pull/' + pr + '/merge:refs/heads/test-merge');
    if ((await git('rev-parse', 'refs/heads/test-merge')).trim() !== input.after) throw Error('GitHub test merge moved before QA');
    for (const [name, sha] of [['before', input.base], ['after', input.after]]) {
        mkdirSync(resolve(root, name));
        await git('archive', '--format=tar', '--output=' + name + '.tar', sha);
        await execute('/usr/bin/tar', ['-xf', name + '.tar', '-C', name], options);
    }
    return root;
}
