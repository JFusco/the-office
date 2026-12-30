import { dashboardDisposition } from '../dependency-bots/dashboard-identity';
import { assignUnownedIssue, assignmentIntent } from '../../../github/assign-unowned-issue';
import { separateCreate } from '../../../github/identity/issue-create-assignment';
import { HISTORICAL_ASSIGNEE, humanDefaultAssignee } from '../../../github/identity/human-default-assignee';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import { activeEffectId, harnessEffect } from '../../harness/effect';
import { readBackOrThrow } from '../../harness/read-retry';
import { resolveLane } from '../../board/move-lane';
import { cardStatus, projectCards, projectGraphql, setCardStatus, statusField, type Execute } from '../../board/project-graphql';
import { readRepo, type DependabotPR } from './qualify';
import type { Store } from '../../../store/store';
import { centralCompanionHandoff, centralCompanionIssue } from '../dependency-bots/companion-issue';
import { discoveredAuthor, issueCreationAuthor, savedAuthor, OPERATOR_LOGIN } from '../../../github/identity/office-authors';

export interface TrackingIssue { number: number; nodeId: string; url: string }

/** Hidden marker that ties exactly one tracking issue to its Dependabot PR across restarts. */
export const trackingMarker = (pr: number, bot = 'dependabot') => `<!-- office-${bot}-pr:${pr} -->`;
const issueTarget = (store: Store, pr: number, bot: string) => `${store.project.repository}#${bot}-${pr}`;
const receipt = (i: any): TrackingIssue => ({ number: i.number, nodeId: i.node_id, url: i.html_url });
export const trackingIssueAuthor = (store: Store, issue: number, pr: number, bot: string) =>
    issueCreationAuthor(store, issue, issueTarget(store, pr, bot));

/**
 * The Office's own tracking issue, each fact checked on its own: written by an accepted Office author (the historical
 * operator unless another is given), assigned to Joe, carrying the marker and, when named, on this repository.
 */
export function ownTracking(i: any, pr: number, bot = 'dependabot', authors: readonly string[] = [OPERATOR_LOGIN], repository?: string, owners: readonly string[] = [HISTORICAL_ASSIGNEE]): boolean {
    return !i.pull_request && authors.includes(i.user?.login) && i.assignees?.some((a: any) => owners.some(login => login.toLowerCase() === a.login?.toLowerCase())) && String(i.body || '').includes(trackingMarker(pr, bot)) &&
        (!repository || i.html_url === `https://github.com/${repository}/issues/${i.number}`);
}

function trackingIssueMatcher(store: Store, pr: number, known: number, bot: string, creating?: string, settlementOwners?: readonly string[] | null) {
    const central = bot === 'pin-courier' && centralCompanionHandoff(store.project.repository);
    const author = known ? trackingIssueAuthor(store, known, pr, bot) : undefined;
    return (i: any) => {
        if (dashboardDisposition(store.project.repository, i)) return false;
        const login = i?.user?.login;
        const marker = !i.pull_request && String(i.body || '').split(/\r?\n/).some((line: string) => line.trim() === trackingMarker(pr, bot)) &&
            i.html_url === `https://github.com/${store.project.repository}/issues/${i.number}`;
        if (!marker) return central && centralCompanionIssue(i, store.project.repository, pr);
        const attempted = creating && store.getEffect(creating);
        if (attempted && attempted.dispatchedAt && savedAuthor(attempted) !== login) return false;
        const separated = separateCreate(store, i, issueTarget(store, pr, bot), creating);
        const original = store.getEffect<{ assignees: string[] }>(assignmentIntent(store, i.number));
        const recorded = settlementOwners !== undefined ? settlementOwners : store.state.coordination?.jobs?.find(job => job.key === `GH-${i.number}` && job.pr === pr && job.status !== 'cancelled')?.admittedAssignees;
        const owners = recorded ?? (original?.status === 'verified' ? original.payload.assignees : [HISTORICAL_ASSIGNEE]);
        const marked = typeof login === 'string' && (separated && !!creating || ownTracking(i, pr, bot, [login], store.project.repository, owners));
        if (creating && !marked && discoveredAuthor(store, 'github-issue-create', login, i.created_at) !== 'foreign')
            throw new Error(`Tracking issue #${i.number} is assigned elsewhere or awaits reconciliation`);
        const pinned = attempted && attempted.dispatchedAt ? savedAuthor(attempted) : i?.number === known ? author : marked ? trackingIssueAuthor(store, i.number, pr, bot) : undefined;
        if (pinned !== undefined) return marked && login === pinned;
        if (marked) {
            const standing = discoveredAuthor(store, 'github-issue-create', login, i.created_at);
            if (standing === 'ambiguous')
                throw new Error(`Tracking issue #${i.number} for dependency PR #${pr} was written by the operator after the App cutover; reconcile it before adoption`);
            if (standing === 'office') return true;
        }
        return central && centralCompanionIssue(i, store.project.repository, pr);
    };
}

