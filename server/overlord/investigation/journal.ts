import { attribution, attributionSummary, type Attribution, type InterventionAction } from './attribution';
import { requiresObservation } from './outcome';
import { canRecheck } from './outbox-outcome';
import { caseSubject } from '../cases/learning';
import { paused } from '../cases/pause';
import { caseEvent, publicText } from '../cases/replay';
import { sameResearch } from './continuity';
import type { Store } from '../../store/store';
import type { Tool } from './read-plan';
import type { Lead } from './sources';
import { sourceFacts } from './sources';
import { captureLearning, learningDigest } from '../../knowledge/learning-events';

// Allow for the longest attribution summary and a separating space.
const attributionSpace = 100;

export type Entry = Lead & {
    state: 'working' | 'continue' | 'waiting' | 'interrupted' | 'progressing' | 'unconfirmed' | 'verified';
    at: string; first: string; nextAt: string | null; claim: string; release: string;
    /** Observation must follow the current provider stop, even when the thread is reused. */
    providerStop?: { episode: string; at: string };
    decisionIds?: string[];
    finding: string; next: string; turns: number; attempts: number; folder: string; session?: string;
    handoffId?: string; pendingAdvice?: string; pendingAdviceEvidence?: string;
    referredAdvice?: string[];
    previouslyOwned?: boolean;
    takeover?: { reason: string; owner: 'overlord' | 'operator' | 'external'; at: string; episode: string };
    intervention?: { episode: string; evidence?: string; action: InterventionAction; receipt: string; revision: string };
    attribution?: Attribution;
    /** The private log holds the full request and outcomes. Missing results have unknown disposition. */
    turn?: { id: string; request: string; evidence?: string; tools: Partial<Record<Tool,
        { status: 'requested' | 'completed' | 'failed'; result?: string }>> };
};
export function latest(store: Store): Entry[] {
    return store.db.prepare('SELECT body FROM investigation_log WHERE sequence IN (SELECT MAX(sequence) FROM investigation_log GROUP BY thread) ORDER BY sequence DESC')
        .all().map(r => JSON.parse(String(r.body)));
}
export function record(store: Store, entry: Entry) {
    caseEvent(entry);
    const announce = entry.state === 'working' && (entry.owner === 'clear' || !entry.key && !!entry.actionBinding) && !store.db.prepare(
        `SELECT 1 FROM investigation_log WHERE thread=? AND json_extract(body,'$.state')='working'
        AND (json_extract(body,'$.owner')='clear' OR (json_extract(body,'$.key')='' AND json_extract(body,'$.actionBinding') IS NOT NULL))
        LIMIT 1`).get(entry.id) && store.activeClaims().some(c => c.id === entry.claim && c.status === 'running');
    store.db.prepare('INSERT INTO investigation_log(thread,body) VALUES (?,?)').run(entry.id, JSON.stringify(entry));
    if (announce) store.note('overlord-takeover', 'Overlord is taking over ' + publicText(entry.key || entry.work.kind) + '.');
}
export function due(previous: Entry | undefined, lead: Lead, now: Date) {
    if (!previous || !sameResearch(previous, lead) || ['verified','progressing','unconfirmed'].includes(previous.state)) return true;
    if (previous.state === 'waiting' && !previous.nextAt && lead.owner === 'clear' && previous.evidence !== lead.evidence) return true;
    return !!previous.nextAt && Date.parse(previous.nextAt) <= now.getTime();
}

/** Read each admitted receipt once from the original thread, with its own episode and finding. */
function interventionHistory(store: Store, last: Entry): Entry[] {
    if (!last.intervention) return [last];
    const seen = new Set<string>();
    const rows = store.db.prepare('SELECT body FROM investigation_log WHERE thread=? ORDER BY sequence').all(last.id)
        .map(row => JSON.parse(String(row.body)) as Entry).filter(entry => {
            const receipt = entry.intervention?.receipt;
            if (!receipt || seen.has(receipt)) return false;
            seen.add(receipt);
            return true;
        });
    // A later investigator can update the diagnosis while carrying the same receipt.
    const decision = rows.at(-1);
    if (last.finding && last.finding !== decision?.finding) {
        if (decision?.intervention?.episode === last.episode) {
            const combined = last.finding + '\nEarlier decision: ' + decision.finding;
            // Both the summary and Harper's catalog entry must fit. Reserve space for
            // the stage, disposition, timestamp and digest that appendLearningFacts adds.
            const evidence = { episode: last.episode, ownerOutcome: 'verified', intervention: decision.intervention, finding: combined };
            if (attributionSpace + combined.length <= 1500 && JSON.stringify(evidence).length + 130 <= 1500) {
                decision.finding = combined;
                return rows;
            }
        }
        rows.push({ ...last, intervention: undefined });
    }
    return rows;
}

