import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { inspectionOverrides } from '../../closeout/covered-alert/inspection-env';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

type Source = Pick<GitHubDelivery, 'api' | 'store' | 'execute'>;
export interface IntegrationEvidence {
    tip: string;
    tree: string;
    base?: string;
    comparison?: string;
    conflict?: boolean;
}
export const oid = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);

/** No checkout updates or fetches. A clean reconstruction may write objects only into disposable storage. */
async function localTree({ store, execute }: Source, base: string, head: string) {
    const cwd = store.project.repo;
    const dir = await mkdtemp(join(tmpdir(), 'office-landing-'));
    const env = { GIT_NO_REPLACE_OBJECTS: '1', GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1',
        GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' };
    const options = { cwd, readOnly: true, timeout: 15000, env, envRemove: inspectionOverrides() };
    try {
        const objects = (await execute('git', ['rev-parse', '--path-format=absolute', '--git-path', 'objects'], options)).trim();
        if (!objects.startsWith('/') || /[:\r\n]/.test(objects)) return;
        // Use the checkout only as an object source, never run its configured merge drivers.
        await execute('git', ['init', '--bare', '--quiet', '--template='], { ...options, cwd: dir });
        const tree = (await execute('git', ['merge-tree', '--write-tree', base, head], { ...options, cwd: dir,
            env: { ...env, GIT_ALTERNATE_OBJECT_DIRECTORIES: objects } })).trim();
        if (oid(tree)) return tree;
    } catch { /* Historical inputs may no longer be in this project's local object database. */ }
    finally { await rm(dir, { recursive: true, force: true }); }
}

/** Require target containment. Compare the tree only against the actual first parent and final PR head. */
export async function landingIntegration(source: Source, merge: string, head: string): Promise<IntegrationEvidence | 'target' | 'unavailable'> {
    const { target } = source.store.project;
    const tip = (await source.api('commits/' + encodeURIComponent(target)))?.sha;
    if (!oid(tip) || !oid(merge) || !oid(head)) return 'unavailable';
    if (tip !== merge) {
        const comparison = await source.api('compare/' + merge + '...' + tip);
        const base = comparison?.base_commit?.sha, common = comparison?.merge_base_commit?.sha;
        const ahead = comparison?.ahead_by, behind = comparison?.behind_by;
        if (['diverged', 'behind', 'identical'].includes(comparison?.status) ||
            oid(base) && base !== merge || oid(common) && common !== merge ||
            ahead === 0 || Number.isSafeInteger(behind) && behind > 0) return 'target';
        if (comparison?.status !== 'ahead' || !oid(base) || !oid(common) ||
            !Number.isSafeInteger(ahead) || ahead < 1 || behind !== 0) return 'unavailable';
    }
    const landed = await source.api('git/commits/' + merge);
    if (!oid(landed?.sha)) return 'unavailable';
    if (landed.sha !== merge) return 'target';
    if (!oid(landed.tree?.sha)) return 'unavailable';
    const tree: string = landed.tree.sha, parents = landed.parents;
    if (!Array.isArray(parents) || !parents.length) return { tip, tree };
    const base = oid(parents[0]?.sha) ? parents[0].sha as string : undefined;
    const second = parents[1]?.sha;
    if (parents.length === 2 && !oid(second)) return 'unavailable';
    if (parents.length > 2 || parents.length === 2 && second !== head)
        return { tip, tree, ...(base && { base }), conflict: true };
    if (!base) return { tip, tree };
    const comparison = await localTree(source, base, head);
    return { tip, tree, base, ...(comparison && { comparison, conflict: comparison !== tree }) };
}
