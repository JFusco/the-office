import { artifactTransport } from './artifact-transport';
import { existsSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { ownedPath, readArtifact } from '../../../store/readback-evidence';
import type { Execute } from '../../board/project-graphql';

/** Only a single unambiguous, full-length change in an official action can add test inputs. */
function pins(root: string) {
    const workflows = resolve(root, '.github/workflows'), rows = new Map<string, Set<string>>();
    if (!existsSync(workflows)) return rows;
    ownedPath({ dataRoot: root }, workflows);
    const names = readdirSync(workflows, { withFileTypes: true }).filter(e => e.isFile() && /\.ya?ml$/.test(e.name));
    if (names.length > 100) return rows;
    for (const { name } of names) {
        const path = resolve(workflows, name);
        if (statSync(path).size > 512 * 1024) continue;
        const yaml = readArtifact({ dataRoot: root }, path).bytes.toString();
        const uses = /^[ \t]*(?:-[ \t]+)?uses:[ \t]+['"]?(actions\/(?:download-artifact|upload-artifact|setup-node|checkout))@([a-f0-9]{40})['"]?[ \t]*(?:#.*)?$/gm;
        for (const [, repository, sha] of yaml.matchAll(uses)) {
            const set = rows.get(repository) ?? new Set<string>();
            rows.set(repository, set.add(sha));
        }
    }
    return rows;
}

export function changedAction(scratch: string) {
    const before = pins(resolve(scratch, 'before')), after = pins(resolve(scratch, 'after'));
    const changes = [...before].flatMap(([repository, prior]) => {
        const current = after.get(repository);
        const removed = [...prior].filter(pin => !current?.has(pin));
        const added = [...current ?? []].filter(pin => !prior.has(pin));
        if (removed.length !== 1 || added.length !== 1) return [];
        return [{ repository, before: removed[0], after: added[0] }];
    });
    return changes.length === 1 ? changes[0] : undefined;
}

/** Fetch into a separate private object database. Export only three bounded regular blobs.
 * No project settings, repository hooks, credentials, package install or action execution. */
export async function actionInputs(execute: Execute, scratch: string) {
    const change = changedAction(scratch);
    if (!change) return;
    const repo = resolve(scratch, 'action-source');
    mkdirSync(repo);
    const options = { cwd: repo, timeout: 180000, replaceEnv: { HOME: repo, PATH: '/usr/bin:/bin',
        GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } };
    const git = (...args: string[]) => execute('/usr/bin/git', ['-c', 'core.hooksPath=/dev/null', ...args], options);
    await git('init', '--bare', '--template=', '.');
    await git('fetch', '--depth=1', '--no-tags', '--no-recurse-submodules', 'https://github.com/' + change.repository + '.git',
        change.before, change.after);
    const main = change.repository === 'actions/setup-node' ? 'dist/setup/index.js' : 'dist/index.js';
    const paths = ['action.yml', 'package.json', main];
    async function extract(side: 'before' | 'after') {
        const sha = change![side], directory = resolve(repo, side);
        if ((await git('rev-parse', sha + '^{commit}')).trim() !== sha) throw Error('Unverified action commit');
        const tree = await git('ls-tree', '-l', sha, '--', ...paths);
        const files = tree.trimEnd().split('\n').map(row => /^100(?:644|755) blob [a-f0-9]{40}\s+(\d+)\t(.+)$/.exec(row));
        if (files.length !== paths.length || !paths.every(path => files.some(f => f && f[2] === path && Number(f[1]) <= 8 * 1024 * 1024)))
            throw Error('Expected a bounded regular action bundle');
        mkdirSync(directory);
        await git('archive', '--format=tar', '--output=' + side + '.tar', sha, '--', ...paths);
        await execute('/usr/bin/tar', ['-xf', side + '.tar', '-C', side], options);
        const names = [...paths];
        if (change!.repository === 'actions/download-artifact') {
            writeFileSync(resolve(directory, 'offline-download.cjs'), artifactTransport, { flag: 'wx', mode: 0o600 });
            names.push('offline-download.cjs');
        }
        const inputs = names.map(path => ({ path, sha256: readArtifact({ dataRoot: directory }, resolve(directory, path)).file.sha256 }));
        return { directory, evidence: { repository: change!.repository, sha, main, inputs } };
    }
    return { before: await extract('before'), after: await extract('after') };
}
export type ActionInputs = Awaited<ReturnType<typeof actionInputs>>;
