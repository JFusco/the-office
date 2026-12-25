import { knownEffort, knownModel } from '../../server/telemetry/subscription/boundary';
import { compare } from './compare.ts';
import { reconcile } from './inventory.ts';
import { examples } from './rehearsal.ts';
import { scan } from './sources.ts';
import { trace } from './trace.ts';

// Static callers, isolated adapter observations and hypothetical account evidence stay separate.
// Never inspect a running Office, a profile directory or provider status.
try {
    const { revision, sites } = scan(process.cwd());
    const { rows, ok } = reconcile(sites);
    if (!ok) throw Error('Unmapped sites');
    const sample = process.argv.includes('--trace') ? trace() : undefined;
    const indices = sample ? compare(rows, sample).adapterIndices : [];
    const routes = rows.map((row, i) => {
        const seen = sample?.boundaries[indices.indexOf(i)];
        return { caller: row.file, line: row.line, family: row.family, trigger: row.trigger,
            provider: seen?.provider ?? null, profile: row.profile, executableClass: row.executable,
            requestedModel: seen?.requestedModel === 'fixture' ? 'fixture' : knownModel(seen?.requestedModel),
            requestedEffort: knownEffort(seen?.requestedEffort), boundaryMatches: seen?.matches ?? null,
            estimateMicroUsd: null, effortVerified: false, observedModel: null, observedEffort: null, login: 'unknown', overageEvidenceAgeMs: null,
            eligibility: 'unknown', reason: seen ? 'Stub only. No native or account evidence' : 'No observed attempt', authorized: false };
    });
    console.log(JSON.stringify({ baseRevision: revision, scope: 'offline', inventorySites: routes.length,
        adapterSamples: indices.length, liveAttempts: 0, unknownRoutes: routes.length,
        routes: process.argv.includes('--summary') ? undefined : routes,
        syntheticExamples: process.argv.includes('--examples') ? examples(rows) : undefined }, null, 2));
} catch {
    console.error('No subscription report. Check the launch inventory and requested isolation evidence.');
    process.exitCode = 1;
}
