import { dirname, resolve } from 'node:path';
import { supplyWait } from './dependency-policy';
import { pathsDisjoint, plainDirectory } from './protected-files';

const systemSubtrees = ['/System/Library', '/usr/lib', '/usr/share'];

/** A metadata grant names each physical parent. It never grants a directory's contents. */
export function materializerAncestors(subtrees: readonly string[], literals: readonly string[]) {
    if (subtrees.some(path => systemSubtrees.some(system => !pathsDisjoint(system, path))))
        return supplyWait('policy', 'Stock materialization cannot grant a system read subtree');
    const names = new Set<string>();
    for (const path of [...subtrees, ...literals]) {
        if (resolve(path) !== path || path === '/') return supplyWait('policy', 'Expected a canonical materialization input path');
        for (let dir = dirname(path); !names.has(dir); dir = dirname(dir)) names.add(dir);
    }
    return [...names].sort();
}

export function verifyMaterializerAncestors(directories: readonly string[]) {
    for (const path of directories) plainDirectory(path);
}
