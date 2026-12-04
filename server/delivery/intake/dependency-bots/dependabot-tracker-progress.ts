import type { AssignedIssue, DependabotAdoption, PickupBoardValue } from '../../../../src/shared';
import { assignmentIntent } from '../../../github/assign-unowned-issue';
import { pendingIssueAssignment } from '../../../github/pending-issue-assignment';
import { heldBy } from '../../../github/quota-hold';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { handsOff } from '../../harness/scope';
import type { IntakeContext } from '../admission';
import { closingIssues } from '../closing-issues';
import { DEPENDABOT, readRepo, refusal } from '../dependabot/qualify';
import { knownDependabotTracker } from '../dependabot/tracking-issue';
import { pickupBlocker } from '../pickup-owners';
import type { LinkedPullObservation } from '../pr-discovery';
import { dependabotTrackerEffects } from './dependabot-tracker-effects';
import { dependabotTrackerTimeline } from './dependabot-tracker-timeline';

const oid = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);

export function anotherTrackerOwnsPR(state: IntakeContext['state'] | undefined, key: string, pr: number): boolean {
    return state?.jobs?.some(row => row.key !== key && row.pr === pr && row.existingPR &&
        row.automaticStatus === 'In progress' && row.admission?.kind === 'linked-pr' &&
        state.adoptions?.some(record => record.bot === undefined && record.pr === pr && `GH-${record.issue}` === row.key)) ?? false;
}

export function trackerRecoveryHeld(delivery: GitHubDelivery, key: string, pr: number, stage: string, reason: string): false {
    const kind = 'dependabot-tracker-progress-held';
    const detail = `${key} waits for Dependabot PR #${pr} pickup. ${stage}: ${reason}`;
    if (!delivery.store.state.events.some(event => event.kind === kind && event.message === detail))
        delivery.store.emit(kind, detail, 'pm', key);
    return false;
}

async function compareCommits(delivery: GitHubDelivery, base: string, head: string, count: number): Promise<any[] | undefined> {
    const commits: any[] = [];
    for (let page = 1; page <= Math.ceil(count / 100); page++) {
        const data = await readRepo(delivery.store, delivery.execute, `compare/${base}...${head}?per_page=100&page=${page}`);
        if (data?.base_commit?.sha !== base || data.total_commits !== count || data.ahead_by !== count ||
            !Array.isArray(data.commits) || data.commits.length !== Math.min(100, count - commits.length) ||
            data.commits.some((commit: any) => !oid(commit?.sha))) return;
        commits.push(...data.commits);
    }
    if (commits.at(-1)?.sha === head && new Set(commits.map(commit => commit.sha)).size === count) return commits;
}

/** Positive proof for the exceptional first pickup. The returned local guard is repeated in the admission transaction. */
export async function dependabotTrackerProgress(context: IntakeContext, delivery: GitHubDelivery, adoption: DependabotAdoption, issue: AssignedIssue,
    providerIssue: any, card: PickupBoardValue | undefined, observed: LinkedPullObservation | undefined): Promise<false | (() => boolean)> {
    const { store, state } = context, { id, issue: number, pr, url } = adoption;
    const owners = issue.assignees ?? [];
    let stage = 'Original tracker';
    const held = (reason: string) => trackerRecoveryHeld(delivery, issue.key, pr, stage, reason);
    const current = () => {
        const records = (state.adoptions ?? []).filter(record => record.issue === number || record.pr === pr);
        const assignment = store.getEffect(assignmentIntent(store, number));
        return store.state.coordination === state && handsOff(store) && records.length === 1 && records[0] === adoption && adoption.id === id && adoption.issue === number && adoption.pr === pr &&
            adoption.status === 'adopted' && adoption.bot === undefined && adoption.url === url &&
            !pendingIssueAssignment(store, number) && (!assignment || assignment.status === 'verified') &&
            !pickupBlocker(context, issue, pr, true);
    };
    try {
        if (!current()) return held('Pickup ownership, assignment, or project controls changed.');
        if (!knownDependabotTracker(store, providerIssue, pr, number)) return held('The issue no longer matches the original Office tracker and assignment.');
        if (!card || !card.project || !card.item || !card.field || !card.option || !card.revision) return held('The project card identity is incomplete.');
        if (!observed || !oid(observed.head) || observed.nativeLinks.size !== 1 || !observed.nativeLinks.has(issue.url))
            return held('Discovery did not bind the exact head and sole native tracker.');
        const head = observed.head;
        stage = 'Office receipts';
        const effects = dependabotTrackerEffects(store, adoption, card.item, head);
        if (!effects || effects.writer.binding.board && effects.writer.binding.board !== card.project ||
            effects.writer.binding.field && effects.writer.binding.field !== card.field)
            return held('The original tracker and PR link writes could not be uniquely verified.');
        stage = 'Pull request';
        const repository = store.project.repository;
        const pull = await delivery.api(`pulls/${pr}`);
        if (url !== `https://github.com/${repository}/pull/${pr}` || pull?.number !== pr || pull.html_url !== url || pull.state !== 'open' || pull.merged_at || pull.draft !== false ||
            pull.user?.login !== DEPENDABOT || pull.user.type !== 'Bot' || pull.head?.repo?.full_name !== repository || pull.base?.repo?.full_name !== repository ||
            pull.head?.sha !== head || typeof pull.head.ref !== 'string' || !pull.head.ref.startsWith('dependabot/') || pull.head.ref !== observed.branch ||
            pull.base?.ref !== store.project.target || pull.base.ref !== observed.base || !oid(pull.base.sha) ||
            !Number.isSafeInteger(pull.commits) || pull.commits < 1 || pull.commits > 250) return held('The live Dependabot PR or its discovery context changed.');
        stage = 'Dependabot commits';
        const commits = await compareCommits(delivery, pull.base.sha, head, pull.commits);
        if (!commits || await refusal(store, delivery.execute, pull, commits)) return held('The exact head does not have complete verified Dependabot commits.');
        stage = 'Native closing reference';
        const links = await closingIssues(store, delivery.execute, pr, { head, base: pull.base.sha, headRef: pull.head.ref, baseRef: pull.base.ref });
        if (links.size !== 1 || !links.has(issue.url)) return held('The exact head no longer exclusively closes this tracker.');
        stage = 'Project status history';
        if (!await dependabotTrackerTimeline(store, delivery.execute, number, owners, card, effects))
            return held('The current card, assignment, or adjacent automation move did not match the Office write.');
        return () => current() && dependabotTrackerEffects(store, adoption, card.item, head)?.snapshot === effects.snapshot;
    } catch (error) {
        if (heldBy(error)) throw error;
        return held('The required read was unavailable or incomplete.');
    }
}
