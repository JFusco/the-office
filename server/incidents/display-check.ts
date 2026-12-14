import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { blockedSummary } from '../../src/health/blocked-summary';
import type { Incident, IncidentCandidate, RepairSubject, SubjectFix } from '../../src/contracts/incidents';
import type { ReleaseIdentity } from '../office/release-identity';
import { fingerprint, incidentId } from './fingerprint';
import { buildDisplay } from './display-build';
import { historicalSlackDisplay, slackDisplay } from './display-slack';
import { defineDisplay, DISPLAY_PROJECT, type DisplaySpec } from './display-spec';

export { DISPLAY_PROJECT };

export const DISPLAY_PROBE = 'blocked-summary-history-last-v1';
export const DISPLAY_FILE = 'src/health/blocked-summary.ts';
export const DISPLAY_STAGE = 'blocked-summary';
export const DISPLAY_SUBJECT = `${DISPLAY_PROJECT}/display-check/${DISPLAY_PROBE}`;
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

const summary = defineDisplay({
    probe: DISPLAY_PROBE, stage: DISPLAY_STAGE, file: DISPLAY_FILE, before: DISPLAY_BEFORE_SHA256, after: DISPLAY_AFTER_SHA256,
    test: 'tests/unit/ui/blocked-summary-history-last.test.ts', selector: 'blockedSummary',
    title: 'shows historical failures after stops with no recorded cause',
    args: [DISPLAY_INPUT], expected: DISPLAY_EXPECTED, observed: DISPLAY_REVERSED,
    evidence: `Office selector ${DISPLAY_FILE}, fixed input failed=1, unclassified=1, all others zero. Expected “${DISPLAY_EXPECTED}”. Observed “${DISPLAY_REVERSED}”.`,
    instruction: 'swap only the two adjacent LABELS entries so unclassified precedes failed.',
    render: () => blockedSummary(DISPLAY_INPUT),
});

export const displaySpecs: readonly DisplaySpec[] = Object.freeze([summary, slackDisplay, buildDisplay]);
// Retain the original Slack identity for receipts and an independently selected passing
// observation. It cannot generate new failures or confer delivery authority.
const history = [...displaySpecs, historicalSlackDisplay];
export const displaySpec = (probe: unknown) => history.find(s => s.probe === probe);
export const displayBySubject = (subject: string) => history.find(s => s.subject === subject);

function identity(spec: DisplaySpec) {
    const cause = { source: 'display-check', provider: 'office', stage: spec.stage, author: 'harness',
        kind: 'display-regression', text: spec.probe } as const;
    const subject = { projectId: DISPLAY_PROJECT, kind: 'display-check', id: spec.probe } as const;
    return { cause, subject };
}

const reserved = history.map(spec => {
    const { cause, subject } = identity(spec);
    return fingerprint(cause, subject);
});
const displaySubject = (key: string) => key.startsWith(`${DISPLAY_PROJECT}/display-check/`);

export type DisplayReading = {
    probe?: string; // Only the original summary reading omitted the key.
    release: Extract<ReleaseIdentity, { status: 'verified' }>;
    selector: string;
    result: 'failed' | 'passed';
    comparison?: { file: string; selector: string; test: string; regression: string; control: unknown; observed: unknown };
};

/** Never treat a missing, malformed or unexpected reading as either a failure or a clearance. */
export function knownDisplay(reading?: DisplayReading | null): reading is DisplayReading {
    const release = reading?.release;
    const spec = reading && 'probe' in reading ? displaySpec(reading.probe) : summary;
    return !!reading && !!spec && release?.status === 'verified' && /^[0-9a-f]{40}$/.test(release.commit) && !/^0+$/.test(release.commit) &&
        /^[0-9a-f]{64}$/.test(release.hash) && /^[0-9a-f]{64}$/.test(release.manifestDigest) &&
        !!release.operation && Number.isFinite(Date.parse(release.activatedAt)) &&
        (reading.result === 'passed' && reading.selector === spec.after ||
         reading.result === 'failed' && displaySpecs.includes(spec) && reading.selector === spec.before);
}

/** The oracle and exact failing selector are part of the episode. The cause survives a release. */
export function displayFailure(source: string, probe: string = DISPLAY_PROBE): IncidentCandidate {
    const spec = displaySpec(probe);
    if (!spec) throw Error('Unknown display check');
    const { cause, subject } = identity(spec);
    // Preserve the first trial's exact episode bytes. Bind newer cases to both pins and their test.
    const parts: unknown[] = spec === summary ? [spec.probe, DISPLAY_INPUT, spec.expected, spec.observed, spec.file, spec.before, source] :
        [spec.probe, spec.args, spec.expected, spec.observed, spec.file, spec.before, spec.after, spec.test, source];
    if (spec.control) parts.push(spec.control.expected);
    const episode = createHash('sha256').update(JSON.stringify(parts)).digest('hex');
    return {
        cause,
        subject: { ...subject, stage: spec.stage,
            episode, head: source, stop: null, lastWorker: '', unsettledEffect: false },
        expected: null, evidence: spec.evidence,
    };
}

/** A conflicting cause cannot waive the evidence required by the reserved identity or binding. */
export function isDisplayRecovery(incident: Incident): boolean {
    return reserved.some(print => incident.id === incidentId(print) || incident.fingerprint === print) ||
        incident.cause.source === 'display-check' || incident.subjects.some(s => s.kind === 'display-check') ||
        incident.repair?.subjects.some(s => displaySubject(s.subject)) === true ||
        incident.fixes?.at(-1)?.bindings.some(b => displaySubject(b.subject) ||
            b.disposition === 'route' && b.route.action === 'recheck-display') === true;
}

/** No ticket, historical carry, other open stop or merely similar wording qualifies. */
export function displayIncident(incident: Incident, source?: string, probe?: string): boolean {
    const [s] = incident.subjects;
    if (!s || !displaySpec(s.id) || probe !== undefined && probe !== s.id ||
        incident.subjects.length !== 1 || !/^[0-9a-f]{40}$/.test(s.head) || /^0+$/.test(s.head) || source !== undefined && s.head !== source) return false;
    const { cause, subject, evidence } = displayFailure(s.head, s.id), print = fingerprint(cause, subject);
    return incident.id === incidentId(print) && incident.fingerprint === print && isDeepStrictEqual(incident.cause, cause) &&
        incident.expected === null && s.expected === null && s.status === 'open' && s.clearedAt === null &&
        !s.carried && !s.contributions && isDeepStrictEqual(s.sources, [cause.source]) && s.evidence === evidence &&
        s.projectId === subject.projectId && s.kind === subject.kind && s.id === subject.id && s.stage === subject.stage &&
        s.episode === subject.episode && Array.isArray(s.episodes) && s.episodes.at(-1) === subject.episode &&
        Number.isSafeInteger(s.episodeCount) && s.episodeCount > 0 && s.episodes.length <= s.episodeCount &&
        s.lastWorker === '' && s.stop === null && s.unsettledEffect === false && s.mailCheckOutcomeId === undefined;
}

export function displayBinding({ subject, digest }: RepairSubject): Extract<SubjectFix, { disposition: 'route' }> {
    const spec = displayBySubject(subject);
    if (!spec) throw Error('Unknown display binding');
    return { subject, digest, disposition: 'route', route: { action: 'recheck-display', expectedStage: spec.stage, payload: { key: spec.probe } },
        boundary: { kind: 'record-settled' } };
}

export const activeDisplayRepair = (i: Incident) => ['fixing', 'shipped', 'deployed'].includes(i.state) && isDisplayRecovery(i);
