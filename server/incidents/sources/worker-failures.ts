import type { IncidentCandidate } from '../../../src/contracts/incidents';
import { expectedWait } from '../expected-block';
import { boundedEvidence } from '../bounded-evidence';
import { fingerprint } from '../fingerprint';
import { normalizeCause } from '../normalize-cause';
import type { IncidentCollector } from '../observation';
import { VENDOR_REJECTION_DIAGNOSTIC, vendorRejectionWorker } from '../../../src/contracts/vendor-review-readback';

export const FAILURE_WINDOW_MS = 24 * 60 * 60 * 1000;
/** How many failed runs of one cause a project shows as subjects of their own: the newest. */
export const FAILURES_KEPT = 20;

/**
 * Runs that failed after they were dispatched, by the category the harness gave the failure. A
 * failed run is a moment, not a state, so each is counted for 24 hours after it ended; the same
 * failure on several runs in a day is what makes it an incident worth a look. A run the harness
 * cancelled itself, or whose saved result the stage accepted anyway, is not a failure.
 *
 * A cause that fails without end would otherwise add a subject for every run. Of the runs of one
 * cause, only the newest `FAILURES_KEPT` are subjects of their own; an older one is reported
 * `foldedOnly`, so the stopped job it belongs to still takes it in and nothing else shows it. The
 * runs are ranked before an accepted result is left out: a later acceptance frees no place, and
 * since an older run leaves the 24 hours before a newer one, a run once past the newest never
 * comes back as if the cause had returned.
 */
export const workerFailures: IncidentCollector = ({ projectId, provider, state, now }) => {
    // Request contract failures stay visible beyond the ordinary 24-hour worker window.
    // Every affected project contributes to the same harness-owned incident.
    const contracts = (state.workerContracts ?? []).filter(item => !item.compatible).map((item): IncidentCandidate => ({
        subject: { projectId, kind: 'worker-contract', id: item.id, episode: item.at, stage: item.stage, stop: null,
            lastWorker: item.evidence.startsWith('worker:') ? item.evidence.slice(7) : '', head: '', unsettledEffect: false },
        cause: { source: 'worker-failure', provider: item.provider, stage: item.stage, kind: 'request-contract', text: item.id, author: 'harness' },
        expected: null, evidence: boundedEvidence([item.category, item.provider, item.cliVersion ?? 'version unknown', item.model ?? 'model unknown',
            item.dispatched ? 'dispatched' : 'before dispatch', item.evidence, 'Check the emitted request before retrying.'].join(' · ')),
    }));
    const failed = (state.workLog ?? [])
        .filter(run => ['failed', 'interrupted'].includes(run.status) && run.failure?.dispatched && (!run.failure.contractId || run.failure.category === 'uncertain-effect') && run.failure.category !== 'cancelled' && now.getTime() - Date.parse(run.endedAt) < FAILURE_WINDOW_MS)
        .map(run => {
            const subject = { projectId, kind: 'worker', id: run.id, episode: run.endedAt, stage: run.stage, stop: null, lastWorker: run.id, head: '', unsettledEffect: false };
            const cause = { source: 'worker-failure' as const, provider: run.provider, stage: run.stage, kind: run.failure!.code ?? run.failure!.category, text: normalizeCause(run.failure!.detail), author: 'harness' as const };
            const print = fingerprint(cause, subject);
            const scoped = !!vendorRejectionWorker(state, { id: projectId, provider }, run);
            if (scoped) cause.text = normalizeCause(VENDOR_REJECTION_DIAGNOSTIC);
            return { run, subject, cause, print, scoped };
        });
    const byCause = new Map<string, typeof failed>();
    for (const entry of failed) { const runs = byCause.get(entry.print); if (runs) runs.push(entry); else byCause.set(entry.print, [entry]); }
    const past = new Set<string>();
    for (const runs of byCause.values()) {
        if (runs.length <= FAILURES_KEPT) continue;
        const newestFirst = [...runs].sort((a, b) => Date.parse(b.run.endedAt) - Date.parse(a.run.endedAt) || (a.run.id < b.run.id ? -1 : a.run.id > b.run.id ? 1 : 0));
        for (const { run } of newestFirst.slice(FAILURES_KEPT)) past.add(run.id);
    }
    return [...contracts, ...failed.filter(({ run }) => !run.completionAccepted).map(({ run, subject, cause, print, scoped }) => ({
        subject, cause,
        expected: expectedWait({ failure: run.failure!.category }),
        evidence: boundedEvidence(scoped ? VENDOR_REJECTION_DIAGNOSTIC : run.failure!.detail),
        ...(scoped ? { originalFingerprint: print } : {}),
        ...(past.has(run.id) ? { foldedOnly: true as const } : {}),
    }))];
};
