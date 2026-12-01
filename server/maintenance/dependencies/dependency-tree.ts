import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import type { command } from '../../workers/process';
import { gitEnvironment } from '../publication/clone-git-environment';
import { dependencyPath, type DependencyFiles } from './dependency-inputs';
import { supplyWait } from './dependency-policy';
import { plainDirectory, protectedBytes } from './protected-files';

const dependencyFile = /(^|\/)package\.json$|^pnpm-(?:lock|workspace)\.yaml$|\.patch$/;
const localConfiguration = /(^|\/)(?:\.npmrc|\.?pnpmfile\.[^/]+)$/i;
export const dependencyCommit = /^[a-f0-9]{40}$/;
const fileLimit = 32 * 1024 * 1024;

/** Cross-check the physical files against the exact committed tree using Git's own blob identity. */
export async function readDependencyTree(execute: typeof command, projectRoot: string, head: string, expectedTree?: string) {
    plainDirectory(projectRoot);
    if (!dependencyCommit.test(head) || expectedTree !== undefined && !dependencyCommit.test(expectedTree))
        return supplyWait('resolution', 'Invalid dependency commit or tree binding');
    const git = (args: string[]) => execute('git', args, {
        cwd: projectRoot, executablePath: '/usr/bin/git', replaceEnv: gitEnvironment({}, {}), timeout: 15_000, readOnly: true,
    });
    const tree = (await git(['rev-parse', '--verify', `${head}^{tree}`])).trim();
    if (!dependencyCommit.test(tree) || expectedTree !== undefined && tree !== expectedTree)
        return supplyWait('resolution', 'The candidate dependency tree differs from the pinned commit');
    const files: Record<string, Buffer> = Object.create(null);
    for (const row of (await git(['ls-tree', '-r', '-z', tree])).split('\0').filter(Boolean)) {
        const tab = row.indexOf('\t'), path = row.slice(tab + 1);
        if (localConfiguration.test(path))
            return supplyWait('unsupported-inputs', 'Project-supplied package-manager configuration needs a separately supported policy');
        if (!dependencyFile.test(path)) continue;
        const match = /^(100644|100755) blob ([a-f0-9]{40})$/.exec(row.slice(0, tab));
        if (tab === -1 || !match || !dependencyPath(path) || Object.hasOwn(files, path))
            return supplyWait('resolution', 'A committed dependency input has an unsupported file or path');
        const bytes = protectedBytes(resolve(projectRoot, path), fileLimit);
        const hash = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
        if (hash !== match[2]) return supplyWait('integrity', 'The physical dependency inputs differ from the committed tree');
        files[path] = bytes;
    }
    return { tree, files: files as DependencyFiles };
}