/** A historical tracker may already be closed. Use the same identity proof as adoption. */
export function pinCourierTracker(store: Store, issue: any, pr: number, number: number, settlementOwners?: readonly string[] | null): boolean {
    return issue?.number === number && trackingIssueMatcher(store, pr, number, 'pin-courier', undefined, settlementOwners)(issue);
}

export function knownDependabotTracker(store: Store, issue: any, pr: number, number: number): boolean {
    return issue?.number === number && issue.state === 'open' && trackingIssueMatcher(store, pr, number, 'dependabot')(issue);
}

export async function findTrackingIssue(store: Store, execute: Execute, pr: number, known = 0, bot = 'dependabot', scan = !known, creating?: string): Promise<TrackingIssue | null> {
    // Every author's issues, all pages: no single-creator filter, so a bot-written tracking issue is found too.
    const issues = scan ? await readRepo(store, execute, 'issues?state=all&per_page=100', true) : [await readRepo(store, execute, `issues/${known}`)];
    const found = issues.filter(trackingIssueMatcher(store, pr, known, bot, creating));
    if (found.length > 1)
        throw new Error(`Dependency PR #${pr} has ${found.length} tracking issues; reconcile before adoption`);
    if (!found[0] || known && found[0].number !== known) return null;
    if (found[0].state !== 'open')
        throw new Error(`Tracking issue #${found[0].number} for dependency PR #${pr} is closed; reopen #${found[0].number} to resume its adoption`);
    return receipt(found[0]);
}

export const trackingIssueTitle = (pr: DependabotPR) => `[Task] Merge ${pr.bot === 'pin-courier' ? 'pin-courier' : 'Dependabot'} update #${pr.number}`;

export function trackingIssueBody(pr: DependabotPR, major = false): string {
    return [
        '## Summary', '', `${pr.bot === 'pin-courier' ? 'pin-courier' : 'Dependabot'} opened #${pr.number} (\`${pr.title}\`), a dependency update the Office adopted for delivery.`, '',
        '## Context', '', 'The dependency PR already contains the implementation; this issue tracks its checks and delivery.', '',
        '## Details', '', `The Office adopts the existing PR instead of developing a duplicate: the guarded merge runs once the exact head passes its required GitHub checks and repository rules${major ? ' and the major upgrade passes independent review' : ', without an added review or QA cycle'}. Merging #${pr.number} closes this issue.`, '',
        '## Expected Outcome', '', 'The existing dependency update is delivered through the Office.', '',
        '**Acceptance Criteria**', '', major ? '- Verify upstream changes, affected usage, before and after regression tests, independent review and required GitHub checks.' : '- Required GitHub checks pass for the exact dependency head; no additional Office review or QA cycle.', '- Merge only the verified current head under the project merge policy.', '- Verify issue closure, board closeout and the configured Slack notification.', '',
        '## Additional Notes', '', `Existing PR: ${pr.url}. No duplicate implementation is requested.`, '',
        trackingMarker(pr.number, pr.bot), '',
    ].join('\n');
}

