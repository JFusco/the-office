import type { AssignedIssue, EffectIntent } from '../../../src/shared';
import type { Store } from '../../store/store';
import { hasStatusWriteReceipt, type StatusTarget } from '../board/status-write-receipt';

export const BACKLOG_PROMOTION = 'backlog-promotion:';
export type PromotionTarget = StatusTarget & { beforeRevision: string };
export type PromotionBefore = { url: string; issue: string; owners: string[]; option: string; events: string[] };
type Promotion = EffectIntent<PromotionTarget>;
export const promotionBase = (store: Pick<Store, 'project'>, key: string) =>
    BACKLOG_PROMOTION + store.project.id + ':' + store.project.repository + ':' + key;

export function promotionEffects(store: Pick<Store, 'db' | 'project'>, status: 'attempted' | 'verified') {
    if (store.project.provider !== 'github') return [];
    const where = status === 'attempted' ? "status IN ('dispatching','uncertain')" : "status = 'verified'";
    const rows = store.db.prepare(`SELECT body FROM effects WHERE ${where} AND id GLOB ?
        AND json_extract(body,'$.operation') = 'github-project-status'
        AND json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.work.kind') = 'issue'`)
        .all(promotionBase(store, 'GH-*'), store.project.id) as { body: string }[];
    return rows.map(row => JSON.parse(row.body) as Promotion);
}

/** Skip only proven unsent refusals. A dispatched predecessor permanently owns this write. */
export function promotionIntent(store: Pick<Store, 'getEffect' | 'project'>, key: string) {
    const base = promotionBase(store, key);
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
        card.revision === receipt.revision && !!issue.assignees?.some(owner => before.owners.some(saved => saved.toLowerCase() === owner.toLowerCase()));
}

/** Only an inventory read that began after verification can credit the observed Ready card. */
export function markObservedPromotions(issues: AssignedIssue[], verifiedBeforeRead: Promotion[]) {
    const byKey = new Map(verifiedBeforeRead.map(effect => ['GH-' + effect.work.id, effect]));
    for (const issue of issues) {
        const effect = byKey.get(issue.key);
        if (effect && matchingPromotion(effect, issue)) issue.observedBacklogPromotion = effect.id;
    }
}

export function promotionWait(store: Pick<Store, 'getEffect' | 'project' | 'state'>, key: string, issue?: AssignedIssue, requireObserved = true) {
    if (store.project.provider !== 'github') return;
    const { saved } = promotionIntent(store, key);
    if (!saved?.dispatchedAt) return;
    if (saved.status !== 'verified') return 'Waiting for the original Backlog-to-Ready write to be verified';
    // A job already admitted from Ready consumed the first-observation fence. Its own recovery and lane rules now apply.
    if (store.state.coordination?.jobs?.some(job => job.key === key && job.admission?.kind === 'pickup' &&
        job.automaticStatus === 'Ready' && Date.parse(job.requestedAt) >= Date.parse(saved.verifiedAt))) return;
    if (requireObserved && (issue?.observedBacklogPromotion !== saved.id || !matchingPromotion(saved, issue)))
        return 'Waiting to observe the verified Ready card and its human owner';
}
