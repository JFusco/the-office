import { existsSync, realpathSync } from 'node:fs';
import { sep } from 'node:path';

/**
 * An existing file or directory must resolve strictly below the root.
 * This check alone cannot authorize access or protect a later open from changes.
 */
export function containedFile(path: string, root: string) {
    if (!path || !existsSync(path) || !existsSync(root))
        return false;
    const p = realpathSync(path), r = realpathSync(root);
    return p.startsWith(r + sep);
}
