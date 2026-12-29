import type { DependabotAdoption } from '../../../../src/shared';
import type { MajorDisposition } from '../../../../src/contracts/major-settlement';
import type { Store } from '../../../store/store';
import type { Execute } from '../../board/project-graphql';
import { readRepo } from '../dependabot/qualify';
import { pinCourierTracker } from '../dependabot/tracking-issue';
import { pinCourierAccount } from './pin-courier-account';
import { ownerLanding, sentOfficeMerge } from './owner-landing';
import { oid } from './landing-integration';
import { majorReservation, reservationFactConflict } from './major-reservation';
import { retainIntegrationConflict, sameReservation } from './observe-reservations';
import { landingExplanation } from './landing-explanation';

export type DispositionRead = { proof: MajorDisposition } | { hold: string } | { open: true };

/** Resolve the last close across the complete timeline. Same-second ordering must be unambiguous. */
export function ownerClosure(events: any[], owner: string, closedAt: string) {
    const changes = events.filter(event => ['closed', 'reopened'].includes(event?.event));
    const last = changes.at(-1), time = Date.parse(last?.created_at);
    const preceding = changes.at(-2);
    if (last?.event !== 'closed' || !last.id || last.actor?.login !== owner || last.actor?.type !== 'User' ||
        !(Math.abs(time - Date.parse(closedAt)) <= 5000) || preceding?.event === 'closed' ||
        changes.slice(0, -1).some(event => !(Date.parse(event.created_at) < time))) return;
    return String(last.id);
}

/** Never infer closure from a list. A decline is a disposition of the original work, with no landing or QA credit. */
export async function readDisposition(store: Store, execute: Execute, record: DependabotAdoption): Promise<DispositionRead> {
    const { repository, target, id: project } = store.project;
    const { pr, issue, id: adoption, majorBranch: branch } = record;
    const owner = store.project.githubProject?.owner || repository.split('/')[0];
    const api = (path: string) => readRepo(store, execute, path);
    try {
        const pull = await api('pulls/' + pr);
        if (!branch || !owner || !issue || pull?.number !== pr || !pull.node_id || pull.html_url !== record.url ||
            record.url !== `https://github.com/${repository}/pull/${pr}` || !pinCourierAccount(pull.user) ||
            pull.base?.repo?.full_name !== repository || pull.base.ref !== target || pull.head?.repo?.full_name !== repository ||
            pull.head.ref !== branch || !oid(pull.head.sha)) return { hold: 'The original pull request, branch or repository could not be confirmed.' };
        if (pull.state === 'open') return { open: true };
        if (pull.state !== 'closed' || !Number.isFinite(Date.parse(pull.closed_at)))
            return { hold: 'GitHub has not confirmed the pull request closure.' };
        const reservation = majorReservation(store.state, record, true);
        if (!reservation || reservation.conflict) return { hold: reservation?.conflict || 'The original adoption could not be verified.' };
        const handoff = record.majorSettlement
            ? reservation.history.find(job => job.id === record.majorSettlement!.jobId)
            : reservation.job;
        const owners = handoff?.admittedAssignees ?? null;
        const tracker = await api('issues/' + issue);
        if (!tracker?.node_id || !pinCourierTracker(store, tracker, pr, issue, owners))
            return { hold: 'The original tracker could not be verified.' };
        if (tracker.state !== 'closed' || !Number.isFinite(Date.parse(tracker.closed_at)))
            return { hold: `Tracker #${issue} still needs a confirmed closure.` };
        const subject = { project, repository, adoption, branch, pr, issue, owner, head: pull.head.sha, prNode: pull.node_id,
            trackerNode: tracker.node_id, closedAt: pull.closed_at, trackerClosedAt: tracker.closed_at };
        if (pull.merged === true && pull.merged_at) {
            const facts = { pull: 'merged' as const, head: pull.head.sha, merge: pull.merge_commit_sha,
                landing: await ownerLanding({ store, execute, api }, record, pull, tracker, owners) };
            const prior = record.reservationObservation;
            retainIntegrationConflict(facts, sameReservation(prior, reservation.evidence) ? prior : undefined);
            const { landing } = facts;
            if (landing.status !== 'passed' || !landing.proof) return { hold: landingExplanation(landing.status)[0] };
            return { proof: { ...subject, outcome: 'merged', event: landing.proof.event, landing } };
        }
        if (pull.merged !== false || pull.merged_at !== null || pull.merged_by != null || sentOfficeMerge({ store }, record.url))
            return { hold: 'The Office cannot rule out a merge.' };
        const conflict = reservationFactConflict({ pull: 'closed', tracker: 'closed', head: pull.head.sha }, reservation);
        if (conflict) return { hold: conflict };
        const events = await readRepo(store, execute, `issues/${pr}/events?per_page=100`, true);
        const event = ownerClosure(events, owner, pull.closed_at);
        if (!event) return { hold: 'The latest pull request closure could not be attributed to the project owner.' };
        return { proof: { ...subject, event, outcome: 'declined' } };
    } catch { return { hold: 'The Office could not finish checking GitHub. It will check again.' }; }
}

/** Later target advances and new passing retries do not change which work closed. */
export function sameDisposition(a: MajorDisposition, b: MajorDisposition) {
    const identity = (proof: MajorDisposition) => JSON.stringify([proof.project, proof.repository, proof.adoption,
        proof.branch, proof.pr, proof.issue, proof.prNode, proof.trackerNode, proof.head, proof.owner, proof.closedAt,
        proof.trackerClosedAt, proof.event, proof.outcome, proof.landing?.proof?.merge, proof.landing?.proof?.target]);
    return identity(a) === identity(b);
}
