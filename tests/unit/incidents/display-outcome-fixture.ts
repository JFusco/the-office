import { isDeepStrictEqual as same } from 'node:util';
import type { Incident, IncidentEvent } from '../../../src/contracts/incidents';
import { displaySpec } from '../../../server/incidents/display-check';
import { expectedComparison } from '../../../server/incidents/display-release';
import { displayRecheck } from '../../../server/incidents/repair/display-recheck';

/** Replay the original transaction against the ledger prefix and compare its complete event sequence. */
export function verifiedDisplayOutcome(incident: Incident, events: readonly IncidentEvent[]): boolean {
    const fix = incident.fixes?.at(-1), s = incident.subjects[0], verified = incident.verified;
    if (incident.state !== 'verified' || !verified || !fix?.deployed || verified.fix !== fix.event ||
        s.status !== 'cleared' || s.clearedAt !== verified.at || incident.subjects.length !== 1) return false;
    const { release } = fix.deployed, spec = displaySpec(s.id), start = events.length - 5;
    if (!spec || !release.manifestDigest || start <= 0) return false;
    const prior: Incident = { ...incident, state: 'deployed', revision: incident.revision - 1,
        research: { eligible: true, at: fix.deployed.at, reason: 'open display failure' },
        fixes: [...incident.fixes!.slice(0, -1), { ...fix, outcomes: [] }],
        subjects: [{ ...s, status: 'open', clearedAt: null }] };
    const replay = displayRecheck(prior, events.slice(0, start), {
        release: { ...release, manifestDigest: release.manifestDigest, status: 'verified' },
        probe: spec.probe, selector: spec.after, result: 'passed', comparison: expectedComparison(spec.probe),
    }, new Date(verified.at));
    return !!replay && same(replay.events, events.slice(start)) && same(replay.incidents[0].verified, verified)
        && same(replay.incidents[0].fixes, incident.fixes);
}
