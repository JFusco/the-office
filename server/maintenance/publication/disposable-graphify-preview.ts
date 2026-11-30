import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { MaintenanceEditorClone, OfficeProject } from '../../../src/shared';
import type { command } from '../../workers/process';
import { gitEnvironment } from './clone-git-environment';
import { huskyDispatchersDigest, provisionHuskyDispatchers } from './editor-hooks';

/** The whole Graphify-only programs shared by configured projects. Additional authored lines never qualify. */
const programs = {
    'post-commit': '9122feb68208ce38f4f1eace754239cbac4b206ee30ff0366b97cff0824da79c',
    'post-checkout': '8656df0c63a3081b1c3024fcdf4268d91da70d8ba6e5dcde4adf8c49463fc802',
} as const;
type Preview = keyof typeof programs;
const hooks = Object.keys(programs) as Preview[];
const workflow = '.github/workflows/graphify-refresh.yml';
const artifact = 'graphify-out/graph.html';
/** Reviewed default-main Actions blobs: check freshness, rebuild in the foreground and publish one checked map PR.
 * Unrecognized revisions keep ordinary hook dispatch until the replacement workflow has been reviewed. */
const canonicalWorkflows = new Set([
    'e5273badc8b95f92a5b42fc3470bedd94884a31a', // Office
    'd14dfd03dfb211b2f5568cef4cb42d92271e117e', // CMS
    '34d6abd56ce99b22e21bf08d84bace79ade30f0c', // Accessibility Standards
    '45bea7e7c781b192edaf2e9af1ac1bad0099660f', // Brain
]);
const sha = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');
const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
const referenceRoot = (root: string) => resolve(root, 'graphify-preview');
const plainDir = (path: string) => lstatSync(path, { throwIfNoEntry: false })?.isDirectory() && realpathSync(path) === path;

/** The pinned Husky runner may invoke a project-local sh. Give only the final, protected program the option. */
const invokePreview = (reference: string, name: Preview) =>
    'PATH=/usr/bin:/bin GRAPHIFY_SKIP_HOOK=1 exec /bin/sh -e ' + quote(resolve(reference, 'programs', name)) + ' "$@"\n';

/** Keep the option out of every ordinary hook. Only the protected, byte-identified reference receives it. */
function dispatcher(worktree: string, reference: string, name: Preview): string {
    const script = quote('.husky/' + name);
    return [
        '#!/usr/bin/env sh',
        'unset GRAPHIFY_SKIP_HOOK',
        'if [ "$(pwd -P)" = ' + quote(worktree) + ' ] && [ ! -L .husky ] && [ ! -L ' + script + ' ] && [ -f ' + script + ' ] &&',
        '    [ ! -L .husky/_ ] && [ ! -L .husky/_/h ] && [ -f .husky/_/h ] &&',
        '    /usr/bin/cmp -s .husky/_/h ' + quote(resolve(reference, '.husky/_/h')) + ' &&',
        '    /usr/bin/cmp -s ' + script + ' ' + quote(resolve(reference, 'programs', name)) + '; then',
        '    exec /bin/sh ' + quote(resolve(reference, '.husky/_', name)) + ' "$@"',
        'fi',
        '. "$(dirname "$0")/h"',
        '',
    ].join('\n');
}

/** A new disposable clone can use the exception only if the configured GitHub project's base carries its canonical refresh. */
export async function provisionGraphifyPreview(execute: typeof command, project: Pick<OfficeProject, 'provider' | 'target'>,
    editor: Pick<MaintenanceEditorClone, 'root' | 'worktree' | 'base'>) {
    if (project.provider !== 'github' || project.target !== 'main') return;
    const git = (args: string[]) => execute('git', args, { cwd: editor.worktree, timeout: 30000, replaceEnv: gitEnvironment() });
    const listing = await git(['ls-tree', '-z', editor.base, '--', workflow, artifact, ...hooks.map(name => '.husky/' + name)]);
    const blobs = new Map<string, string>();
    for (const row of listing.split('\0')) {
        const match = /^100(?:644|755) blob ([a-f0-9]{40})\t(.+)$/.exec(row);
        if (match) blobs.set(match[2], match[1]);
    }
    const workflowBlob = blobs.get(workflow);
    if (!workflowBlob || !canonicalWorkflows.has(workflowBlob) || !blobs.has(artifact)) return;

    const reference = referenceRoot(editor.root);
    const stubs: Partial<Record<Preview, string>> = {};
    const selected: Preview[] = [];
    for (const hook of hooks) {
        const blob = blobs.get('.husky/' + hook);
        if (!blob) continue;
        const text = await git(['cat-file', 'blob', blob]);
        if (sha(text) !== programs[hook]) continue;
        if (!selected.length) {
            mkdirSync(reference, { mode: 0o700 });
            provisionHuskyDispatchers(reference);
            mkdirSync(resolve(reference, 'programs'), { mode: 0o700 });
        }
        writeFileSync(resolve(reference, 'programs', hook), text, { flag: 'wx', mode: 0o600 });
        writeFileSync(resolve(reference, '.husky', hook), invokePreview(reference, hook), { flag: 'wx', mode: 0o600 });
        stubs[hook] = dispatcher(editor.worktree, reference, hook);
        selected.push(hook);
    }
    if (selected.length) return { stubs, binding: { hooks: selected, huskySha256: huskyDispatchersDigest(reference) } };
}

/** Missing or altered reference programs refuse launch and new handback for a bound clone. */
export function verifyGraphifyPreview(editor: MaintenanceEditorClone): boolean {
    const binding = editor.graphifyPreview;
    if (!binding) return true;
    const reference = referenceRoot(editor.root);
    if (!plainDir(reference) || !plainDir(resolve(reference, '.husky')) || !plainDir(resolve(reference, '.husky/_')) || !plainDir(resolve(reference, 'programs'))) return false;
    if (!binding.hooks.length || huskyDispatchersDigest(reference) !== binding.huskySha256) return false;
    return binding.hooks.every(hook => {
        if (!Object.hasOwn(programs, hook)) return false;
        const wrapper = resolve(reference, '.husky', hook);
        const wrapperStat = lstatSync(wrapper, { throwIfNoEntry: false });
        if (!wrapperStat?.isFile() || wrapperStat.nlink !== 1 || readFileSync(wrapper, 'utf8') !== invokePreview(reference, hook)) return false;
        const path = resolve(reference, 'programs', hook);
        const stat = lstatSync(path, { throwIfNoEntry: false });
        return stat?.isFile() && stat.nlink === 1 && sha(readFileSync(path)) === programs[hook];
    });
}
