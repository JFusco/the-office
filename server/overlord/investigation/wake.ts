import { requiresObservation } from './outcome';
import { canRecheck, pendingDecisions } from './outbox-outcome';
import { currentOutbox } from '../../conversations/current-outbox';
import { paused, lastControl } from '../cases/pause';
import { caseTools } from './case-tools';
import { preparePatch } from './source-repair';
import { relatedPR } from './readback';
import { takeoverRefusal } from './takeover';
import { GitHubDelivery } from '../../delivery/pipeline/github-delivery';
import { refreshUntilComplete } from '../../workers/bounded-session-refresh';
import { supplement } from './inventory';
import { finishPlan, type Tools } from './dispatch';
import { ownTicket } from '../../office/ticket-key';
import { interruption, missingCoverage, sameResearch } from './continuity';
import { join } from 'node:path';
import { workKey } from '../../../src/contracts/work';
import type { DailyCheckpoint, MaintenanceRun } from '../../../src/shared';
import { LANES } from '../../incidents/observe-projects';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { planningOwner } from '../../incidents/action-planning';
import { referInvestigation } from '../../knowledge/blocker-followups';
import { withoutProviderOccurrence } from '../../knowledge/handoff-admission';
import type { Offices } from '../../scheduling/offices';
import type { Store } from '../../store/store';
import { followPolicy } from '../follow-policy';
import { digest } from '../repair-case';
import { due, latest, observe, record, type Entry } from './journal';
import { investigate } from './session';
import { investigationOwner, investigationStage, isInvestigationClaim } from './claim';
import { leads, sourceFacts, type Lead } from './sources';

export function adviceDigest(advice: string) {
    return digest(withoutProviderOccurrence(advice).trim().replace(/\s+/g, ' '));
}

function deliverBrief(store: Store, entry: Entry) {
    if (paused(store, entry.id)) return;
    const advice = entry.pendingAdvice;
    if (!advice || entry.owner !== 'clear' || store.state.paused || store.state.draining) return;
    const { follow, hold } = sourceFacts(store, entry.work, entry);
    if (!follow || hold) return;
    const material = adviceDigest(advice);
    if (!entry.referredAdvice?.includes(material)) {
        const handoffId = referInvestigation(store, follow, advice);
        if (!handoffId) return;
        entry.handoffId = handoffId;
        entry.referredAdvice = [...(entry.referredAdvice ?? []), material];
        store.save();
    }
    delete entry.pendingAdvice;
    delete entry.pendingAdviceEvidence;
    return true;
}

export function candidates(store: Store, read: () => Lead[], enabled = () => true, includeInbox = false) {
    const current = read();
    observe(store, latest(store), current);
    const history = new Map(latest(store).map(e => [e.id, e]));
    const active: Candidate[] = current.flatMap(lead => {
        if (paused(store, lead.id)) return [];
        const last = history.get(lead.id);
        // A previous worker can finish after its reply was recorded. Recheck admission
        // without paying for a model turn. Changed evidence needs fresh judgment.
        const pendingEvidence = last?.pendingAdviceEvidence ?? last?.evidence;
        if (last?.state === 'waiting' && last.pendingAdvice && last.evidence === lead.evidence && pendingEvidence === lead.evidence && enabled()) {
            const delivered = store.transaction(() => {
                const live = read().find(item => item.id === last.id);
                if (live?.owner !== 'clear' || live.evidence !== pendingEvidence || !deliverBrief(store, last)) return false;
                record(store, last);
                return true;
            });
            if (delivered) return [];
        }
        const reassess = last?.state === 'waiting' && last.pendingAdvice && pendingEvidence !== lead.evidence &&
            !(lead.owner !== 'clear' && sameResearch(last, lead) && pendingEvidence === last.evidence);
        return reassess || due(last, lead, store.clock.now())
            ? [{ store, read, lead, last, continuing: last && sameResearch(last, lead) }] : [];
    });
    if (!includeInbox) return active;
    // A missing action is no longer eligible for any operation. Keep its existing
    // investigation on the clock even if it vanished before the first model reply.
    for (const last of history.values()) {
        if (!last.actionBinding || last.state !== 'unconfirmed' || paused(store, last.id) ||
            !canRecheck(store, last.work.id, last.actionBinding) ||
            current.some(l => l.id === last.id) || last.nextAt && Date.parse(last.nextAt) > store.clock.now().getTime()) continue;
        const evidence = digest([last.id, last.episode, last.actionBinding.revision, 'awaiting-proof']);
        const lead: Lead = { work: last.work, id: last.id, episode: last.episode, key: last.key, owner: 'unknown',
            actionBinding: last.actionBinding, awaitingProof: true, evidence, continuity: evidence, rows: [],
            signals: ['The original action is no longer open. The Office has no proof of its disposition.'],
            ticketRunId: undefined, checkpointId: undefined };
        const reread = () => read().some(l => l.id === last.id) || sourceFacts(store, last.work, last).verified ? [] : [lead];
        active.push({ store, read: reread, lead, last, continuing: true });
    }
    return active;
}

