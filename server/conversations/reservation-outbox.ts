import { isDeepStrictEqual } from 'node:util';
import { officeTime } from '../../src/contracts/office-time';
import type { ReservationObservation } from '../../src/contracts/major-reservation';
import type { WorkRef } from '../../src/contracts/work';
import type { DependabotAdoption, HumanAction, OfficeSnapshot, TicketJob } from '../../src/shared';
import {
    competingAssignment, dependentPullDetail, dependentWorkDetail, hasActiveReservationAssignment, majorReservation, reservationFactConflict,
    reservationHeld, reservationHold, reservationWriteUnsettled, trackerClosureDetail, unconfirmedReservationWrite,
    jobIdentity, withReservationConflict, type MajorReservation,
} from '../delivery/intake/dependency-bots/major-reservation';
import type { FreezeReads } from '../incidents/repair/freeze-reads';

// A recorded check can move without adding evidence. JSON omits an absent instruction.
function material({ updatedAt: _updatedAt, reservationDetail: _reservationDetail, ...action }: HumanAction) {
    return { ...action, nextAction: action.nextAction,
        detail: action.detail.replace(/ (?:The listener scheduled a project check for|Next project check on) [^\n]*\.$/, '') };
}

const checkOnNextPoll = 'The Office will check the original pull request and tracker on the next poll.';

export function matchingAdoptionDelivery(record: DependabotAdoption, jobs: readonly TicketJob[]): TicketJob | undefined {
    const matches = jobs.filter(job => job.status !== 'cancelled' && job.existingPR &&
        job.pr === record.pr && job.prUrl === record.url && job.key === 'GH-' + record.issue);
    return matches.length === 1 ? matches[0] : undefined;
}

