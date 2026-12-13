import { isDeepStrictEqual } from 'node:util';
import type { Incident } from '../../src/contracts/incidents';
import { displayBinding, displayFailure, DISPLAY_FILE, displayIncident, DISPLAY_PROBE, DISPLAY_PROJECT } from '../incidents/display-check';
import { fingerprint, incidentId } from '../incidents/fingerprint';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { repairSubject } from '../incidents/subject-digest';
import type { ObservedIncident } from './check-incidents';
import { DISPLAY_TEST } from './display-proposal';
import type { FollowPolicy } from './follow-policy';
import type { Follow } from './follow-repair';
import { digest } from './repair-case';

/** Rebuild the only permitted grant from the original source and the first episode.
 * No fields from a proposed fix, model response, ticket, or PR can widen it. */
export function displayAuthority(source: string) {
    if (!/^[0-9a-f]{40}$/.test(source) || /^0+$/.test(source)) return;
    const { cause, subject } = displayFailure(source);
    const print = fingerprint(cause, subject), id = incidentId(print);
    const bound = repairSubject({ ...subject, episodeCount: 1 });
    const claim = digest([OFFICE_REPOSITORY, id, print, [bound]]);
    const grant = { claim, source, files: [DISPLAY_FILE], test: DISPLAY_TEST, bindings: [displayBinding(bound)] };
    return { id, print, cause, bound, grant };
}

/** The Office owns this subject. Never borrow freshness from a project ticket. */
export function currentDisplay(item: ObservedIncident, source: string | undefined) {
    const target = source && displayAuthority(source), [subject] = item.subjects;
    return !!target && item.id === target.id && item.fingerprint === target.print &&
        item.cause.source === target.cause.source && item.cause.author === target.cause.author &&
        item.cause.kind === target.cause.kind && item.subjects.length === 1 && subject.projectId === DISPLAY_PROJECT &&
        subject.status === 'open' && isDeepStrictEqual(repairSubject(subject), target.bound);
}

export function displayPolicy(policy: FollowPolicy, row: Pick<Follow, 'source' | 'id' | 'key'>): FollowPolicy | undefined {
    if (!policy.pilot) return policy;
    const expected = displayAuthority(row.source);
    if (policy.pilot !== DISPLAY_PROBE || policy.mode !== 'deliver' || !expected || row.key !== expected.grant.claim ||
        row.id !== expected.id || policy.grant && !isDeepStrictEqual(policy.grant, expected.grant)) return;
    return { ...policy, grant: expected.grant };
}

export function permittedDisplay(policy: FollowPolicy, incident: Incident, source: string) {
    const expected = displayAuthority(source);
    return !!expected && policy.mode === 'deliver' && displayIncident(incident, source) &&
        incident.subjects[0].episodeCount === 1 && isDeepStrictEqual(policy.grant, expected.grant);
}
