import { assignUnownedIssue } from '../../../github/assign-unowned-issue';
import { separateCreate } from '../../../github/identity/issue-create-assignment';
import { HISTORICAL_ASSIGNEE, humanDefaultAssignee } from '../../../github/identity/human-default-assignee';
import { activeEffectId, harnessEffect } from '../../harness/effect';
import { readBackOrThrow } from '../../harness/read-retry';
import { cardStatus, projectCards, projectGraphql, setCardStatus, statusField, type Execute } from '../../board/project-graphql';
import { readRepo } from './qualify';
import type { DependabotAlert } from './alerts';
import type { Store } from '../../../store/store';
import { discoveredAuthor, issueCreationAuthor, savedAuthor, OPERATOR_LOGIN } from '../../../github/identity/office-authors';

export interface AlertIssue { number: number; nodeId: string; url: string; open: boolean }
type Guard = () => void | Promise<void>;

/** Hidden marker that ties exactly one issue to a Dependabot alert, whoever filed it. */
export const alertMarker = (alert: number) => `<!-- office-dependabot-alert:${alert} -->`;

export const alertIssueTitle = (alert: DependabotAlert) => `[Bug] Resolve Dependabot alert #${alert.number}: ${alert.package}`;

export function alertIssueBody(alert: DependabotAlert): string {
    return [
        '## Summary', '', `Dependabot alert #${alert.number} (${alert.advisory || 'no advisory id'}, ${alert.severity}) is open for \`${alert.package}\`${alert.summary ? `: ${alert.summary}` : ''}. Dependabot has not opened a pull request for it.`, '',
        '## Context', '', `\`${alert.package}\` is a ${alert.relationship} ${alert.ecosystem} dependency in \`${alert.manifest || 'the manifest'}\`. Vulnerable range: \`${alert.range || 'not stated'}\`. First fixed version: \`${alert.fixed || 'none published'}\`. A day without a Dependabot pull request usually means no fixed version installs under the current dependency ranges.`, '',
        '## Details', '', '- Find which packages require the vulnerable version.', '- Resolve it the smallest way that works: update the parent package, or add a package-manager override to the first fixed version.', '- Refresh the lockfile and run the repository\'s full checks.', '',
        '## Expected Outcome', '', 'No vulnerable version remains installed and the alert closes after merge.', '',
        '**Acceptance Criteria**', '', `- The lockfile holds no \`${alert.package}\` in the vulnerable range.`, '- The repository\'s required checks pass.', '- If no change passes the checks, ship nothing: report the failure here with its error and leave the alert open.', '',
        '## Additional Notes', '', `${alert.url ? `Alert: ${alert.url}. ` : ''}Opened by the Office because the alert had no pull request after a day.`, '',
        alertMarker(alert.number), '',
    ].join('\n');
}

/** Every issue, open or closed and by any author, all pages: where an alert's issue is looked for. Read once per poll. */
export const listOwnIssues = (store: Store, execute: Execute): Promise<any[]> => readRepo(store, execute, 'issues?state=all&per_page=100', true);
const issueTarget = (store: Store, alert: number) => `${store.project.repository}#dependabot-alert-${alert}`;
const receipt = (i: any): AlertIssue => ({ number: i.number, nodeId: i.node_id, url: i.html_url, open: i.state === 'open' });

/** The one issue carrying this alert's marker, open or closed. More than one is a person's to untangle. */
export async function findAlertIssue(store: Store, execute: Execute, alert: number, known = 0, listed?: () => Promise<any[]>, creating?: string): Promise<AlertIssue | null> {
    // The marker on a line of its own: an issue that only quotes it in a sentence is not the alert's issue.
    const marked = (i: any) => !i.pull_request && String(i.body || '').split(/\r?\n/).some(line => line.trim() === alertMarker(alert));
    // Author and target are checked on their own: another author's copy of the marker is not the Office's, and an
    // operator issue written after the App cutover is kept for reconciliation rather than adopted or duplicated.
    const author = known ? issueCreationAuthor(store, known, issueTarget(store, alert)) : undefined;
    const own = (i: any) => {
        if (!marked(i) || i.html_url !== `https://github.com/${store.project.repository}/issues/${i.number}`) return false;
        const login = i.user?.login;
        const attempted = creating && store.getEffect(creating);
        if (attempted && attempted.dispatchedAt && savedAuthor(attempted) !== login) return false;
        const pinned = attempted && attempted.dispatchedAt ? savedAuthor(attempted) : i.number === known ? author : issueCreationAuthor(store, i.number, issueTarget(store, alert));
        const standing = pinned === undefined ? discoveredAuthor(store, 'github-issue-create', login, i.created_at) : login === pinned ? 'office' : 'foreign';
        if (standing === 'ambiguous') throw new Error(`Issue #${i.number} for Dependabot alert #${alert} was written by the operator after the App cutover; reconcile it`);
        if (standing === 'office' && login !== OPERATOR_LOGIN && !separateCreate(store, i, issueTarget(store, alert), creating) && !i.assignees?.some((a: any) => a.login === HISTORICAL_ASSIGNEE))
            throw new Error(`Issue #${i.number} for Dependabot alert #${alert} is assigned elsewhere; reconcile it`);
        return standing === 'office';
    };
    const issues = listed ? await listed() : known ? [await readRepo(store, execute, `issues/${known}`)] : await listOwnIssues(store, execute);
    const found = issues.filter(own);
    if (found.length > 1) throw new Error(`Dependabot alert #${alert} has ${found.length} issues; reconcile them`);
    return found[0] && (!known || found[0].number === known) ? receipt(found[0]) : null;
}

