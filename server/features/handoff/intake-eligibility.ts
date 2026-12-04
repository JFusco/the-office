import { dashboardBlock } from '../../delivery/intake/dependency-bots/dashboard-identity';
import { defaultPickupStatus } from '../../delivery/intake/default-pickup';
import type { Feature } from '../../../src/contracts/features';
import type { OfficeProject, OfficeSnapshot } from '../../../src/shared';
import { deferredPickup } from '../../../src/work/pickup-state';
import { currentApproval, enrolled } from '../enrollment-gate';
import { automaticPickupStatus } from '../../delivery/intake/automatic-lane';
import { promotionWait } from '../../delivery/intake/backlog-promotion-ledger';
import { handsOff } from '../../delivery/harness/scope';
import type { Store } from '../../store/store';
import { latestAssessment } from './disposition-store';

/** What the intake gate reads: a project's state and identity. A Store is one; so is an incident observation. */
export interface IntakeView { state: OfficeSnapshot; project: Pick<OfficeProject, 'id' | 'provider'> & Partial<Pick<OfficeProject, 'repository'>> }

export function automaticTicketIntakeWait(store: IntakeView, key: string): string {
    if (!key) return '';
    const issue = store.state.coordination?.listener.assigned.find(row => row.key === key);
    const dashboard = dashboardBlock(store.project.repository || '', key, issue?.dashboardDisposition);
    if (dashboard) return dashboard;
    if (!issue) return 'Waiting for current configured intake membership';
    const fallback = defaultPickupStatus(store.project);
    const lane = automaticPickupStatus(store.project, store.state.coordination?.pickup?.status || fallback);
    return deferredPickup(store.state, key, fallback, lane) ? `Waiting for ${lane} intake` : '';
}

export function assessmentPromotionWait(store: Store, key: string) {
    if (store.project.provider !== 'github' || !handsOff(store)) return '';
    const issue = store.state.coordination?.listener.assigned.find(row => row.key === key);
    return promotionWait(store, key, issue) || '';
}

/** A Backlog episode waits through other lanes until qualifying Ready membership. */
export function capturePickupWait(store: Store, key: string) {
    if (store.project.provider !== 'github' || !handsOff(store)) return '';
    if (enrolled(store, key)) return '';
    const issue = store.state.coordination?.listener.assigned.find(row => row.key === key);
    const episode = latestAssessment(store, key);
    if (!issue && episode && (!episode.eligibleAt || episode.awaitingReady)) return 'Waiting for current configured intake membership';
    return assessmentPromotionWait(store, key) || (!issue?.linkedPickup && (issue?.pickupStatus === 'Backlog' || episode?.awaitingReady)
        ? automaticTicketIntakeWait(store, key) : '');
}
/** Explicitly created planning is allowed outside intake. Approved delivery keeps its own fences. */
export function automaticIntakeWait(store: IntakeView, feature: Feature): string {
    if (!feature.handoff || !feature.sourceTicket || currentApproval(feature) || feature.publication.some(item => item.effects?.length || item.fence || item.startedApprovalId || item.queued)) return '';
    return automaticTicketIntakeWait(store, feature.sourceTicket);
}
