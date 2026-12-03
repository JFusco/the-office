import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join } from 'node:path';
import { currentWriteCredential } from '../../../github/identity/write-credential-scope';
import { AS_COMMITTED } from '../../../release/release-floor';
import { historyProject, type HistoryPin } from './history-pin';
import { HistoryBudget, HistoryRefusal } from './history-budget';
import { commitPresent, type HistoryGit } from './local-history';

const trustedGit = '/usr/bin/git';
const trustedPath = '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin';

function historyEnvironment(root: string) {
    const ghConfig = process.env.GH_CONFIG_DIR || join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'gh');
    if (!isAbsolute(ghConfig)) throw new HistoryRefusal('The GitHub read login location is unavailable.');
    return {
        ...AS_COMMITTED, PATH: trustedPath, HOME: root, XDG_CONFIG_HOME: root, TMPDIR: root, LC_ALL: 'C',
        GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1',
        GIT_OPTIONAL_LOCKS: '0', GIT_TERMINAL_PROMPT: '0', GIT_TRACE_REDACT: '1',
        GH_CONFIG_DIR: ghConfig, GH_HOST: 'github.com', GH_PROMPT_DISABLED: '1',
        ...(process.env.GH_TOKEN ? { GH_TOKEN: process.env.GH_TOKEN } : {}),
        ...(process.env.GITHUB_TOKEN ? { GITHUB_TOKEN: process.env.GITHUB_TOKEN } : {}),
    };
}

export function assertReadAcquisition() {
    if (currentWriteCredential()) throw new HistoryRefusal('History acquisition must use the observation read login.');
}

export async function scratchHistory(budget: HistoryBudget, pin: HistoryPin) {
    assertReadAcquisition();
    historyProject(pin.project);
    const root = budget.root();
    const template = join(root, 'empty-template'), repo = join(root, 'repo.git'), wrapper = join(root, 'git');
    mkdirSync(template, { mode: 0o700 });
    const replaceEnv = historyEnvironment(root);
    // Bash in its default mode measures -f in KiB. The limit is inherited by Git and all fetch helpers.
    const kib = Math.floor(budget.limits.fetchFile / 1024);
    writeFileSync(wrapper, '#!/bin/bash\nulimit -f ' + kib + ' || exit 125\nexec ' + trustedGit + ' "$@"\n', {
        flag: 'wx', mode: 0o700,
    });
    chmodSync(wrapper, 0o700);
    await budget.execute(trustedGit, ['check-ref-format', 'refs/heads/' + pin.project.target], { cwd: root, replaceEnv, readOnly: true });
    await budget.execute(trustedGit, ['init', '--bare', '--template=' + template, repo], { cwd: root, replaceEnv, readOnly: true });
    const git: HistoryGit = (args, output) => budget.execute(trustedGit, args, { ...output, cwd: repo, replaceEnv, readOnly: true });

    async function fetch(ref: string, privateRef: string, expected: string) {
        assertReadAcquisition();
        const url = 'https://github.com/' + pin.project.repository + '.git';
        try {
            await budget.fetch(wrapper, [
                '-c', 'core.hooksPath=/dev/null', '-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential',
                '-c', 'http.followRedirects=false', '-c', 'fetch.uriprotocols=', '-c', 'fetch.writeCommitGraph=false',
                '-c', 'maintenance.auto=false', '-c', 'gc.auto=0', '-c', 'gc.autoPackLimit=0',
                'fetch', '--keep', '--no-tags', '--no-recurse-submodules', '--no-auto-gc', '--no-write-fetch-head',
                url, ref + ':' + privateRef,
            ], { cwd: repo, replaceEnv: { ...replaceEnv, GIT_ALLOW_PROTOCOL: 'https' }, readOnly: true });
        } catch (error) {
            if (error instanceof HistoryRefusal) throw error;
            throw new HistoryRefusal('The required ref could not be fetched with the repository read login within the file limit.');
        }
        if ((await git(['show-ref', '--verify', '--hash', privateRef])).trim() !== expected || !await commitPresent(git, expected))
            throw new HistoryRefusal('The fetched ref differs from the pinned commit.');
    }

    await fetch('refs/heads/' + pin.project.target, 'refs/office/target', pin.oid);
    return {
        git,
        async pull(number: number, head: string) {
            if (!Number.isSafeInteger(number) || number <= 0) throw new HistoryRefusal('Invalid covering pull number.');
            await fetch('refs/pull/' + number + '/head', 'refs/office/pull/' + number, head);
        }
    };
}
