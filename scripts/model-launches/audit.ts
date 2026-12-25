import { scan } from './sources.ts';
import { reconcile } from './inventory.ts';
import { trace } from './trace.ts';
import { compare } from './compare.ts';

try {
    const { revision, files, sites } = scan(process.cwd());
    const { rows, unmapped, stale, ok } = reconcile(sites);
    let evidence;
    if (!ok) process.exitCode = 1;
    else if (process.argv.includes('--trace')) {
        try { evidence = compare(rows, trace()); }
        catch { process.exitCode = 1; }
    }
    console.log(JSON.stringify({
        baseRevision: revision, workingTreeFiles: files, staticMatch: ok, unmapped, stale,
        execution: evidence ? 'adapter samples only' : 'incomplete',
        nativeStubs: evidence?.nativeStubs ?? 0, injected: evidence?.injected ?? 0,
        classified: rows.length,
        rows: process.argv.includes('--summary') ? undefined : rows.map((row, i) => ({ ...row, adapterSample: evidence?.matched[i] ?? false })),
    }, null, 2));
} catch {
    console.error('Incomplete inventory. Check source syntax, paths and reviewed entries.');
    process.exitCode = 1;
}