/** Creates the one tracking issue, assigned to Joe, or returns the existing one. Never creates twice. */
export async function ensureTrackingIssue(store: Store, execute: Execute, record: { id: string; issue: number; majorBranch?: string }, pr: DependabotPR, guard: () => void | Promise<void>): Promise<TrackingIssue> {
    const central = pr.bot === 'pin-courier' && centralCompanionHandoff(store.project.repository);
    const effectId = central ? undefined : activeEffectId(store, `harness:${record.id}:issue:${pr.number}`);
    const prior = effectId ? store.getEffect<{ pr: number; assignAfterCreate?: boolean; assignee?: string }>(effectId) : undefined;
    const payload = prior?.payload ?? { pr: pr.number, assignAfterCreate: true, assignee: humanDefaultAssignee(store) };
    const assign = async (issue: TrackingIssue) => {
        if (effectId && store.getEffect<{ assignAfterCreate?: boolean }>(effectId)?.payload.assignAfterCreate) {
            await guard();
            await assignUnownedIssue(store, execute, issue.number, () => {
                if (store.state.paused || store.state.draining) throw new Error('Office paused before tracking issue assignment');
            }, async () => { await guard(); }, payload.assignee);
        }
        return issue;
    };
    const known = record.issue || (prior?.status === 'verified' ? (prior.receipt as TrackingIssue | null)?.number : undefined);
    if (known || !prior?.dispatchedAt) {
        const existing = await findTrackingIssue(store, execute, pr.number, known, pr.bot, !known, effectId);
        if (existing) {
            try { return await assign(existing); }
            catch (error) { throw new Error(`Known tracking issue #${existing.number} awaits verified ownership: ${String(error)}`); }
        }
        if (known) throw new Error(`Known tracking issue #${known} no longer matches; preserve it for reconciliation`);
    }
    if (!effectId)
        throw new Error(`Pin Courier PR #${pr.number} awaits its central companion issue; Office will not create a competing issue`);
    const read = () => findTrackingIssue(store, execute, pr.number, (store.getEffect(effectId)?.receipt as TrackingIssue | null)?.number, pr.bot, !(store.getEffect(effectId)?.receipt as TrackingIssue | null)?.number, effectId);
    const createdIssue = await harnessEffect(store, record, {
        key: `issue:${pr.number}`, operation: 'github-issue-create', target: issueTarget(store, pr.number, pr.bot || 'dependabot'), payload, guard,
        dispatch: async () => {
            const raw = await execute('gh', ['api', `repos/${store.project.repository}/issues`, '-X', 'POST', '-f', `title=${trackingIssueTitle(pr)}`, '-f', `body=${trackingIssueBody(pr, !!record.majorBranch)}`, ...(payload.assignAfterCreate ? [] : ['-f', `assignees[]=${HISTORICAL_ASSIGNEE}`])], { cwd: store.project.repo, timeout: 60000 });
            const created = raw.trim() ? JSON.parse(raw) : null;
            if (Number.isSafeInteger(created?.number) && created.number > 0 && created.html_url === `https://github.com/${store.project.repository}/issues/${created.number}`)
                return receipt(created);
            return readBackOrThrow(read, `Tracking issue for ${pr.bot || 'Dependabot'} PR #${pr.number}`);
        },
        verify: async created => {
            const found = await readBackOrThrow(() => findTrackingIssue(store, execute, pr.number, created.number, pr.bot, true, effectId),
                `Tracking issue for ${pr.bot || 'Dependabot'} PR #${pr.number}`);
            return found.nodeId === created.nodeId;
        },
        readBack: read,
    });
    return assign(createdIssue);
}

/**
 * Puts the tracking issue's card, added when missing, and the PR's card, only when the PR has one, in In review: the
 * published PR is awaiting required GitHub checks and guarded merge. Project automation may already have added the issue card in its default lane.
 */
