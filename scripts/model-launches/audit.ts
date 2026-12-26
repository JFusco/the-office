import { scan } from './sources.ts';
import { reconcile } from './inventory.ts';

if (process.argv.slice(2).some(arg => arg !== '--summary')) {
    console.error('Usage: node scripts/model-launches/audit.ts [--summary]');
    process.exit(1);
}

try {
    const { revision, files, sites } = scan(process.cwd());
    const { rows, unmapped, stale, ok } = reconcile(sites);
    if (!ok) process.exitCode = 1;
    console.log(JSON.stringify({
        baseRevision: revision, workingTreeFiles: files, staticMatch: ok, unmapped, stale,
        classified: rows.length,
        rows: process.argv.includes('--summary') ? undefined : rows,
    }, null, 2));
} catch {
    console.error('Incomplete inventory. Check source syntax, paths and reviewed entries.');
    process.exitCode = 1;
}