/** Disappearance, check completion and resumption are distinct from proof of the original objective. */
export function observe(store: Store, entries: Entry[], current: Lead[]) {
    const now = store.clock.now();
    for (const last of entries) {
        if (last.state === 'working' && store.activeClaims().some(c => c.id === last.claim)) continue;
        const active = current.find(item => item.id === last.id);
        const provider = requiresObservation(last.work);
        if (active && (last.state === 'verified' && paused(store, last.id) ||
            provider && (last.state === 'verified' || last.state === 'unconfirmed' ||
                (last.providerStop?.episode ?? last.episode) !== active.episode))) {
            const at = now.toISOString();
            store.transaction(() => record(store, { ...last, state: 'interrupted', attribution: undefined, at, nextAt: at,
                rows: active.rows, owner: active.owner, deliveryLane: active.deliveryLane,
                ...(provider && { providerStop: { episode: active.episode, at } }),
                next: 'The original stop returned. Check the current evidence.' }));
            continue;
        }
        if (active && last.state !== 'working' && last.state !== 'progressing') continue;
        const { job, verified, superseded, follow } = sourceFacts(store, last.work, last);
        // Another case may get the next model turn. Report this stop during observation.
        if (active && last.state === 'progressing') {
            if (job?.status === 'blocked' || job?.status === 'interrupted') {
                const at = now.toISOString();
                store.transaction(() => record(store, { ...last, state: 'interrupted', attribution: undefined, at, nextAt: at,
                    rows: active.rows, owner: active.owner, deliveryLane: active.deliveryLane,
                    next: 'Delivery blocked again. Check the new stop and the original outcome.' }));
            }
            continue;
        }
        const state = active ? 'interrupted' : verified ? 'verified' :
            job && ['working','queued','watching'].includes(job.status) ? 'progressing' : 'unconfirmed';
        const next = active ? 'Review the interrupted turn and continue from saved evidence.' :
            verified ? 'Original owner verified completion.' : state === 'progressing' ?
                'Watch the original delivery through completion.' : superseded ?
                    'A later checkpoint re-observed the sources. No completion proof for the original run.' :
                    'Check the original outcome. No completion proof yet.';
        if (last.state === state && !(state === 'unconfirmed' && superseded && last.next !== next)) continue;
        store.transaction(() => {
            const recheck = state === 'unconfirmed' && last.actionBinding && canRecheck(store, last.work.id, last.actionBinding);
            const nextAt = active ? now.toISOString() : recheck ? last.nextAt ?? new Date(now.getTime() + 30 * 60000).toISOString() : null;
            const credit = state === 'verified' ? attribution(store, last) : undefined;
            record(store, { ...last, state, attribution: credit, next: credit ? attributionSummary(credit) : next, at: now.toISOString(), nextAt });
            const subject = follow?.source ?? caseSubject(last, store);
            if (state === 'verified' && subject) for (const entry of interventionHistory(store, last)) {
                const { intervention, finding } = entry;
                if (!finding && !intervention) continue;
                const episode = intervention?.episode ?? entry.episode;
                const result = { episode, ownerOutcome: state, ...(intervention && { intervention }) };
                // Keep the original outcome identity even when the recorded diagnosis changes.
                const identity = last.intervention ? episode + ':' + learningDigest(result) : episode;
                const previousId = `${subject.kind}:${subject.id}:recovery:${identity}`;
                if (last.intervention && store.state.knowledge?.learningConsumed?.some(id => id === previousId || id.startsWith(previousId + ':'))) continue;
                const outcome = attribution(store, entry);
                const evidence = last.intervention ? { ...result, finding } : result;
                const withProof = { ...evidence, attribution: outcome };
                // Keep the receipt and diagnosis intact when adding proof would truncate Harper's catalog entry.
                const fits = (outcome.proof || outcome.operatorAssisted) && JSON.stringify(withProof).length + 130 <= 1500;
                captureLearning(store, subject, follow?.key || last.key, 'recovery', identity,
                    fits ? withProof : evidence, attributionSummary(outcome) + ' ' + finding);
            }
        });
    }
}