/** Keep the existing stop's reply target and instructions. A wait on its own is informational. */
export function reservationOutbox(state: OfficeSnapshot, outbox: HumanAction[], current: Set<string>, now: string,
    adoptionStops: DependabotAdoption[], addAdoptionStop: (record: DependabotAdoption, ticket?: string) => void,
    readUnsettled?: FreezeReads['unsettled'], activeWork?: () => readonly WorkRef[], deliveryStop?: (job: TicketJob) => boolean,
    keepAdoptionSeparate?: (deliveryId: string) => boolean) {
    const reservations = new Map<number, { record: DependabotAdoption; reservation: MajorReservation; delivery?: string }>();
    for (const record of state.coordination?.adoptions ?? []) {
        const reservation = majorReservation(state, record);
        if (!reservation) {
            const linked = record.majorFollowup && !record.majorSettlement && majorReservation(state, record, true);
            if (record.majorFollowup && (record.majorSettlement || linked && !linked.conflict &&
                linked.job && linked.job.status !== 'cancelled')) {
                const id = `major-followup:${record.id}`;
                const item = outbox.find(a => a.id === id);
                current.add(id);
                if (!item) outbox.unshift({ id, title: `Check the closure of PR #${record.pr}`, detail: record.majorFollowup,
                    role: 'pm', ticket: 'GH-' + record.issue, url: record.url, status: 'watching', createdAt: now, updatedAt: now,
                    nextAction: 'Morgan needs to verify the original closure.' });
                else if (item.status !== 'watching' || item.detail !== record.majorFollowup)
                    Object.assign(item, { status: 'watching', detail: record.majorFollowup, updatedAt: now });
            }
            continue;
        }
        const job = !reservation.conflict && reservation.job;
        const jobId = job && `ticket-job:${job.id}`;
        const delivery = jobId && (deliveryStop ? deliveryStop(job) : current.has(jobId)) ? jobId : undefined;
        if (!reservations.has(record.pr) || delivery && !reservations.get(record.pr)?.delivery)
            reservations.set(record.pr, { record, reservation, delivery });
    }
    const foldsAdoption = (delivery: string | undefined) => delivery && !keepAdoptionSeparate?.(delivery);
    const localTicket = (key: string) => state.tickets.some(t => t.key === key) ? key : '';
    for (const record of adoptionStops) {
        const match = reservations.get(record.pr);
        if (!foldsAdoption(match?.delivery))
            addAdoptionStop(record, match && localTicket(match.reservation.key));
    }

    if (!reservations.size) return;
    const unsettled = readUnsettled?.();
    let work: readonly WorkRef[] | undefined;
    const check = state.coordination?.listener?.nextCheckAt;
    const schedule = check && Number.isFinite(Date.parse(check)) ? `The listener scheduled a project check for ${officeTime(check)}.` : '';
    for (const { record, reservation, delivery } of reservations.values()) {
        const { job, key, conflict, url, evidence } = reservation;
        const { target, dependentPull, job: observedJob, ...identity } = evidence;
        const prior = record.reservationObservation;
        const observation = prior && !conflict &&
            (prior.pull === 'merged' ? !!target && prior.target === target : prior.target === undefined || prior.target === target) &&
            Object.entries(identity).every(([k, v]) => isDeepStrictEqual(prior[k as keyof typeof prior], v)) &&
            isDeepStrictEqual(jobIdentity(prior.job), jobIdentity(observedJob)) ? prior : undefined;
        const adoption = `dependabot:${record.pr}`;
        // The incident collector may establish that a delivery stop owns this reservation even if its
        // unfiltered ledger projection did not render that stop. Stopped work already reads the job.
        if (delivery && !current.has(delivery)) continue;
        let explanation: Pick<ReservationObservation, 'reason' | 'detail' | 'next'> | undefined = observation;
        if (!conflict) {
            const factConflict = observation ? reservationFactConflict(observation, reservation) : '';
            const control = reservationHeld(state.project, reservation) ? reservationHold
                : reservationWriteUnsettled(state, reservation, unsettled) ? unconfirmedReservationWrite : undefined;
            const clearedControl = observation && [reservationHold, unconfirmedReservationWrite]
                .some(({ detail }) => observation.detail.startsWith(detail));
            if (control) {
                const controlled = withReservationConflict(control, factConflict);
                if (controlled.reason !== observation?.reason || controlled.detail !== observation.detail ||
                    controlled.next !== observation.next) explanation = controlled;
            }
            else if (clearedControl ||
                factConflict && (observation?.reason !== 'evidence' || observation.detail !== factConflict)) {
                explanation = { reason: 'evidence', detail: factConflict || 'The Office needs to confirm what is still holding this upgrade.',
                    next: checkOnNextPoll };
            } else if (observation?.reason === 'decision' && observation.detail === trackerClosureDetail) {
                // Only a tracker decision needs the active assignments. Other waits are independent of the scheduler.
                work ??= activeWork?.();
                if (hasActiveReservationAssignment(state, reservation, work)) explanation = competingAssignment;
                else if (!delivery && (job?.status === 'blocked' || job?.status === 'interrupted'))
                    explanation = { reason: 'wait', detail: 'The delivery is waiting to resume.',
                        next: 'The Office will check the tracker as delivery progresses.' };
            }
        }
        const separateDecision = !!delivery && !!keepAdoptionSeparate?.(delivery) && explanation?.reason === 'decision';
        const stop = (!separateDecision && delivery) || (current.has(adoption) ? adoption : undefined);
        const id = stop || `major-reservation:${record.pr}`;
        const index = outbox.findIndex(a => a.id === id);
        const item = outbox[index];
        const original = state.outbox?.find(a => a.id === id);
        const liveJob = !conflict && job && ['queued', 'working', 'watching'].includes(job.status);
        const next = explanation?.next || (liveJob ? 'The Office will check its progress on the next poll.'
            : 'Morgan needs to check the original pull request and tracker.');
        const reason = conflict || explanation?.detail || (liveJob ? 'The Office is still working on this upgrade.'
            : 'The Office has not verified how this upgrade ended.');
        const context = job?.status === 'cancelled'
            ? evidence.job?.retired ? 'The Office handoff was retired after verified external delivery.' : 'The Office stopped its delivery.'
            : !job && !conflict ? 'There is no delivery job.' : '';
        const title = `PR #${record.pr} holds the major upgrade slot`;
        const stopItem = stop ? item : undefined;
        const foldedAdoptions = foldsAdoption(delivery) ? adoptionStops.filter(a => a.pr === record.pr) : [];
        const stopDetails = new Set([stopItem?.detail, ...foldedAdoptions.map(a => a.detail)]);
        const ticket = localTicket(key);
        const tracker = !ticket && key ? `Tracker #${evidence.issue}.` : '';
        const reservationDetail = [stopItem && title + '.', tracker, context, record.majorFollowup !== reason && record.majorFollowup, reason,
            'Later major upgrades in this project wait until it clears.',
            evidence.job?.dependentWork && dependentWorkDetail, dependentPull && dependentPullDetail,
            stopItem && next, schedule].filter(Boolean).join(' ');
        const stopDetail = [...stopDetails].filter(Boolean).join('\n');
        const detail = [stopDetail, reservationDetail].filter(Boolean).join('\n');
        const savedAt = original?.updatedAt || stopItem?.updatedAt || observation?.at || record.at;
        const updatedAt = separateDecision ? observation?.at ?? record.at :
            original && observation && Date.parse(observation.at) > Date.parse(savedAt) ? observation.at : savedAt;
        const action: HumanAction = stopItem ? { ...stopItem, ticket, detail, updatedAt, reservationDetail,
            ...(separateDecision && { nextAction: next }),
            ...((foldedAdoptions.length > 0 || explanation?.reason === 'decision') && { adoptionDecision: true }) } : {
            id, title, detail, ticket, url: conflict ? '' : url, role: 'pm', nextAction: next,
            status: explanation?.reason === 'decision' ? 'open' : 'watching',
            createdAt: item?.createdAt || observation?.at || record.at, updatedAt,
        };
        if (action.nextAction === undefined) delete action.nextAction;
        if (!separateDecision && original && !isDeepStrictEqual(material(action), material(original))) {
            if (!stopItem || !observation) {
                action.updatedAt = observation?.at ?? now;
            } else {
                // The first part is the stop's own text, which can change while the reservation is overridden.
                const marker = `\n${title}.`;
                const previousStop = original.detail.startsWith(title + '.') ? '' : original.detail.split(marker)[0];
                if (original.status !== action.status || previousStop !== stopDetail || original.title !== action.title ||
                    original.nextAction !== action.nextAction ||
                    original.ticket !== ticket || original.url !== action.url) action.updatedAt = now;
            }
        }
        if (item) outbox[index] = action;
        else outbox.unshift(action);
        current.add(id);
    }
}