/** Creates the one issue for the alert, assigned to Joe, or returns the one that exists. Never creates twice. */
export async function ensureAlertIssue(store: Store, execute: Execute, record: { id: string; issue: number }, alert: DependabotAlert, guard: Guard, listed?: () => Promise<any[]>): Promise<AlertIssue> {
    const target = issueTarget(store, alert.number), effectId = activeEffectId(store, `harness:${record.id}:issue`);
    const prior = store.getEffect<{ alert: number; assignAfterCreate?: boolean; assignee?: string }>(effectId);
    const payload = prior?.payload ?? { alert: alert.number, assignAfterCreate: true, assignee: humanDefaultAssignee(store) };
    const assign = async (issue: AlertIssue) => {
        if (issue.open && store.getEffect<{ assignAfterCreate?: boolean }>(effectId)?.payload.assignAfterCreate) {
            await guard();
            await assignUnownedIssue(store, execute, issue.number, () => {
                if (store.state.paused || store.state.draining) throw new Error('Office paused before alert issue assignment');
            }, async () => { await guard(); }, payload.assignee);
        }
        return issue;
    };
    const known = record.issue || (prior?.status === 'verified' ? (prior.receipt as AlertIssue | null)?.number : undefined);
    if (known || !prior?.dispatchedAt) {
        const existing = await findAlertIssue(store, execute, alert.number, known, known ? undefined : listed, effectId);
        if (existing) return assign(existing);
        if (known) throw new Error(`Known issue #${known} for Dependabot alert #${alert.number} no longer carries its marker; preserve it for reconciliation`);
    }
    const read = () => findAlertIssue(store, execute, alert.number, (store.getEffect(effectId)?.receipt as AlertIssue | null)?.number, undefined, effectId);
    const createdIssue = await harnessEffect(store, record, {
        key: 'issue', operation: 'github-issue-create', target, payload, guard,
        dispatch: async () => {
            const raw = await execute('gh', ['api', `repos/${store.project.repository}/issues`, '-X', 'POST', '-f', `title=${alertIssueTitle(alert)}`, '-f', `body=${alertIssueBody(alert)}`, ...(payload.assignAfterCreate ? [] : ['-f', `assignees[]=${HISTORICAL_ASSIGNEE}`])], { cwd: store.project.repo, timeout: 60000 });
            const created = raw.trim() ? JSON.parse(raw) : null;
            if (Number.isSafeInteger(created?.number) && created.number > 0 && created.html_url === `https://github.com/${store.project.repository}/issues/${created.number}`)
                return receipt(created);
            return readBackOrThrow(read, `Issue for Dependabot alert #${alert.number}`);
        },
        verify: async created => {
            const found = await readBackOrThrow(() => findAlertIssue(store, execute, alert.number, created.number, () => listOwnIssues(store, execute), effectId),
                `Issue for Dependabot alert #${alert.number}`);
            return found.nodeId === created.nodeId && found.open === created.open;
        },
        readBack: read,
    });
    return assign(createdIssue);
}

/**
 * Puts the issue's card in the pickup lane so the Office works it like any other ticket. Only a card
 * that is absent or still in Backlog is moved; any other lane is a person's or the harness's own choice.
 */
