import { linkedPickup } from '../../../../server/delivery/intake/linked-pickup';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { issueBoardValue } from '../../../../server/github/issue-board-value';
import { fakeGitHub, REPOSITORY } from './fake-github';
import type { AssignedIssue, DependabotAdoption, EffectIntent } from '../../../../src/shared';

export const TRACKER_HEAD = '1179798a73a68a9a38e328a5452809e266535710';
const BASE = 'c4130d4bfd0cb81855df60c3a8d5556c1cf2d62b';
const TRACKER = 240, PR = 239;
const CARD = 'PVTI_lAHOAAdqoc4BpHxozhOJ0AU';
const PROJECT = 'PVT_kwHOAAdqoc4BpHxo';
const FIELD = 'PVTSSF_lAHOAAdqoc4BpHxozhnkyp0';
const VALUE = 'PVTFSV_lQHOAAdqoc4BpHxozhOJ0AXOPLNnug';
const ADOPTION = '64f59626-0b0f-4ca4-a5e9-8de2bdd7a090';
const at = (second: string) => `2026-12-03T15:22:${second}Z`;

/** Public CMS IDs and timestamp sequence with an isolated store and injected read-only provider. */
export function dependabotTrackerFixture() {
    const f = fakeGitHub(TRACKER, { onDisk: true }), { store, state: remote } = f, state = store.state.coordination!;
    const url = `https://github.com/${REPOSITORY}/pull/${PR}`;
    const adoption: DependabotAdoption = { id: ADOPTION, pr: PR, issue: TRACKER, url, title: 'Bump cross-spawn', status: 'adopted', detail: '', at: at('36.280') };
    state.adoptions = [adoption];
    state.enabled = true;
    const [assignee] = remote.issue.assignees;
    Object.assign(remote.issue, { user: { login: 'JFusco' }, created_at: at('16'), body: '<!-- office-dependabot-pr:239 -->' });
    const pull = { number: PR, html_url: url, body: 'Closes #240', state: 'open', draft: false, commits: 1,
        user: { login: 'dependabot[bot]', type: 'Bot' }, head: { sha: TRACKER_HEAD, ref: 'dependabot/npm_and_yarn/cross-spawn-7.1.2', repo: { full_name: REPOSITORY } },
        base: { sha: BASE, ref: 'main', repo: { full_name: REPOSITORY } } };
    remote.prs.push(pull);
    const assigned = [{ key: 'GH-240', url: f.issueUrl, assignee: assignee.login, assignees: [assignee.login], pickupStatus: 'In progress' } as AssignedIssue];
    const boardProject = { id: PROJECT, number: 6, url: store.project.githubProject!.url, owner: { login: 'JFusco' } };
    const value = { id: VALUE, name: 'In progress', optionId: '47fc9ee4', updatedAt: at('35'), field: { id: FIELD } };
    const page = <T>(nodes: T[]) => ({ nodes, pageInfo: { hasNextPage: false } });
    const boardValue = issueBoardValue(
        { project: PROJECT, field: FIELD, options: [{ id: value.optionId, name: value.name }] },
        { id: CARD, fieldValues: page([{ ...value, field: { id: FIELD, name: 'Status' } }]) },
    );
    if (!boardValue) throw new Error('Expected a pickup board value for the audited Dependabot tracker');
    const events = [
        { id: 'PVTISC_lADOULdu1c8AAAABk6NzBM8AAAAI3zMIug', createdAt: at('33'), project: boardProject,
            previousStatus: 'Backlog', status: 'In review', wasAutomated: false, actor: { __typename: 'User', login: 'JFusco', databaseId: 486049 } },
        { id: 'PVTISC_lADOULdu1c8AAAABk6NzBM8AAAAI3zMvKg', createdAt: at('36'), project: boardProject,
            previousStatus: 'In review', status: 'In progress', wasAutomated: false, actor: { __typename: 'Bot', login: 'github-project-automation', databaseId: 113052574 } },
    ];
    const finalIssue = { number: TRACKER, url: f.issueUrl, state: 'OPEN', assignees: page([{ login: 'JFusco' }]),
        projectItems: page([{ id: CARD, createdAt: at('16'), isArchived: false, project: boardProject, fieldValueByName: value }]), timelineItems: page(events) };
    const commit = { sha: TRACKER_HEAD, author: { login: 'dependabot[bot]' }, committer: { login: 'web-flow' }, commit: { verification: { verified: true } } };
    const comparison = { base_commit: { sha: BASE }, total_commits: 1, ahead_by: 1, commits: [commit] };
    const comparisonPages = new Map([[1, comparison]]);
    const links = { refs: [{ number: TRACKER, url: f.issueUrl }], boundRefs: [{ number: TRACKER, url: f.issueUrl }], boundHead: TRACKER_HEAD, boundSecondPageHead: undefined as string | undefined };
    const board = { title: 'CMS', url: boardProject.url, description: '', readme: '', observedAt: '', error: '', lanes: ['In progress'],
        items: [{ id: CARD, number: TRACKER, title: '', url: f.issueUrl, repository: REPOSITORY, state: 'OPEN', status: 'In progress', pickupBoard: boardValue }] };
    f.engine.github.board = async () => board;
    const makeEffect = (key: string, operation: string, target: string, payload: unknown, receipt: unknown, dispatchedAt: string, verifiedAt: string): EffectIntent => ({
        id: `harness:${ADOPTION}:${key}`, attemptId: ADOPTION, work: { projectId: store.project.id, kind: 'delivery', id: ADOPTION },
        operation, target, authorization: 'office-harness', payload, receipt, expectedState: { key }, status: 'verified',
        createdAt: dispatchedAt, dispatchedAt, verifiedAt, error: '', elapsedMs: 1,
    });
    const cardReceipt = makeEffect(`card-status:${CARD}`, 'github-project-status', CARD, { lane: 'In review' }, { lane: 'In review' }, at('29.097'), at('31.776'));
    cardReceipt.writer = { principal: 'operator', login: 'JFusco', projectId: store.project.id, repository: REPOSITORY, operation: 'board-status', grant: { kind: 'operator' },
        binding: { adapter: 'github-project-status', target: CARD } };
    const prCard = 'PVTI_lAHOAAdqoc4BpHxozhOJrTs';
    const linkReceipt = makeEffect(`pr-body:${PR}:${TRACKER_HEAD}`, 'github-pr-body', url, { issue: TRACKER }, { head: TRACKER_HEAD }, at('14.409'), at('19.190'));
    for (const receipt of [cardReceipt, linkReceipt, makeEffect(`card-status:${prCard}`, 'github-project-status', prCard,
        { lane: 'In review' }, { lane: 'In review' }, at('33.000'), at('36.109')), makeEffect('issue:239', 'github-issue-create',
        `${REPOSITORY}#dependabot-239`, { pr: PR }, { number: TRACKER, url: f.issueUrl }, at('11.000'), at('14.000'))]) store.putEffect(receipt);
    const reads: string[] = [], externalWrites: string[] = [];
    const timelineQueries: { query: string; variables: Record<string, string | number> }[] = [];
    const hooks: { before?: (read: string) => void } = {};
    const execute = async (program: string, args: string[], options?: Parameters<typeof f.delivery.execute>[2]) => {
        const request = args[1] === 'graphql' ? JSON.parse(options?.input as string) : undefined;
        const path = request?.query.match(/^\s*query\s+(\w+)/)?.[1] ?? args[1];
        reads.push(path);
        if (!options?.readOnly || /^\s*mutation\b/.test(request?.query ?? '')) externalWrites.push(path);
        hooks.before?.(path);
        if (path === 'DependabotTrackerTimeline') {
            timelineQueries.push(request);
            return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, issue: finalIssue } } });
        }
        if (path === 'OfficePickupClosingIssues') {
            const p = remote.prs.find(item => item.number === request.variables.pr);
            const bound = request.query.includes('baseRefOid');
            const references = p.number === PR ? (bound ? links.boundRefs : links.refs) : [{ number: 241, url: `https://github.com/${REPOSITORY}/issues/241` }];
            const second = bound && request.variables.after === 'second';
            const next = bound && links.boundSecondPageHead && !second;
            return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, pullRequest: { number: p.number, url: p.html_url,
                state: 'OPEN', headRefOid: second ? links.boundSecondPageHead : bound ? links.boundHead : p.head.sha, baseRefOid: p.base.sha, headRefName: p.head.ref,
                baseRefName: p.base.ref, closingIssuesReferences: next ? { nodes: references, pageInfo: { hasNextPage: true, endCursor: 'second' } } : page(references) } } } });
        }
        const compare = `repos/${REPOSITORY}/compare/${BASE}...${TRACKER_HEAD}?per_page=100&page=`;
        if (path.startsWith(compare)) return JSON.stringify(comparisonPages.get(Number(path.slice(compare.length))));
        return f.execute(program, args, options);
    };
    const delivery = new GitHubDelivery(store, f.engine, execute);
    const linked = new Set<string>();
    const context = { store, state, pickup: state.pickup!, dependencyStores: () => new Map([[store.project.id, store]]) };
    const permit = linkedPickup(context, delivery, assigned, linked);
    const discover = () => delivery.discover(assigned, undefined, permit);
    const effects = () => store.db.prepare('SELECT id, body FROM effects ORDER BY id').all();
    return { ...f, state, remote, adoption, assigned, issue: remote.issue, pull, cardReceipt, linkReceipt, finalIssue, events, hook: hooks, comparison, comparisonPages, links, board,
        value, boardValue, externalWrites, timelineQueries, reads, linked, context, execute, delivery, permit, discover, effects, at };
}