type Candidate = { store: Store; read: () => Lead[]; lead: Lead; last?: Entry; continuing?: boolean };
export function reserve({ store, lead, last, continuing }: Candidate, release: string) {
    return store.transaction(() => {
        if (paused(store, lead.id)) return;
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: investigationStage },
            investigationOwner, investigationStage, 'operations');
        if (!claim) return;
        const now = store.clock.now().toISOString();
        const same = last?.episode === lead.episode;
        const sameThread = last?.id === lead.id;
        const priorStop = last?.providerStop ?? (last && { episode: last.episode, at: last.first });
        const providerStop = requiresObservation(lead.work) ?
            sameThread && last.state !== 'verified' && last.state !== 'unconfirmed' && priorStop?.episode === lead.episode
                ? priorStop : { episode: lead.episode, at: now } : undefined;
        const entry: Entry = { ...lead, claim: claim.id, release, state: 'working', first: last?.first || now,
            decisionIds: pendingDecisions(store, sameThread && last.state !== 'verified'
                ? last.decisionIds ?? last.actionBinding?.decisions : undefined, lead.actionBinding?.decisions),
            providerStop, at: now, nextAt: null, attempts: last && (continuing ?? last.evidence === lead.evidence) ? last.attempts + 1 : 1,
            previouslyOwned: continuing === undefined ? undefined :
                same && sameThread && last.key === lead.key && lead.owner === 'unknown' && (continuing || !!lead.coverage) &&
                (last.owner === 'owned' || last.coverage === 'positive' || last.previouslyOwned),
            turn: same && last.release === release && last.turn ?
                { ...last.turn, evidence: last.turn.evidence ?? last.evidence } : undefined,
            folder: digest([lead.episode, release]), turns: same ? last.turns : 0, handoffId: same ? last.handoffId : undefined,
            ...(same && last?.takeover && { takeover: last.takeover }),
            ...(last?.intervention && { intervention: last.intervention }),
            referredAdvice: sameThread ? last.referredAdvice : undefined,
            pendingAdvice: sameThread ? last.pendingAdvice : undefined,
            pendingAdviceEvidence: sameThread && last.pendingAdvice ? last.pendingAdviceEvidence ?? last.evidence : undefined,
            finding: last?.finding || '', next: last?.next || 'Investigate the original stop.' };
        record(store, entry);
        return entry;
    });
}