export async function ensurePickupCard(store: Store, execute: Execute, record: { id: string }, issue: AlertIssue, pickupLane: string, guard: Guard, preserveExistingBacklog = false): Promise<void> {
    if (!store.project.githubProject) return;
    const field = await statusField(store, execute);
    const isTrackedAlert = store.state.coordination?.alertIssues?.some(alert => alert.id === record.id);
    const laneName = store.state.coordination?.triage && isTrackedAlert ? 'Backlog' : pickupLane;
    const lanes = field.options.filter(o => o.name.trim().toLowerCase() === laneName.trim().toLowerCase());
    if (lanes.length !== 1) throw new Error(`Project board needs exactly one "${pickupLane}" Status option; found ${lanes.length}`);
    const option = lanes[0];
    const card = async () => (await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: issue.number }]))[0] || null;
    const existing = await card();
    const item = existing ?? await harnessEffect(store, record, {
        key: `card:${issue.number}`, operation: 'github-project-add', target: `${field.projectId}:issue-${issue.number}`, payload: { issue: issue.number }, guard,
        dispatch: async () => {
            await projectGraphql(store, execute, 'mutation($project:ID!,$content:ID!){addProjectV2ItemById(input:{projectId:$project,contentId:$content}){item{id}}}', { project: field.projectId, content: issue.nodeId }, false);
            return readBackOrThrow(card, `Board card for #${issue.number}`);
        },
        readBack: card,
    });
    const current = await cardStatus(store, execute, item.id, field.fieldId), lane = field.options.find(o => o.id === current)?.name.trim().toLowerCase() || '';
    if (current === option.id || lane && lane !== 'backlog') return;
    if (existing && preserveExistingBacklog && lane === 'backlog') return;
    const inLane = async () => await cardStatus(store, execute, item.id, field.fieldId) === option.id ? { lane: option.name } : null;
    await harnessEffect(store, record, {
        key: `card-status:${item.id}`, operation: 'github-project-status', target: item.id, payload: { lane: option.name }, guard,
        dispatch: async () => { await setCardStatus(store, execute, field.projectId, item.id, field.fieldId, option.id); return readBackOrThrow(inLane, `${option.name} lane for issue #${issue.number}`); },
        readBack: inLane,
    });
}

/**
 * Says why and closes the issue of an alert that is no longer open. Two writes, each read back.
 * `state` is the alert's own current state, read just before: `fixed` closes as completed, anything
 * else (dismissed, auto_dismissed) as not planned.
 */
export async function closeAlertIssue(store: Store, execute: Execute, record: { id: string }, issue: number, alert: number, state: string, guard: Guard, covered?: {
    assertCurrent?: () => void; credentialCheck?: () => Promise<void>; comment: (body: string) => Promise<{ commented: true; id: number } | null>; closure: () => Promise<{closed: boolean} | null>;
}): Promise<void> {
    const fixed = state === 'fixed', note = alertClosureNotice(alert,state);
    const commented = covered ? () => covered.comment(note) : async () => (await readRepo(store, execute, `issues/${issue}/comments?per_page=100`, true)).some((c: any) => String(c.body || '').includes(`office-dependabot-alert-closed:${alert}`)) ? { commented: true } : null;
    if (covered || !await commented()) await harnessEffect<{ commented: boolean; id?: number }>(store, record, {
        key: 'close-comment', operation: 'github-issue-comment', target: `${store.project.repository}#${issue}`, payload: { alert }, guard, assertCurrent: covered?.assertCurrent, credentialCheck: covered?.credentialCheck,
        dispatch: async () => {
            const raw = await execute('gh', ['api', `repos/${store.project.repository}/issues/${issue}/comments`, '-X', 'POST', '-f', `body=${note}`], { cwd: store.project.repo, timeout: 60000 });
            if (!covered) return readBackOrThrow(commented, `Closing note on #${issue}`);
            const posted = JSON.parse(raw);
            if (!Number.isSafeInteger(posted?.id) || posted.id <= 0)
                throw new Error(`Closing note on #${issue} returned no comment ID`);
            return { commented: true, id: posted.id };
        },
        verify: covered && (async (receipt) => (await readBackOrThrow(() => covered.comment(note), `Closing note on #${issue}`)).id === receipt.id),
        readBack: commented,
    });
    const closed = covered?.closure ?? (async () => (await readRepo(store, execute, `issues/${issue}`)).state === 'closed' ? { closed: true } : null);
    await harnessEffect(store, record, {
        key: 'close', operation: 'github-issue-close', target: `${store.project.repository}#${issue}`, payload: { alert }, guard, assertCurrent: covered?.assertCurrent, credentialCheck: covered?.credentialCheck,
        dispatch: async () => { await execute('gh', ['api', `repos/${store.project.repository}/issues/${issue}`, '-X', 'PATCH', '-f', 'state=closed', '-f', `state_reason=${fixed ? 'completed' : 'not_planned'}`], { cwd: store.project.repo, timeout: 60000 }); return readBackOrThrow(closed, `Closed state of #${issue}`); },
        readBack: closed,
    });
}

export const alertClosureNotice = (alert: number, state: string) => `Dependabot alert #${alert} is now ${state.replace(/_/g, ' ')}, so there is nothing left to resolve here.\n\n<!-- office-dependabot-alert-closed:${alert} -->`;
