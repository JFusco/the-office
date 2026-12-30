import { isDeepStrictEqual } from 'node:util';
import type { DependabotAdoption, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { currentOutbox } from '../../../conversations/current-outbox';
import { runtimeOnly } from '../../../triage/work-authority';
import { scheduleRetiredCheckout } from '../../candidate/retired-checkout';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { PullInventory } from '../shared-pr-inventory';
import { admittedMajor, admitMajor, majorClosed, majorTurn } from './major-lane';
import { majorReservation } from './major-reservation';
import { sameReservation } from './observe-reservations';
import { readDisposition, sameDisposition } from './major-disposition';
import { sentOfficeMerge } from './owner-landing';
import { settlementAssignment, settlementHold, unresolvedMergeIntent } from './settlement-hold';

export interface SettlementContext { delivery: GitHubDelivery; stores: () => DependencyStores }

function followup(store: Store, record: DependabotAdoption, reason?: string) {
    if (record.majorFollowup === reason || !store.state.coordination?.adoptions?.includes(record)) return;
    store.transaction(() => {
        if (reason) record.majorFollowup = reason;
        else delete record.majorFollowup;
        store.state.outbox = currentOutbox(store);
    });
}

/** A linked major remains on its own verification path even when a legacy observer sees the merge first. */
export function externalMajor(store: Store, job: TicketJob) {
    const state = store.state.coordination;
    if (!job.existingPR || job.mergeAttempt || job.mergeCommit || unresolvedMergeIntent(store, job)) return;
    return state?.adoptions?.find(r => r.bot === 'pin-courier' && r.majorBranch && r.issue &&
        !r.majorSettlement && r.pr === job.pr && job.key === 'GH-' + r.issue &&
        admittedMajor(r, state.jobs ?? []) && !sentOfficeMerge({ store }, r.url));
}

async function settle({ delivery, stores }: SettlementContext, record: DependabotAdoption) {
    const { store, execute } = delivery, subject = majorReservation(store.state, record, true);
    if (!subject) return;
    const { job, conflict } = subject;
    if (conflict) return followup(store, record, conflict);
    const receipt = record.majorSettlement;
    if (receipt?.successor) return;
    if (!receipt) {
        if (job ? !delivery.observableJobs().includes(job) || externalMajor(store, job) !== record : runtimeOnly(store.state.coordination!)) return;
        if (record.status === 'withdrawn' && (!job || job.status === 'cancelled')) return;
        if (!admittedMajor(record, delivery.jobs) || majorClosed(record, delivery.jobs)) return;
    }
    const before = structuredClone({ history: subject.history, record });
    const current = () => {
        const fresh = majorReservation(store.state, record, true);
        return fresh && !fresh.conflict && fresh.job === job && store.state.coordination?.adoptions?.includes(record) &&
            isDeepStrictEqual(before, { history: fresh.history, record });
    };
    const first = await readDisposition(store, execute, record);
    if (!current()) return;
    if ('open' in first) return followup(store, record, receipt ? reopened : undefined);
    if ('hold' in first) return followup(store, record, first.hold);
    const hold = settlementHold(delivery, record, stores);
    if (hold) return followup(store, record, hold);
    if (receipt && sameDisposition(receipt.proof, first.proof)) return followup(store, record);
    const assignment = () => settlementAssignment(store, record, subject);
    const ownership = assignment();
    const final = await readDisposition(store, execute, record);
    if (!current()) return;
    if (!('proof' in final) || !sameDisposition(first.proof, final.proof))
        return followup(store, record, 'GitHub changed while the Office was checking this upgrade.');
    store.transaction(() => {
        if (!current()) return;
        const reason = settlementHold(delivery, record, stores);
        if (reason) { followup(store, record, reason); return; }
        if (!isDeepStrictEqual(ownership, assignment())) {
            followup(store, record, 'The original assignment changed while the Office checked it. The Office will check again.');
            return;
        }
        const at = store.clock.now().toISOString(), proof = final.proof;
        const detail = proof.outcome === 'declined' ? `Declined. The owner closed PR #${record.pr} without merging it and tracker #${record.issue} is closed.`
            : `The owner merged PR #${record.pr}. The tracker is complete and checks passed on the merged commit.`;
        const withdrawn = record.status === 'withdrawn';
        if (receipt) {
            record.majorSettlement = { ...receipt, at, proof, priorProofs: [...receipt.priorProofs ?? [], receipt.proof] };
        } else {
            admitMajor(store.state.coordination!.adoptions!, record, job?.head, true);
            record.majorSettlement = { at, proof, ...(job && { jobId: job.id }), ...(withdrawn && { successor: 'previously-withdrawn' }) };
        }
        // A new matching, clean tree comparison resolves the earlier mismatch for this landing.
        const observation = record.reservationObservation;
        const landing = proof.landing?.proof, saved = observation?.integrationConflict ?? observation?.landing?.proof;
        if (sameReservation(observation, subject.evidence) && saved && landing?.integration.conflict === false && saved.head === landing.head &&
            saved.merge === landing.merge && saved.prNode === landing.prNode && saved.trackerNode === landing.trackerNode) {
            delete observation.integrationConflict;
            observation.landing = proof.landing;
        }
        record.status = 'withdrawn';
        record.detail = detail;
        record.at = at;
        delete record.majorFollowup;
        if (job) {
            delete job.mergeApprovalRequired;
            if (job.status !== 'cancelled') {
                // The exact queued discovery handoff otherwise loses its binding when cancelled.
                if (!job.branch && !job.head && job.status === 'queued' && job.stage === 'prepare-pr')
                    job.branch = proof.branch;
                job.status = 'cancelled';
                job.updatedAt = at;
                scheduleRetiredCheckout(delivery, job);
            }
        }
        store.state.outbox = currentOutbox(store);
        store.emit('major-upgrade-settled', detail, 'pm', subject.key);
    });
}

const reopened = 'The original pull request reopened after its closure was recorded. Check the original work before taking further action.';

export async function settleMajors(delivery: GitHubDelivery, dependencyStores?: () => DependencyStores, inventory?: PullInventory) {
    const { store } = delivery;
    const stores = dependencyStores ?? (() => new Map([[store.project.id, store]]));
    let open: Set<number> | undefined;
    for (const record of store.state.coordination?.adoptions ?? []) {
        if (store.state.paused || store.state.draining) return;
        if (record.bot !== 'pin-courier' || !record.majorBranch || !admittedMajor(record, delivery.jobs)) continue;
        if (inventory && !open) {
            try { open = new Set((await inventory.read()).map(row => row.number)); }
            catch { return; } // An incomplete inventory never supplies a closure.
        }
        if (open?.has(record.pr)) {
            followup(store, record, record.majorSettlement ? reopened : undefined);
            continue;
        }
        if (record.majorSettlement?.successor) continue;
        try { await settle({ delivery, stores }, record); }
        catch { followup(store, record, 'The Office could not verify the original delivery. It will check again.'); }
    }
}

/** A saved receipt cannot release the next PR after a reopening or a new local owner. */
export async function verifyMajorTurn(context: SettlementContext | undefined, records: DependabotAdoption[]) {
    const receipts = records.filter(r => r.majorSettlement && !r.majorSettlement.successor);
    if (!receipts.length) return true;
    if (!context) return false;
    const { delivery, stores } = context, { store, execute } = delivery;
    const snapshot = structuredClone(receipts.map(r => r.majorSettlement));
    for (const record of receipts) {
        const saved = record.majorSettlement!;
        const current = await readDisposition(store, execute, record);
        const hold = settlementHold(delivery, record, stores);
        const reason = hold || ('hold' in current ? current.hold : !('proof' in current) || !sameDisposition(saved.proof, current.proof) ?
            'The original closure changed. The Office needs to verify it before starting another upgrade.' : '');
        followup(store, record, reason || undefined);
        if (reason || saved !== record.majorSettlement || record.status !== 'withdrawn') return false;
    }
    const all = store.state.coordination!.adoptions!;
    return isDeepStrictEqual(snapshot, receipts.map(r => r.majorSettlement)) &&
        receipts.every(r => {
            const reason = settlementHold(delivery, r, stores);
            if (reason) followup(store, r, reason);
            return all.includes(r) && r.status === 'withdrawn' && !reason;
        }) && !all.some(r => r.majorSettlement && !r.majorSettlement.successor && !receipts.includes(r));
}

/** Recheck local authority at each mutation, even if a previous provider guard awaited a fresh head. */
export function guardMajorTurn(context: SettlementContext | undefined, records: DependabotAdoption[], pr: number) {
    const receipts = records.filter(r => r.majorSettlement && !r.majorSettlement.successor);
    const proofs = structuredClone(receipts.map(r => r.majorSettlement));
    return () => {
        if (!context) {
            if (receipts.length) throw Error('The original settlement needs verification');
            return;
        }
        const { delivery, stores } = context;
        const all = delivery.store.state.coordination?.adoptions ?? [];
        if (!isDeepStrictEqual(proofs, all.filter(r => r.majorSettlement && !r.majorSettlement.successor).map(r => r.majorSettlement)) ||
            receipts.some(r => {
                const reason = settlementHold(delivery, r, stores);
                if (reason) followup(delivery.store, r, reason);
                return !all.includes(r) || r.status !== 'withdrawn' || r.majorFollowup || reason;
            }) ||
            !majorTurn(all, delivery.jobs, pr))
            throw Error('The previous upgrade or its owner changed during admission');
    };
}
