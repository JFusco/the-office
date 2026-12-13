import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import type { Incident, IncidentCandidate, RepairSubject, SubjectFix } from '../../src/contracts/incidents';
import type { ReleaseIdentity } from '../office/release-identity';
import { fingerprint, incidentId } from './fingerprint';

export const DISPLAY_PROJECT = 'office-overlord';
export const DISPLAY_PROBE = 'blocked-summary-history-last-v1';
export const DISPLAY_FILE = 'src/health/blocked-summary.ts';
export const DISPLAY_STAGE = 'blocked-summary';
export const DISPLAY_SUBJECT = `${DISPLAY_PROJECT}/display-check/${DISPLAY_PROBE}`;
const displayCause = { source: 'display-check', provider: 'office', stage: DISPLAY_STAGE, author: 'harness',
    kind: 'display-regression', text: DISPLAY_PROBE } as const;
const displaySubject = { projectId: DISPLAY_PROJECT, kind: 'display-check', id: DISPLAY_PROBE } as const;
const displayFingerprint = fingerprint(displayCause, displaySubject);

// The two known versions differ only by swapping the last two LABELS entries.
// A different selector needs fresh qualification, even if it happens to return the same string.
export const DISPLAY_BEFORE_SHA256 = '427d9e72d821b5e808197466b93e615f9315ffaa30cc8659c414ae543b6abd2a';
export const DISPLAY_AFTER_SHA256 = '10b622522e23ee08869947516c50666777143d7d49d49680dfc6cc16b7730342';
export const DISPLAY_INPUT = Object.freeze({ blocked: 2, blockedCauses: Object.freeze({
    'needs-decision': 0, 'awaiting-repair': 0, interrupted: 0, unconfirmed: 0,
    dependency: 0, paused: 0, failed: 1, unclassified: 1,
}) });
export const DISPLAY_EXPECTED = '2 stopped: 1 with no recorded cause · 1 failed (history)';
export const DISPLAY_REVERSED = '2 stopped: 1 failed (history) · 1 with no recorded cause';

export type DisplayReading = {
    release: Extract<ReleaseIdentity, { status: 'verified' }>;
    selector: string;
    result: 'failed' | 'passed';
};

/** Never treat a missing, malformed or unexpected reading as either a failure or a clearance. */
export function knownDisplay(reading?: DisplayReading | null): reading is DisplayReading {
    const release = reading?.release;
    return !!reading && release?.status === 'verified' && /^[0-9a-f]{40}$/.test(release.commit) && !/^0+$/.test(release.commit) &&
        /^[0-9a-f]{64}$/.test(release.hash) && /^[0-9a-f]{64}$/.test(release.manifestDigest) &&
        !!release.operation && Number.isFinite(Date.parse(release.activatedAt)) &&
        (reading.result === 'passed' && reading.selector === DISPLAY_AFTER_SHA256 ||
         reading.result === 'failed' && reading.selector === DISPLAY_BEFORE_SHA256);
}

/** The oracle and exact failing selector are part of the episode. The cause survives a release. */
export function displayFailure(source: string): IncidentCandidate {
    const episode = createHash('sha256').update(JSON.stringify([DISPLAY_PROBE, DISPLAY_INPUT, DISPLAY_EXPECTED,
        DISPLAY_REVERSED, DISPLAY_FILE, DISPLAY_BEFORE_SHA256, source])).digest('hex');
    return {
        cause: { ...displayCause },
        subject: { ...displaySubject, stage: DISPLAY_STAGE,
            episode, head: source, stop: null, lastWorker: '', unsettledEffect: false },
        expected: null,
        evidence: `Office selector ${DISPLAY_FILE}, fixed input failed=1, unclassified=1, all others zero. Expected “${DISPLAY_EXPECTED}”. Observed “${DISPLAY_REVERSED}”.`,
    };
}

/** A conflicting cause cannot waive the evidence required by the reserved identity or binding. */
export function isDisplayRecovery(incident: Incident): boolean {
    return incident.id === incidentId(displayFingerprint) || incident.fingerprint === displayFingerprint ||
        incident.cause.source === 'display-check' || incident.subjects.some(s => s.kind === 'display-check') ||
        incident.repair?.subjects.some(s => s.subject === DISPLAY_SUBJECT) === true ||
        incident.fixes?.at(-1)?.bindings.some(b => b.subject === DISPLAY_SUBJECT ||
            b.disposition === 'route' && b.route.action === 'recheck-display') === true;
}

/** No ticket, historical carry, other open stop or merely similar wording qualifies. */
export function displayIncident(incident: Incident, source?: string): boolean {
    const [s] = incident.subjects;
    if (!s || incident.subjects.length !== 1 || !/^[0-9a-f]{40}$/.test(s.head) || /^0+$/.test(s.head) || source !== undefined && s.head !== source) return false;
    const { cause, subject, evidence } = displayFailure(s.head), print = fingerprint(cause, subject);
    return incident.id === incidentId(print) && incident.fingerprint === print && isDeepStrictEqual(incident.cause, cause) &&
        incident.expected === null && s.expected === null && s.status === 'open' && s.clearedAt === null &&
        !s.carried && !s.contributions && isDeepStrictEqual(s.sources, [cause.source]) && s.evidence === evidence &&
        s.projectId === subject.projectId && s.kind === subject.kind && s.id === subject.id && s.stage === subject.stage &&
        s.episode === subject.episode && Array.isArray(s.episodes) && s.episodes.at(-1) === subject.episode &&
        Number.isSafeInteger(s.episodeCount) && s.episodeCount > 0 && s.episodes.length <= s.episodeCount &&
        s.lastWorker === '' && s.stop === null && s.unsettledEffect === false && s.mailCheckOutcomeId === undefined;
}

export function displayBinding({ subject, digest }: RepairSubject): Extract<SubjectFix, { disposition: 'route' }> {
    return { subject, digest, disposition: 'route', route: { action: 'recheck-display', expectedStage: DISPLAY_STAGE, payload: { key: DISPLAY_PROBE } },
        boundary: { kind: 'record-settled' } };
}
