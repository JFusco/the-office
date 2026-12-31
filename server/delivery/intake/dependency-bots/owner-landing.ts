import { projectGraphql } from '../../board/project-graphql';
import { targetPush, type PushEvidence } from '../../closeout/target-push';
import { latestClosure } from '../../recovery/owner-completion/closing-merge';
import { mergedByOwner } from '../../pipeline/merged-by-owner';
import { harnessMergeAttempted, mergedByOfficeBot, officeMerge } from '../../pipeline/office-merge';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { DependabotAdoption } from '../../../../src/shared';
import { pinCourierTracker } from '../dependabot/tracking-issue';
import { majorReservation } from './major-reservation';
import { pinCourierAccount } from './pin-courier-account';
import { PIN_COURIER_PR_QUERY } from './pin-courier-read';
import { landingIntegration, oid, type IntegrationEvidence } from './landing-integration';

type Source = Pick<GitHubDelivery, 'api' | 'store' | 'execute'>;
export interface LandingVerdict {
    status: 'identity' | 'office' | 'closure' | 'target' | 'conflict' | 'unavailable' | PushEvidence['status'];
    proof?: { prNode: string; trackerNode: string; event: string; mergedAt: string; closedAt: string;
        eventAt?: string; originalHead?: string; head: string; merge: string; owner: string; target: string; integration: IntegrationEvidence };
    push?: PushEvidence;
}

/** Look beyond the current head, including a historical job no longer attached to the PR. */
export function sentOfficeMerge({ store }: Pick<Source, 'store'>, url: string) {
    return !!store.db.prepare(`SELECT id FROM effects WHERE json_extract(body,'$.operation')='github-merge'
        AND json_extract(body,'$.target')=? AND length(json_extract(body,'$.dispatchedAt'))>0 LIMIT 1`).get(url);
}

async function nativeAssociation({ store, execute }: Source, pull: any, tracker: any) {
    const [owner, name] = store.project.repository.split('/');
    const result = await projectGraphql(store, execute, PIN_COURIER_PR_QUERY, { owner, name, number: pull.number });
    const pr = result?.repository?.pullRequest, links = pr?.closingIssuesReferences;
    if (![pr?.id, pr?.url].every(field => typeof field === 'string' && field.trim()) ||
        !['OPEN', 'CLOSED', 'MERGED'].includes(pr?.state) || !oid(pr?.headRefOid)) return;
    if (pr.id !== pull.node_id || pr.url !== pull.html_url || pr.state !== 'MERGED' || pr.headRefOid !== pull.head.sha)
        return false;
    if (links?.pageInfo?.hasNextPage !== false || !Array.isArray(links.nodes)) return;
    if (links.nodes.some((i: any) => !Number.isSafeInteger(i?.number) || i.number < 1 || typeof i.url !== 'string' || !i.url.trim()))
        return;
    return links.nodes.some((i: any) => i.number === tracker.number && i.url === tracker.html_url);
}