export async function ensureReviewCards(store: Store, execute: Execute, record: { id: string }, issue: TrackingIssue, pr: number, pickupLane: string, guard: () => void | Promise<void>): Promise<void> {
    if (!store.project.githubProject)
        return;
    const field = await statusField(store, execute), triage = store.state.coordination?.triage;
    const option = triage ? field.options.find(value => value.name === 'Backlog') : resolveLane(field, 'In review');
    if (!option) throw new Error('The configured board has no Backlog status');
    const find = async (kind: 'Issue' | 'PullRequest', number: number) => {
        const cards = await projectCards(store, execute, field.projectId, [{ kind, number }]);
        if (cards.length > 1) throw new Error(`More than one project card matches ${kind} #${number}`);
        return cards[0] ?? null;
    };
    const issueCard = async () => find('Issue', issue.number);
    const issueItem = await issueCard() ?? await harnessEffect(store, record, {
        key: `card:${issue.number}`, operation: 'github-project-add', target: `${field.projectId}:issue-${issue.number}`, payload: { issue: issue.number }, guard,
        dispatch: async () => {
            await projectGraphql(store, execute, 'mutation($project:ID!,$content:ID!){addProjectV2ItemById(input:{projectId:$project,contentId:$content}){item{id}}}', { project: field.projectId, content: issue.nodeId }, false);
            return readBackOrThrow(issueCard, `Board card for #${issue.number}`);
        },
        readBack: issueCard,
    });
    const prItem = await find('PullRequest', pr);
    const cards = [{ item: issueItem, label: `tracking issue #${issue.number}`, tracking: true }, ...(prItem ? [{ item: prItem, label: `PR #${pr}`, tracking: false }] : [])];
    for (const { item, label, tracking } of cards) {
        const key = `card-status:${item.id}`, id = activeEffectId(store, `harness:${record.id}:${key}`);
        const prior = store.getEffect<{ lane: string }>(id);
        if (prior && ['dispatching', 'uncertain'].includes(prior.status)) {
            const original = field.options.filter(value => value.name === prior.payload.lane);
            if (prior.target !== item.id || original.length !== 1 || !await reconcileGitHubWrite(store, id, async () => ({
                verified: await cardStatus(store, execute, item.id, field.fieldId) === original[0].id,
                receipt: { lane: prior.payload.lane },
            }))) throw new Error(`The original Status effect for ${label} is still unverified`);
            continue;
        }
        if (triage && !tracking) continue;
        const current = await cardStatus(store, execute, item.id, field.fieldId);
        if (prior?.status === 'verified' || current === option.id)
            continue;
        // An owned tracking issue may already be In progress; its implementation is the existing PR.
        // Preserve Block/Done and unexpected PR lanes rather than overriding a human decision.
        const name = field.options.find(o => o.id === current)?.name.trim().toLowerCase() || '';
        if (triage && current) continue;
        if (name && !['backlog', pickupLane.trim().toLowerCase(), ...(tracking ? ['in progress'] : [])].includes(name))
            throw new Error(`The ${label} card is in "${name}"; the harness will not move it`);
        const inReview = async () => await cardStatus(store, execute, item.id, field.fieldId) === option.id ? { lane: option.name } : null;
        const preflight = async () => {
            await guard();
            if (!triage) return;
            const exact = await find('Issue', issue.number);
            if (exact?.id !== item.id || await cardStatus(store, execute, item.id, field.fieldId))
                throw new Error('The tracker card or its Status changed before dispatch');
        };
        await harnessEffect(store, record, {
            key, operation: 'github-project-status', target: item.id, payload: { lane: option.name }, guard: preflight, credentialCheck: preflight,
            dispatch: async () => { await setCardStatus(store, execute, field.projectId, item.id, field.fieldId, option.id); return readBackOrThrow(inReview, `In review lane for the ${label}`); },
            readBack: inReview,
        });
    }
}
