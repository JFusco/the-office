import { isDeepStrictEqual as same } from 'node:util';
import { z } from 'zod';
import { displaySpecs } from '../incidents/display-check';
import { displayEnabled } from '../incidents/display-installation';
import { verifiedDisplayOutcome } from '../incidents/repair/display-recheck';
import { readActiveRelease } from '../release/active-release';
import { observerProof } from '../release/observer-proof';
import { displayAuthority } from './display-authority';
import { verifiedDisplayDelivery } from './display-delivery-proof';
import type { FollowSession } from './follow-checkpoint';
import { recordedEvent, type followOffice } from './follow-office';
import { ownsFollow } from './follow-ownership';
import { boundFix, type Follow } from './follow-repair';
import { digest } from './repair-case';

export type Confirmation = { commit?: string; office: Pick<ReturnType<typeof followOffice>, 'inspectRelease'> };
export type DisplayResult = { incident: string; reason: string; stage?: 'done' };

/** Called under the checkpoint lock, before any worker, claim or deployment is
 * constructed. A superseded display repair can only wait or record completion. */
export async function confirmDeliveredDisplay(data: string, row: Follow, session: FollowSession,
    { commit, office }: Confirmation): Promise<DisplayResult | undefined> {
    const { store, journal, current } = session;
    const { binding: reservation, ...original } = row;
    const binding = reservation?.kind === 'fix-bound' ? reservation : undefined;
    const merge = row.merge ?? binding?.reference, fixEvent = row.fixEvent ?? binding?.eventId;
    if (!merge || row.launch !== undefined || !['release', 'observe'].includes(row.stage)) return;
    const spec = displaySpecs.find(s => displayAuthority(row.source, s.probe)?.id === row.id);
    if (!spec?.control) return;
    const wait = { incident: row.id, reason: 'Await proof of the original display repair in the active release.' };
    const eligible = (claims = store.activeClaims()) => current() && claims.length <= 1 &&
        claims.every(claim => ownsFollow(claim, row.key)) &&
        !store.db.prepare("SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain') LIMIT 1").get() &&
        displayEnabled(data, spec.probe) && same(journal.active(), row) && same(journal.find(row.key), row);
    try {
        if (commit === undefined) {
            // A reconcile wake has no observation. The receipt only supplies a commit to inspect.
            if (row.pending || !store.activeClaims().some(claim => ownsFollow(claim, row.key))) return;
            commit = readActiveRelease(data)?.commit;
        }
        if (!commit || commit === row.source || commit === merge) return;
        if (row.pending || reservation && (!binding || row.merge !== undefined || row.fixEvent !== undefined) ||
            row.manifestDigest !== undefined || row.independent || row.diagnosis?.route !== 'display' ||
            !fixEvent || !/^[a-f0-9]{64}$/.test(row.policy) || !eligible()) return wait;
        const delivered = { ...original, merge, fixEvent };
        if (!verifiedDisplayDelivery(delivered, spec, store, session.policy.repositoryId)) return wait;
        const before = observerProof(store.db);
        const { incident, control, events } = await office.inspectRelease(row.id, { source: row.source, independent: commit });
        const fix = boundFix(delivered, incident), mark = fix?.deployed, repair = incident.repair;
        const recordedPause = control.revision > 0 && !!control.reason.trim() && z.iso.datetime().safeParse(control.at).success;
        if (control.invalid || (!control.enabled && !recordedPause) ||
            !repair || !fix || !mark || mark.release.commit !== commit ||
            !verifiedDisplayOutcome(incident, events) || repair.issue.number !== row.issue ||
            repair.event !== 'start-' + digest([row.key, row.issue])) return wait;
        const revision = (id: string) => Number(events.find(event => event.id === id)?.body.revision) - 1;
        const start = { kind: 'repair-started', issue: row.issue, expectedRevision: revision(repair.event), eventId: repair.event };
        const bind = { kind: 'fix-bound', reference: merge, bindings: fix.bindings, expectedRevision: revision(fix.event), eventId: fix.event };
        if (binding && !same(binding, bind) ||
            fix.event !== 'bind-' + digest([repair.event, bind.expectedRevision, merge, fix.bindings]) ||
            !recordedEvent(row.id, start, events) || !recordedEvent(row.id, binding ?? bind, events)) return wait;
        const reason = 'Office verified the repair in an independently deployed release.';
        return store.transaction(() => {
            const claims = store.activeClaims();
            if (observerProof(store.db) !== before || !eligible(claims)) return wait;
            for (const claim of claims) store.finishClaim(claim.id, 'interrupted');
            journal.save({ ...delivered, stage: 'done', reason, independent: mark.release,
                outcomes: [{ subject: spec.subject, status: 'advanced' }] });
            return { incident: row.id, stage: 'done' as const, reason };
        });
    } catch { return wait; }
}
