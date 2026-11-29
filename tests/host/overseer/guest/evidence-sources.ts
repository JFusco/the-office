import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { pythonTestCases } from '../../../../server/overseer/guest/image/build-receipt';
import { GUEST_TESTS } from '../../../../server/overseer/guest/image/repository-files';

/**
 * The repository sources a guest evidence receipt is bound to (#803): every file under these roots,
 * by SHA-256, excluding generated caches and filesystem metadata. Any later source change to one of them makes a receipt stale, so the evidence always describes
 * the code being reviewed. Documentation and the wiki are not bound; they record the evidence.
 */

export const EVIDENCE_ROOTS = Object.freeze([
    'server', 'tests', 'src/contracts', 'scripts/build-guest-image.mjs', 'scripts/build-guest-launcher.mjs', 'package.json', 'pnpm-lock.yaml',
]);

export function evidenceSources(repository: string): Record<string, string> {
    const sources: Record<string, string> = {};
    const visit = (path: string) => {
        const stat = statSync(path, { throwIfNoEntry: false });
        if (!stat) return;
        const name = basename(path);
        if (stat.isDirectory()) {
            if (name === 'node_modules' || name === '__pycache__') return;
            for (const child of readdirSync(path).sort()) visit(join(path, child));
        } else if (stat.isFile() && name !== '.DS_Store' && !name.endsWith('.pyc')) {
            sources[relative(repository, path)] = createHash('sha256').update(readFileSync(path)).digest('hex');
        }
    };
    for (const root of EVIDENCE_ROOTS) visit(join(repository, root));
    return Object.fromEntries(Object.entries(sources).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

/** The named guest-side cases expected from the current, receipt-bound sources. */
export function expectedGuestCases(repository: string): string[] {
    return pythonTestCases(GUEST_TESTS.map(name => ({ name, bytes: readFileSync(join(repository, 'tests/unit/overseer/guest/image', name)) })));
}
