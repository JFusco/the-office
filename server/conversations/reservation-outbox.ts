import { isDeepStrictEqual } from 'node:util';
import { officeTime } from '../../src/contracts/office-time';
import type { DependabotAdoption, HumanAction, OfficeSnapshot } from '../../src/shared';
import { competingAssignment, hasActiveReservationAssignment, majorReservation, trackerClosureDetail, type MajorReservation } from '../delivery/intake/dependency-bots/major-reservation';

// A recorded check can move without adding evidence. JSON omits an absent instruction.
function material(action: HumanAction) {
    return { ...action, nextAction: action.nextAction,
        detail: action.detail.replace(/ (?:The listener scheduled a project check for|Next project check on) [^\n]*\.$/, '') };
}

/** Keep the existing stop's reply target and instructions. A wait on its own is informational. */
export function reservationOutbox(state: OfficeSnapshot, outbox: HumanAction[], current: Set<string>, now: string,
    adoptionStops: DependabotAdoption[], addAdoptionStop: (record: DependabotAdoption) => void) {
    const reservations = new Map<number, { record: DependabotAdoption; reservation: MajorReservation; delivery?: string }>();
    for (const record of state.coordination?.adoptions ?? []) {
        const reservation = majorReservation(state, record);
        if (!reservation) continue;
        const jobId = reservation.job && `ticket-job:${reservation.job.id}`;
        const delivery = jobId && current.has(jobId) ? jobId : undefined;
        if (!reservations.has(record.pr) || delivery && !reservations.get(record.pr)?.delivery)
            reservations.set(record.pr, { record, reservation, delivery });
    }
    for (const record of adoptionStops)
        if (!reservations.get(record.pr)?.delivery) addAdoptionStop(record);

    const check = state.coordination?.listener?.nextCheckAt;
    const schedule = check && Number.isFinite(Date.parse(check)) ? `The listener scheduled a project check for ${officeTime(check)}.` : '';
    for (const { record, reservation, delivery } of reservations.values()) {
        const { job, key, conflict, url, evidence } = reservation;
        const { target, ...identity } = evidence;
        const prior = record.reservationObservation;
        const observation = prior && !conflict && (prior.target === undefined || prior.target === target) &&
            Object.entries(identity).every(([k, v]) => isDeepStrictEqual(prior[k as keyof typeof prior], v)) &&
            isDeepStrictEqual(prior.job, evidence.job) ? prior : undefined;
        const adoption = `dependabot:${record.pr}`;
        const stop = delivery || (current.has(adoption) ? adoption : undefined);
        const id = stop || `major-reservation:${record.pr}`;
        const index = outbox.findIndex(a => a.id === id);
        const item = outbox[index];
        const original = state.outbox?.find(a => a.id === id);
        const explanation = observation?.reason === 'decision' && observation.detail === trackerClosureDetail &&
            hasActiveReservationAssignment(state, key) ? competingAssignment : observation;
        const liveJob = !conflict && job && ['queued', 'working', 'watching'].includes(job.status);
        const next = explanation?.next || (liveJob ? 'The Office will check its progress on the next poll.'
            : 'Morgan needs to check the original pull request and tracker.');
        const reason = conflict || explanation?.detail || (liveJob ? 'The Office is still working on this upgrade.'
            : 'The Office has not verified how this upgrade ended.');
        const context = job?.status === 'cancelled'
            ? evidence.job?.retired ? 'The Office handoff was retired after verified external delivery.' : 'The Office stopped its delivery.'
            : !job && !conflict ? 'There is no delivery job.' : '';
        const title = `Later major upgrades are waiting for PR #${record.pr}`;
        const stopItem = stop ? item : undefined;
        const stopDetails = new Set([stopItem?.detail, ...(delivery ? adoptionStops.filter(a => a.pr === record.pr).map(a => a.detail) : [])]);
        const detail = [...stopDetails, stopItem && title + '.', context,
            reason, stopItem && next, schedule].filter(Boolean).join(' ');
        const updatedAt = original?.updatedAt || stopItem?.updatedAt || observation?.at || record.at;
        const action: HumanAction = stopItem ? { ...stopItem, detail, updatedAt } : {
            id, title, detail, ticket: key, url: conflict ? '' : url, role: 'pm', nextAction: next,
            status: explanation?.reason === 'decision' ? 'open' : 'watching',
            createdAt: item?.createdAt || observation?.at || record.at, updatedAt,
        };
        if (action.nextAction === undefined) delete action.nextAction;
        if (original && !isDeepStrictEqual(material(action), material(original))) action.updatedAt = now;
        if (item) outbox[index] = action;
        else outbox.unshift(action);
        current.add(id);
    }
}
