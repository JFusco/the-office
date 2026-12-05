import type { AssignedIssue, EffectIntent } from '../../../src/shared';
import { isDeepStrictEqual } from 'node:util';
import { sanitize } from '../../office/security';
import type { Store } from '../../store/store';
import { hasStatusWriteReceipt, type StatusTarget } from '../board/status-write-receipt';

export const BACKLOG_PROMOTION = 'backlog-promotion:';
export type PromotionTarget = StatusTarget & { beforeRevision: string };
export type PromotionBefore = { url: string; issue: string; owners: string[]; option: string; events: string[]; generation?: number; assignee?: string };
type Promotion = EffectIntent<PromotionTarget>;
export const promotionBase = (store: Pick<Store, 'project'>, key: string) =>
    BACKLOG_PROMOTION + store.project.id + ':' + store.project.repository + ':' + key;

export function promotionEffects(store: Pick<Store, 'db' | 'project'>, status: 'attempted' | 'verified' | 'prepared') {
    if (store.project.provider !== 'github') return [];
    const where = status === 'attempted' ? "status IN ('dispatching','uncertain')" : 'status = ?';
    const bindings = status === 'attempted' ? [] : [status];
    const rows = store.db.prepare(`SELECT body FROM effects WHERE ${where} AND id GLOB ?
        AND json_extract(body,'$.operation') = 'github-project-status'
        AND json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.work.kind') = 'issue'`)
        .all(...bindings, promotionBase(store, 'GH-*'), store.project.id) as { body: string }[];
    return rows.map(row => JSON.parse(row.body) as Promotion);
}

/** Skip only proven unsent refusals. A dispatched predecessor permanently owns this write. */
export function promotionIntent(store: Pick<Store, 'getEffect' | 'project'>, key: string, placement?: string, generation?: number) {
    const base = promotionBase(store, key) + (placement ? `:triage:${generation}:${placement}` : '');
    for (let attempt = 0; ; attempt++) {
        const id = attempt ? `${base}:retry-${attempt}` : base;
        const saved = store.getEffect<PromotionTarget>(id);
        if (saved?.status !== 'rejected' || saved.dispatchedAt) return { id, saved };
    }
}

export function matchingPromotion(effect: Promotion, issue: AssignedIssue): boolean {
    const card = issue.pickupBoard, target = effect.payload, receipt = effect.receipt;
    const before = effect.expectedState as PromotionBefore;
    return effect.status === 'verified' && issue.key === 'GH-' + effect.work.id && issue.url === before.url &&
        issue.pickupStatus === 'Ready' && card?.project === target.project && card.item === target.item &&
        card.field === target.field && card.option === target.option && hasStatusWriteReceipt(receipt, target, effect.id) &&
        card.revision === receipt.revision && !!issue.assignees?.some(owner => (before.assignee ? [before.assignee] : before.owners).some(saved => saved.toLowerCase() === owner.toLowerCase()));
}

/** The persisted event survives listener history eviction and Store reopen. */
export function reportPromotionWait(store: Store, effect: Promotion, kind: string, detail: string) {
    const key = 'GH-' + effect.work.id;
    const subject = sanitize(`Backlog-to-Ready Effect ${effect.id}.`);
    const recorded = store.db.prepare(`SELECT 1 FROM events WHERE json_extract(body,'$.kind') = ?
        AND json_extract(body,'$.ticket') = ? AND instr(json_extract(body,'$.message'), ?) > 0 LIMIT 1`);
    if (recorded.get(kind, key, subject)) return;
    store.transaction(() => {
        if (!recorded.get(kind, key, subject)) store.emit(kind, `${key} ${subject} ${detail}`, 'pm', key);
    });
}

/** Reject only a preparation that predates this inventory and whose bound card has changed. */
export function rejectStalePromotions(store: Store, issues: AssignedIssue[], preparedBeforeRead: Promotion[]) {
    const byKey = new Map(issues.map(issue => [issue.key, issue]));
    for (const effect of preparedBeforeRead) {
        const issue = byKey.get('GH-' + effect.work.id), target = effect.payload, card = issue?.pickupBoard;
        const before = effect.expectedState as PromotionBefore;
        if (!card?.revision || issue?.url !== before.url || card.project !== target.project ||
            card.item !== target.item || card.field !== target.field) continue;
        if (issue.pickupStatus === 'Backlog' && card.revision === target.beforeRevision && card.option === before.option) continue;
        store.transaction(() => {
            const current = store.getEffect(effect.id);
            if (effect.dispatchedAt || !isDeepStrictEqual(current, effect)) return;
            store.updateEffect(effect.id, 'prepared', row => {
                row.status = 'rejected';
                row.error = 'The prepared Backlog card changed before dispatch';
            });
        });
    }
}