export async function runInvestigation(candidate: Candidate, entry: Entry, enabled: () => boolean,
    run: (current: () => boolean, checkpoint: () => void) => ReturnType<typeof investigate>, tools?: Tools) {
    const { read, store } = candidate;
    const control = lastControl(store, entry.id);
    let reason: string | undefined, exact = false;
    const current = () => {
        if (reason) return false;
        if (control?.paused || lastControl(store, entry.id)?.sequence !== control?.sequence) reason = 'Case control changed.';
        else if (!enabled()) reason = 'Investigation gate closed.';
        else if (store.state.paused || store.state.draining) reason = 'Project paused or draining.';
        else if (!store.activeClaims().some(c => c.id === entry.claim && c.status === 'running' && isInvestigationClaim(c, store.project.id)))
            reason = 'Investigation claim lost.';
        else {
            const live = read().find(l => l.id === entry.id);
            if (!live) reason = 'Lead missing.';
            else if (!sameResearch(entry, live)) reason = entry.continuity && live.continuity === entry.continuity
                ? 'Ownership changed.' : 'Case evidence changed.';
            else exact = live.owner === 'clear' && live.evidence === entry.evidence;
        }
        return !reason;
    };
    let finished = false;
    const completed = new Set<string>();
    try {
        if (!current()) return;
        const result = await run(current, () => {
            record(store, entry);
            for (const tool of Object.values(entry.turn?.tools ?? {}))
                if (tool.status === 'completed' && tool.result) completed.add(tool.result);
        });
        const committed = store.transaction(() => {
            if (!current()) return;
            const now = store.clock.now();
            // Transaction rollback restores the store, but not this caller's journal entry.
            const staged: Entry = { ...entry, state: result ? 'waiting' : 'continue', at: now.toISOString() };
            const refusal = result?.takeover && finishPlan(store, staged, read().find(l => l.id === entry.id), candidate.last, tools, result);
            if (result) {
                entry.pendingAdvice = staged.pendingAdvice = !refusal && result.briefTeam ? entry.finding + '\n' + entry.next : undefined;
                entry.pendingAdviceEvidence = staged.pendingAdviceEvidence = entry.pendingAdvice ? entry.evidence : undefined;
            }
            if (refusal) staged.next = 'Office did not admit the proposed operation. ' + refusal;
            else if (result && exact) deliverBrief(store, staged);
            const delay = result ? result.revisitMinutes : 1;
            const backoff = Math.min(1440, 5 * 2 ** Math.min(entry.attempts - 1, 9));
            staged.nextAt = delay > 0 ? new Date(now.getTime() + Math.min(43200, Math.max(delay, backoff)) * 60000).toISOString() : null;
            if (!staged.nextAt && (refusal || staged.takeover?.owner === 'overlord' || staged.takeover && staged.actionBinding))
                staged.nextAt = new Date(now.getTime() + Math.max(30, backoff) * 60000).toISOString();
            record(store, staged);
            store.finishClaim(entry.claim, 'completed');
            return staged;
        });
        if (!committed) return;
        finished = true;
        if (!committed.pendingAdvice) {
            delete entry.pendingAdvice;
            delete entry.pendingAdviceEvidence;
        }
        Object.assign(entry, committed);
    } finally {
        if (!finished) store.transaction(() => {
            const now = store.clock.now();
            record(store, { ...entry, state: 'interrupted', at: now.toISOString(),
                next: interruption(reason, completed.size),
                nextAt: new Date(now.getTime() + Math.min(1440, 5 * 2 ** Math.min(9, entry.attempts)) * 60000).toISOString() });
            store.finishClaim(entry.claim, 'interrupted');
        });
    }
}

type ProjectRead = Pick<Offices, 'projection' | 'incidents' | 'sessions'>;

function maintenanceOwner(store: Store, sessions: ProjectRead['sessions'], run: MaintenanceRun,
    checkpoint: DailyCheckpoint | undefined, hold: string | undefined) {
    if (!checkpoint) return 'unknown';
    const now = store.clock.now(), reads = freezeReads(store, now);
    if (hold || repairFreeze(store.state, { kind: 'maintenance', id: run.id }, now, reads) ||
        repairFreeze(store.state, { kind: 'checkpoint', id: checkpoint.id }, now, reads)) return 'held';

    const { coordination, workLog } = store.state;
    const requests = coordination?.requests?.filter(request => request.key === checkpoint.id &&
        ['retry-checkpoint', 'reconcile-native-checkpoint'].includes(request.action)) || [];
    const ids = new Set([run.id, checkpoint.id, 'recovery:' + run.id, ...requests.map(request => request.id)]);
    if (run.nativeRunId) ids.add(run.nativeRunId);
    if (checkpoint.continuationId) ids.add(checkpoint.continuationId);
    const workers = workLog?.filter(worker => ids.has(worker.requestId)) || [];
    if ([run.status, checkpoint.status, run.blockerFollowup?.status].some(status => status === 'working' || status === 'queued') ||
        requests.some(request => request.status === 'working' || request.status === 'queued') ||
        coordination?.continuations?.some(c => ids.has(c.id) && ['queued', 'working'].includes(c.status)) ||
        store.activeClaims().some(claim => ids.has(claim.work.id)) ||
        workers.some(worker => worker.status === 'running' || worker.status === 'stopping')) return 'owned';

    const inventory = sessions.forProject(store);
    if (inventory.project !== store.project.id) return 'unknown';
    const workerSessions = new Set(workers.map(worker => worker.sessionId).filter(Boolean));
    const matches = inventory.sessions.filter(session => workerSessions.has(session.id) || !!session.requestId && ids.has(session.requestId));
    const active = matches.some(session => session.status === 'active' || session.status === 'waiting');
    const loaded = matches.some(session => session.status === 'loaded');
    if (!inventory.fresh || !inventory.complete) return loaded && !active ? 'unknown' : missingCoverage(inventory.fresh, active);
    if (active) return 'owned';
    return loaded ? 'unknown' : 'clear';
}

