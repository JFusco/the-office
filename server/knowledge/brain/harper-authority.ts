import { lstatSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import type { Store } from '../../store/store';
import { supportsPreview } from '../preview-store';
import { outsideGit } from './harper-release';

// Only the service selects the root. Even an empty setting disables the
// legacy lookup. A project can select only its own allowlisted directory.
export function grantDirectory(store: Store, purpose: 'stage' | 'send') {
    const root = process.env.OFFICE_HARPER_AUTHORITY_ROOT;
    if (root === undefined) return purpose === 'stage' ? store.dataRoot : realpathSync(store.dataRoot);
    if (!isAbsolute(root) || !supportsPreview(store)) throw Error('Invalid Harper authority');
    return join(root, store.project.id);
}

// Recheck the complete path on each read, including a later signature.
// Never follow a redirected parent to a second set of credentials.
export function authorityPath(directory: string) {
    const root = process.env.OFFICE_HARPER_AUTHORITY_ROOT;
    if (root === undefined) return;
    if (!isAbsolute(root) || dirname(directory) !== root) throw Error('Invalid Harper authority');
    for (const path of [root, directory]) {
        const info = lstatSync(path);
        if (!info.isDirectory() || info.uid !== process.getuid?.() || (info.mode & 0o7777) !== 0o700 ||
            realpathSync.native(path) !== path || !outsideGit(path)) throw Error('Unsafe Harper authority');
    }
}
