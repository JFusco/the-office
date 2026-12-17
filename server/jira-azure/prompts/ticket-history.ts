import type { Stage, StageResult, Ticket } from '../../../src/shared';
import { sanitize } from '../../office/security';
import type { Store } from '../../store/store';
import { capacityInterruptedRun } from '../qa/interrupted-qa-rerun';
import { withoutInterruptedResult } from '../qa/interrupted-run-note';
import { withoutReadOnlyStop } from '../read-only-stop-note';
import { NO_RESULT_RECEIPT } from '../read-only-stop';
import { ownReceipts, ticketForWorker } from '../superseded-receipts';
import { verifiedTransition } from '../transition-readback';

/** A newer pass alone cannot settle a stopped run. Match the placeholder to its saved attempt and worker. */
export function historicalQAInterruptions(store: Store, ticket: Ticket) {
    const archive = ticket.qaHistory || [];
    return archive.flatMap(({ stage, result }, index) => {
        if (stage !== 'qa' && stage !== 'retest' || result.outcome !== 'blocked' || result.paidRuns !== null) return [];
        const receipt = result.receipts.find(r => r.action === stage && r.target === ticket.key &&
            !r.verified && r.uncertain && r.detail === NO_RESULT_RECEIPT);
        if (!receipt) return [];
        const replacements = [ticket.results[stage], ...archive.slice(index + 1).filter(h => h.stage === stage).map(h => h.result)];
        if (!replacements.some(r => r?.outcome === 'passed' && r.commit === result.commit)) return [];
        const row = store.db.prepare(`
            SELECT original.body FROM attempts original
            WHERE original.id=? AND original.ticket=? AND original.stage=? AND original.status='blocked'
              AND EXISTS (SELECT 1 FROM attempts later WHERE later.ticket=original.ticket
                AND later.stage=original.stage AND later.rowid>original.rowid AND later.status='passed'
                AND json_extract(later.body, '$.commit')=?)
        `).get(receipt.id, ticket.key, stage, result.commit) as { body: string } | undefined;
        if (!row) return [];
        const saved = JSON.parse(row.body) as StageResult & { startedAt: string; endedAt: string };
        const own = saved.receipts?.find(r => r.id === receipt.id);
        if (saved.commit !== result.commit || sanitize(saved.summary) !== sanitize(result.summary) || own?.detail !== NO_RESULT_RECEIPT ||
            own.action !== stage || own.target !== ticket.key || own.verified || !own.uncertain ||
            !Number.isFinite(Date.parse(saved.startedAt)) || !Number.isFinite(Date.parse(saved.endedAt))) return [];
        const workers = (store.state.workLog || []).filter(w => w.ticket === ticket.key);
        const workLog = workers.filter(w => w.startedAt >= saved.startedAt && w.endedAt && w.endedAt <= saved.endedAt);
        // The capacity classifier only reads state. Give it the original attempt's time window.
        const interrupted = capacityInterruptedRun({ state: { ...store.state, workLog } } as Store, { key: ticket.key, stage });
        if (!interrupted) return [];
        const later = workers.slice(workers.indexOf(interrupted) + 1);
        const retry = later.findIndex(w => w.stage === stage && w.startedAt >= saved.endedAt);
        if (retry === -1 || later.slice(0, retry).some(w => w.failure?.category === 'uncertain-effect')) return [];
        return [{ stage, commit: result.commit, attemptId: receipt.id, disposition: 'replaced-after-capacity-interruption' as const }];
    });
}

/** Keep current stage handoffs intact. A QA retry archives its previous result before prompt assembly. */
export function ticketHistory(store: Store, ticket: Ticket, stage?: Stage) {
    const shown = ticketForWorker(ticket);
    const current = stage ? withoutReadOnlyStop(store, withoutInterruptedResult(store, shown, stage), stage) : shown;
    const pending = new Set(ticket.repairCycle?.pendingFindingIds);
    const verified = new Set(ticket.findings?.filter(f => f.status === 'verified').map(f => f.id));
    const historical = historicalQAInterruptions(store, ticket);
    const qaHistory = ticket.qaHistory?.flatMap(entry => {
        const prior = entry.result;
        // Suppressed stopped-run placeholders must not come back through the archive.
        if (JSON.stringify(prior) === JSON.stringify(ticket.results[entry.stage])) return [];
        const interruption = historical.find(h => h.stage === entry.stage && prior.receipts.some(r => r.id === h.attemptId));
        const receipts = ownReceipts(ticket, prior.receipts).filter(r => r.id !== interruption?.attemptId && (!r.verified || r.uncertain));
        const findings = prior.findings.filter(f => pending.has(f.id) || f.status !== 'verified' && !verified.has(f.id));
        if (!receipts.length && !findings.length && (interruption || prior.paidRuns !== null)) return [];
        const { commit, outcome, evidence, qaRunDir, paidRuns, resolution, blocker } = prior;
        return [{ stage: entry.stage, result: { commit, outcome, findings, receipts, evidence, qaRunDir, paidRuns, resolution,
            blocker: interruption ? undefined : blocker } }];
    });
    const progressUpdates = ticket.progressUpdates?.map(({ result, ...update }) => {
        const own = { ...result, receipts: ownReceipts(ticket, result.receipts) };
        if (!verifiedTransition(own) || own.findings.some(f => f.status !== 'verified' || pending.has(f.id))) return { ...update, result: own };
        return { ...update, result: { outcome: own.outcome, commit: own.commit,
            receiptIds: own.receipts.map(r => r.id), evidenceIds: own.evidence.map(e => e.id) } };
    });
    return { ...current, progressUpdates, qaHistory: qaHistory?.length ? qaHistory : undefined,
        historicalQAInterruptions: historical.length ? historical : undefined };
}