export function projectLeads(offices: ProjectRead, item: Parameters<Offices['projection']>[0], owner: (key: string) => string, includeInbox = false) {
    const { store } = item;
    const delivery = new Set<string>();
    const progress = LANES.flatMap(lane => {
        const rows = offices.projection(item, lane);
        if (lane === 'delivery') for (const row of rows) {
            if (row.eligibility.state === 'blocked') delivery.add(workKey(row.work));
        }
        return rows;
    });
    const current = leads(store, progress, offices.incidents.current(), (key, run, checkpoint, hold) => {
        if (run) return maintenanceOwner(store, offices.sessions, run, checkpoint, hold);
        const status = owner(key);
        if (status !== 'unknown' || !key || !ownTicket(store.project, key)) return status;
        const seen = offices.sessions?.forProject(store, key);
        if (!seen || seen.project !== store.project.id || seen.key !== key || seen.fresh && seen.complete) return status;
        const active = seen.ownership.status === 'owned';
        if (!active && seen.ownership.matches.length) return status;
        return missingCoverage(seen.fresh, active);
    })
        .map(lead => ({ ...lead, deliveryLane: lead.rows.some(row => delivery.has(workKey(row.work))) }));
    return includeInbox ? supplement(store, current, currentOutbox(store), owner) : current;
}

/** Use the same lane as the visible blocked queue, regardless of stage or project.
 * Timed follow-ups with no new facts share the ordinary queue with other lanes. */
export function nextInvestigation(queue: Candidate[]) {
    const currentDelivery = ({ lead, last }: Candidate) => lead.deliveryLane &&
        (last?.state !== 'waiting' || !sameResearch(last, lead) || lead.owner === 'clear' &&
            (!last.nextAt && last.evidence !== lead.evidence ||
                !!last.pendingAdvice && (last.pendingAdviceEvidence ?? last.evidence) !== lead.evidence));
    return [...queue].sort((a, b) => Number(!!currentDelivery(b)) - Number(!!currentDelivery(a)) ||
        (a.last?.at || '').localeCompare(b.last?.at || '') ||
        b.lead.rows.length - a.lead.rows.length)[0];
}

/** Require clear ownership of both the original ticket and its published PR. */
export function caseOwnership(store: Store, key: string, owner: (key: string) => string) {
    const issue = owner(key);
    if (issue !== 'clear') return issue;
    const job = store.state.coordination?.jobs?.find(j => j.key === key && ['blocked', 'interrupted'].includes(j.status));
    const pr = job && relatedPR(job);
    return pr ? owner('GH-' + pr) : issue;
}

/** One Office-wide turn budget per normal drive. The HTTP caller supplies no work identity or tools. */
export function wake(offices: Offices, data: string, release: string, open: () => boolean) {
    const dir = join(data, 'overlord'), config = followPolicy(dir);
    if (!config?.policy.investigate) return 'disabled';
    const available = () => open() && followPolicy(dir)?.hash === config.hash;
    const stores = offices.stores(), owner = planningOwner(stores, offices.sessions);
    const queue: Candidate[] = [];
    for (const [project, item] of offices.entries) {
        const { store } = item;
        if (store.state.paused || store.state.draining) continue;
        const read = () => projectLeads(offices, item, key => caseOwnership(store, key, ticket => owner(project, ticket)),
            !!config.policy.supervise);
        queue.push(...candidates(store, read, available, !!config.policy.supervise));
    }
    if ([...stores.values()].some(s => s.activeClaims().some(c => c.stage === investigationStage))) return 'busy';
    const candidate = nextInvestigation(queue);
    if (!candidate || !available()) return 'idle';
    const entry = reserve(candidate, release);
    if (!entry) return 'busy';
    const tools: Tools = { choices: [] };
    void offices.operations.run(() => runInvestigation(candidate, entry, available, async (current, save) => {
        const { store, lead, last } = candidate;
        if (config.policy.supervise) tools.choices = caseTools(store, lead, last, entry.claim);
        const result = await investigate(store, entry, data, config.policy, current, save, undefined, undefined, tools.choices);
        if (result && takeoverRefusal(result)) return result;
        if (result?.takeover?.operation) await refreshUntilComplete(offices.sessions);
        if (result?.takeover?.operation === 'repair' && current()) {
            const item = offices.entries.get(store.project.id);
            const repair = tools.choices.find(tool => tool.action === 'repair');
            if (repair && item?.store === store) {
                const delivery = new GitHubDelivery(store, item.engine, item.coordinator?.execute, offices.sessions);
                tools.patch = await preparePatch(delivery, repair, join(dir, 'investigations', entry.folder, 'work'), current);
                await refreshUntilComplete(offices.sessions);
            }
        }
        return result;
    }, tools)).catch(() => {
        // The interrupted reservation is retained. A later wake re-reads the source before any new turn.
    });
    return 'started';
}