/** Only an inventory read that began after verification can credit the observed Ready card. */
export function markObservedPromotions(issues: AssignedIssue[], verifiedBeforeRead: Promotion[], store?: Store) {
    const byKey = new Map<string, Promotion[]>();
    for (const effect of verifiedBeforeRead) {
        const key = 'GH-' + effect.work.id, prior = byKey.get(key);
        if (prior) prior.push(effect);
        else byKey.set(key, [effect]);
    }
    for (const issue of issues) delete issue.observedBacklogPromotion;
    if (store?.state.coordination?.triage) {
        markTriageReadyObservations(store, issues, byKey);
        return;
    }
    for (const issue of issues) {
        const effects = byKey.get(issue.key) ?? [];
        const legacy = effects.filter(effect => (effect.expectedState as PromotionBefore).generation === undefined);
        const effect = legacy.find(row => matchingPromotion(row, issue)) ?? legacy.at(-1);
        if (!effect) continue;
        if (matchingPromotion(effect, issue)) issue.observedBacklogPromotion = effect.id;
        else if (store && promotionWait(store, issue.key, issue))
            reportPromotionWait(store, effect, 'pickup-promotion-unobserved',
                `Waiting for matching Ready and human ownership. Observed lane ${issue.pickupStatus || 'unknown'}, revision ${issue.pickupBoard?.revision || 'unknown'}.`);
    }
}

function markTriageReadyObservations(store: Store, issues: AssignedIssue[], byKey: Map<string, Promotion[]>) {
    const state = store.state.coordination!, settings = state.triage!;
    if (!settings.enabled) return;
    const rows = new Map(issues.map(issue => [issue.key, issue]));
    const consumed = new Set(state.jobs?.map(job => job.triageEffect));
    for (const [key, effects] of byKey) {
        const issue = rows.get(key);
        const current = effects.filter(effect => {
            const before = effect.expectedState as PromotionBefore;
            return before.generation === settings.generation && before.assignee === settings.assignee && !consumed.has(effect.id);
        });
        const matching = issue ? current.filter(effect => matchingPromotion(effect, issue)) : [];
        if (issue && matching.length === 1) issue.observedBacklogPromotion = matching[0].id;
        for (const effect of current) {
            if (issue?.observedBacklogPromotion === effect.id) continue;
            reportPromotionWait(store, effect, 'pickup-promotion-unobserved', matching.length > 1
                ? 'Multiple saved Ready receipts match this inventory; waiting for an unambiguous placement.'
                : `Waiting for matching Ready and human ownership. Observed lane ${issue?.pickupStatus || 'unknown'}, revision ${issue?.pickupBoard?.revision || 'unknown'}.`);
        }
    }
}

export function hasTriagePromotion(store: Pick<Store, 'getEffect' | 'state'>, issue: AssignedIssue): boolean {
    const settings = store.state.coordination?.triage;
    const effect = issue.observedBacklogPromotion && store.getEffect<PromotionTarget>(issue.observedBacklogPromotion);
    if (!settings?.enabled || !effect || !matchingPromotion(effect, issue)) return false;
    const saved = effect.expectedState as PromotionBefore;
    return saved.generation === settings.generation && saved.assignee === settings.assignee &&
        !store.state.coordination?.jobs?.some(job => job.triageEffect === effect.id);
}

export function promotionWait(store: Pick<Store, 'getEffect' | 'project' | 'state'>, key: string, issue?: AssignedIssue, requireObserved = true) {
    if (store.project.provider !== 'github') return;
    const { saved } = promotionIntent(store, key);
    if (!saved?.dispatchedAt) return;
    if (saved.status !== 'verified') return 'Waiting for the original Backlog-to-Ready write to be verified';
    // A job already admitted from Ready consumed the first-observation fence. Its own recovery and lane rules now apply.
    if (store.state.coordination?.jobs?.some(job => job.key === key &&
        (job.admission?.kind === 'pickup' || job.admission?.kind === 'linked-pr') &&
        job.automaticStatus === 'Ready' && Date.parse(job.requestedAt) >= Date.parse(saved.verifiedAt))) return;
    if (requireObserved && (issue?.observedBacklogPromotion !== saved.id || !matchingPromotion(saved, issue)))
        return 'Waiting to observe the verified Ready card and its human owner';
}
