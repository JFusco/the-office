import { readRepo } from '../../delivery/intake/dependabot/qualify';
import { savedAuthor } from '../../github/identity/office-authors';
import { verifiedIssueCreate } from '../publication/verified-issue-create';
import { issueAssignees } from '../../github/identity/issue-assignees';
import { HISTORICAL_ASSIGNEE, humanDefaultAssignee } from '../../github/identity/human-default-assignee';
import type { Execute } from '../../delivery/board/project-graphql';
import type { Store } from '../../store/store';
import type { BrainFollowupRouting, MaintenanceRun } from '../../../src/shared';
import type { GitHubIssue } from '../publication/issue-search';

type Issue = { number: number; url: string; nodeId?: string };

export function repairCreateAuthor(store: Store, routing: BrainFollowupRouting): string | undefined {
    if (!routing.issue || routing.issue.adopted) return;
    const record = verifiedIssueCreate(store, 'followup', routing.key, routing.issue);
    return record && savedAuthor(record);
}

export async function readRepairIssue(store: Store, execute: Execute, issue: Issue, createAuthor?: string) {
    const live = await readRepo(store, execute, `issues/${issue.number}`) as GitHubIssue;
    if (!Number.isSafeInteger(issue.number) || issue.number < 1 || issue.url !== `https://github.com/${store.project.repository}/issues/${issue.number}` ||
        !live || live.number !== issue.number || live.html_url !== issue.url || !live.node_id || issue.nodeId !== undefined && live.node_id !== issue.nodeId ||
        live.pull_request || live.state !== 'open')
        throw new Error(`Repair issue #${issue.number} is closed or no longer the recorded issue; the harness will not assign it or move its card`);
    if (createAuthor && live.user?.login !== createAuthor) throw new Error('The recorded maintenance create writer changed');
    const humans = issueAssignees(live.assignees);
    if (!humans) throw new Error(`Repair issue #${issue.number} has incomplete ownership evidence`);
    return { live, humans, logins: live.assignees.map(owner => owner.login).sort() };
}

/** Preexisting #612 work used one fixed human. Fresh work pins the selected human before diagnosis. */
export function pinRepairHuman(store: Store, run: MaintenanceRun): string {
    const followup = run.blockerFollowup!;
    return followup.human ??= followup.routing?.assigned ??
        (followup.routing || followup.diagnosis ? HISTORICAL_ASSIGNEE : humanDefaultAssignee(store));
}

export const hasHuman = (humans: readonly string[], human: string) =>
    humans.some(login => login.toLowerCase() === human.toLowerCase());

/** A persisted observation permits no ownership change, but a newly added co-owner does not withdraw it. */
export function repairOwners(routing: BrainFollowupRouting): string[] | undefined {
    return routing.owners ?? (routing.assigned ? [routing.assigned] : undefined);
}

export function assertRepairOwners(issue: Issue, current: Awaited<ReturnType<typeof readRepairIssue>>, required: string[], legacyKeep: readonly string[] = []) {
    if (!required.length || !required.every(human => hasHuman(current.humans, human)) ||
        !legacyKeep.every(login => current.logins.includes(login)))
        throw new Error(`GH-${issue.number} is missing its recorded pickup ownership`);
}
