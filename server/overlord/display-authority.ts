import { isDeepStrictEqual } from 'node:util';
import type { Incident, SubjectFix } from '../../src/contracts/incidents';
import { displayBinding, displayBySubject, displayFailure, displayIncident, DISPLAY_PROBE, DISPLAY_PROJECT,
    displaySpec, displaySpecs, isDisplayRecovery } from '../incidents/display-check';
import { fingerprint, incidentId } from '../incidents/fingerprint';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { repairSubject } from '../incidents/subject-digest';
import type { ObservedIncident } from './check-incidents';
import type { FollowPolicy } from './follow-policy';
import type { Follow } from './follow-repair';
import { digest } from './repair-case';

/** Rebuild the only permitted grant from the original source and the first episode.
 * No fields from a proposed fix, model response, ticket, or PR can widen it. */
export function displayAuthority(source: string, probe: string = DISPLAY_PROBE) {
    const spec = displaySpec(probe);
    if (!spec || !displaySpecs.includes(spec) || !/^[0-9a-f]{40}$/.test(source) || /^0+$/.test(source)) return;
    const { cause, subject } = displayFailure(source, probe);
    const print = fingerprint(cause, subject), id = incidentId(print);
    const bound = repairSubject({ ...subject, episodeCount: 1 });
    const claim = digest([OFFICE_REPOSITORY, id, print, [bound]]);
    const grant = { claim, source, files: [spec.file], test: spec.test, bindings: [displayBinding(bound)] };
    return { id, print, cause, bound, grant };
}

/** The Office owns this subject. Never borrow freshness from a project ticket. */
export function currentDisplay(item: ObservedIncident, source: string | undefined) {
    const [subject] = item.subjects;
    const target = source && subject && displayAuthority(source, subject.id);
    return !!target && item.id === target.id && item.fingerprint === target.print &&
        item.cause.source === target.cause.source && item.cause.author === target.cause.author &&
        item.cause.kind === target.cause.kind && item.subjects.length === 1 && subject.projectId === DISPLAY_PROJECT &&
        subject.status === 'open' && isDeepStrictEqual(repairSubject(subject), target.bound);
}

const reserved = new Set(displaySpecs.flatMap(s => [s.file, s.test]).map(path => path.toLowerCase()));
const reservedBinding = (b: SubjectFix) => b.subject.startsWith(DISPLAY_PROJECT + '/') ||
    'route' in b && b.route.action === 'recheck-display';

/** An ordinary grant can never pick up a reserved file, test, subject or recheck route.
 * Only the original pilot may omit the grant until an exact case is selected. */
export function displayScope({ pilot, grant, mode }: FollowPolicy): { probe?: string } | undefined {
    if (pilot && pilot !== DISPLAY_PROBE) return;
    const probe = pilot ?? (grant && displayBySubject(grant.bindings[0]?.subject ?? '')?.probe);
    if (!probe) {
        if (grant && ([...grant.files, grant.test].some(path => reserved.has(path.toLowerCase())) ||
            grant.bindings.some(reservedBinding))) return;
        return {};
    }
    if (mode !== 'deliver' || grant && !isDeepStrictEqual(grant, displayAuthority(grant.source, probe)?.grant)) return;
    return { probe };
}

export function displayPolicy(policy: FollowPolicy, row: Pick<Follow, 'source' | 'id' | 'key' | 'candidate' | 'binding'>): FollowPolicy | undefined {
    const scope = displayScope(policy);
    if (!scope) return;
    if (!scope.probe) {
        if (row.candidate?.files.some(f => reserved.has(f.path.toLowerCase())) ||
            row.binding?.kind === 'fix-bound' && row.binding.bindings.some(reservedBinding)) return;
        if (displaySpecs.some(spec => {
            const target = displayAuthority(row.source, spec.probe);
            return target && (target.id === row.id || target.grant.claim === row.key);
        })) return;
        return policy;
    }
    const expected = displayAuthority(row.source, scope.probe);
    if (!expected || row.key !== expected.grant.claim || row.id !== expected.id ||
        policy.grant && !isDeepStrictEqual(policy.grant, expected.grant)) return;
    const { grant } = expected, { candidate, binding } = row;
    if (binding?.kind === 'fix-bound' && !isDeepStrictEqual(binding.bindings, grant.bindings)) return;
    if (candidate && (candidate.base !== grant.source || candidate.claim !== grant.claim || candidate.test !== grant.test ||
        !isDeepStrictEqual(candidate.files, [{ path: grant.files[0], mode: '100644', change: 'modify' },
            { path: grant.test, mode: '100644', change: 'add' }]))) return;
    return { ...policy, grant };
}

export function permittedDisplay(policy: FollowPolicy, incident: Incident, source: string) {
    const probe = displayScope(policy)?.probe;
    return !!probe && policy.grant?.source === source && displayIncident(incident, source, probe) &&
        incident.subjects[0].episodeCount === 1;
}

/** The Office may clear a verified subject. Its original digest and binding still identify the case. */
export function matchesDisplayFix(row: Pick<Follow, 'id' | 'source' | 'key'>, incident: Incident) {
    if (!isDisplayRecovery(incident)) return true;
    const [subject] = incident.subjects;
    const expected = subject && displayAuthority(row.source, subject.id);
    return !!expected && incident.subjects.length === 1 && expected.id === row.id && expected.id === incident.id &&
        expected.print === incident.fingerprint && expected.grant.claim === row.key &&
        isDeepStrictEqual(repairSubject(subject), expected.bound) &&
        isDeepStrictEqual(incident.fixes?.at(-1)?.bindings, expected.grant.bindings);
}