async function completedClosure(source: Source, pull: any, tracker: any): Promise<{ event: string; eventAt?: string } | null | undefined> {
    const { repo, issue, event } = await latestClosure(source, tracker.number);
    const { repository, target } = source.store.project;
    if (![repo?.nameWithOwner, issue?.id].every(field => typeof field === 'string' && field.trim()) ||
        !Number.isSafeInteger(issue?.number) || issue.number < 1 || !['OPEN', 'CLOSED'].includes(issue.state)) return null;
    if (repo.nameWithOwner !== repository || issue.id !== tracker.node_id || issue.number !== tracker.number || issue.state !== 'CLOSED')
        return;
    if (typeof issue.stateReason !== 'string' || !issue.stateReason.trim()) return null;
    if (issue.stateReason !== 'COMPLETED') return;
    const nodes = issue.timelineItems?.nodes;
    if (typeof issue.closedAt !== 'string' || !Number.isFinite(Date.parse(issue.closedAt)) ||
        !Array.isArray(nodes) || nodes.length > 1) return null;
    if (issue.closedAt !== tracker.closed_at || !(Date.parse(pull.merged_at) <= Date.parse(issue.closedAt)) ||
        !nodes.length || event?.__typename === 'ReopenedEvent') return;
    if (event?.__typename !== 'ClosedEvent' || typeof event.id !== 'string' || !event.id.trim() ||
        typeof event.createdAt !== 'string' || !Number.isFinite(Date.parse(event.createdAt))) return null;
    // GitHub can record the directly linked event one second after the issue. A manual
    // closure still needs exact time and an independent native link.
    const lag = Date.parse(event.createdAt) - Date.parse(issue.closedAt);
    if (lag < 0 || lag > 1000 || event.createdAt !== issue.closedAt && event.closer?.__typename !== 'PullRequest') return;
    const closer = event.closer;
    if (closer === null) {
        const linked = await nativeAssociation(source, pull, tracker);
        if (linked === undefined) return null;
        if (linked) return { event: event.id };
        return;
    }
    if (typeof closer?.__typename !== 'string' || !closer.__typename.trim()) return null;
    if (closer.__typename !== 'PullRequest') return;
    if (typeof closer.id !== 'string' || !closer.id.trim() || !Number.isSafeInteger(closer.number) || closer.number < 1) return null;
    if (closer.id !== pull.node_id || closer.number !== pull.number || closer.merged === false) return;
    if (![closer.repository?.nameWithOwner, closer.baseRefName, closer.headRefName].every(field => typeof field === 'string' && field.trim()) ||
        !oid(closer.headRefOid) || !oid(closer.mergeCommit?.oid) || closer.merged !== true ||
        typeof closer.mergedAt !== 'string' || !Number.isFinite(Date.parse(closer.mergedAt))) return null;
    if (closer.repository.nameWithOwner === repository && closer.baseRefName === target &&
        closer.headRefName === pull.head.ref && closer.headRefOid === pull.head.sha &&
        closer.mergedAt === pull.merged_at && closer.mergeCommit.oid === pull.merge_commit_sha)
        return { event: event.id, ...(lag && { eventAt: event.createdAt }) };
}

/** Read-only. A changed head is evidence of what the owner landed, never of what the Office tested. */
export async function ownerLanding(source: Source, record: DependabotAdoption, pull: any, tracker: any, settlementOwners?: readonly string[] | null): Promise<LandingVerdict> {
    const { store } = source, { repository, target } = store.project;
    const subject = majorReservation(store.state, record, true), job = subject?.job;
    try {
        if (!subject || subject.conflict || !store.state.coordination?.adoptions?.includes(record) ||
            !job && !record.majorAdmission && record.status !== 'adopted' || !target ||
            pull?.number !== record.pr || pull.html_url !== subject.url || !pull.node_id || !pinCourierAccount(pull.user) ||
            pull.base?.repo?.full_name !== repository || pull.base.ref !== target ||
            pull.head?.repo?.full_name !== repository || pull.head.ref !== record.majorBranch || !oid(pull.head.sha) ||
            pull.state !== 'closed' || pull.merged !== true || !oid(pull.merge_commit_sha) || !Number.isFinite(Date.parse(pull.merged_at)) ||
            !tracker?.node_id || !pinCourierTracker(store, tracker, record.pr, record.issue, settlementOwners)) return { status: 'identity' };
        if (mergedByOfficeBot(store, pull) || sentOfficeMerge(source, subject.url) ||
            subject.history.some(handoff => handoff.mergeAttempt) ||
            job && (officeMerge(store, job, pull) || harnessMergeAttempted(store, job) || job.mergeCommit))
            return { status: 'office' };
        if (!mergedByOwner(source, pull) || pull.merged_by?.type !== 'User') return { status: 'identity' };
        if (tracker.state !== 'closed' || tracker.state_reason !== 'completed') return { status: 'closure' };
        const event = await completedClosure(source, pull, tracker);
        if (event === null) return { status: 'unavailable' };
        if (!event) return { status: 'closure' };
        const merge = pull.merge_commit_sha, head = pull.head.sha;
        const integration = await landingIntegration(source, merge, head);
        if (typeof integration === 'string') return { status: integration };
        const proof = { prNode: pull.node_id, trackerNode: tracker.node_id, ...event,
            mergedAt: pull.merged_at, closedAt: tracker.closed_at, ...(job?.head && { originalHead: job.head }),
            head, merge, owner: pull.merged_by.login, target, integration };
        try {
            const push = await targetPush(source, merge);
            return { status: integration.conflict ? 'conflict' : push.status, proof, push };
        } catch {
            return integration.conflict ? { status: 'conflict', proof } : { status: 'unavailable' };
        }
    } catch { return { status: 'unavailable' }; }
}
