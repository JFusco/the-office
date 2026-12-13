import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub, preparePromotion, BASE, HEAD, REPOSITORY } from '../delivery/support/fake-github';
import { Coordinator } from '../../../server/scheduling/coordination';
import { noticeState } from '../../../server/conversations/notifications';
import { currentGitHubSource } from '../../../server/github/call-scope';
import { trackingMarker } from '../../../server/delivery/intake/dependabot/tracking-issue';
import { promotionBase, promotionIntent, promotionWait } from '../../../server/delivery/intake/backlog-promotion-ledger';
import { FEATURE_PLANNING } from '../../../server/office/config';
import { assessmentEpisodes, closeAssessment, latestAssessment, openAssessment } from '../../../server/features/handoff/disposition-store';
import { scheduledCaptures } from '../../../server/features/handoff/scheduled-captures';
import { storeEvidence } from '../../../server/features/handoff/evidence-artifacts';
import { blankEvidence } from '../../../server/features/handoff/evidence-contract';
import type { ProjectPolicyInput } from '../../../server/office/project-policy-config';
import { PROJECT_POLICY_INPUTS } from '../../../server/office/projects';
import { assertFieldSettled } from '../../../server/delivery/stopped-card/board-write';
import { implementationLane } from '../../../server/delivery/intake/automatic-lane';
import { promoteBacklog } from '../../../server/delivery/intake/backlog-promotion';
import { GitHubDelivery } from '../../../server/delivery/pipeline/github-delivery';
import { captureRequest, saveCaptureRequest } from '../../../server/features/handoff/capture-store';
import { maintainAssessmentWork } from '../../../server/features/handoff/maintenance';

const projectPolicies = PROJECT_POLICY_INPUTS as Map<string, ProjectPolicyInput>;

afterEach(cleanupFakes);
const brainPolicy = FEATURE_PLANNING.brain;
afterEach(() => {
    if (brainPolicy) FEATURE_PLANNING.brain = brainPolicy;
    else delete FEATURE_PLANNING.brain;
});

const LIST = `repos/${REPOSITORY}/pulls?state=open&per_page=100`, ASSIGNED = `repos/${REPOSITORY}/issues?state=open&assignee=JFusco&per_page=100`;
const ALL_OPEN = `repos/${REPOSITORY}/issues?state=open&per_page=100`;
const ready = { key: 'GH-5', summary: 'Restore', url: `https://github.com/${REPOSITORY}/issues/5`, assignee: 'JFusco', status: 'open', statusId: '', updated: '', type: 'GitHub issue', subtask: false, pickupStatus: 'Ready' };
const pull = (number: number, extra: Record<string, any>, repository = REPOSITORY) => ({ number, html_url: `https://github.com/${repository}/pull/${number}`, state: 'open', draft: false, merged_at: null,
    user: { login: 'someone' }, title: `PR ${number}`, body: '', head: { sha: HEAD, ref: `branch-${number}`, repo: { full_name: repository } }, base: { ref: 'main', sha: BASE, repo: { full_name: repository } }, ...extra });

/**
 * A hands-off poll over the shared GitHub double, with the open-PR list split across two pages and every call
 * recorded with the source it ran under. `options.pages` replaces the page split; `options.alerts` answers the alert list.
 * `options.realAssignments` keeps the Coordinator's own assignment and board read, answering the assigned-issue list
 * in two pages from the double's issue; `options.failOnce` makes the first `gh api` read of a matching path fail.
 */
function poll(options: { pages?: (open: any[]) => unknown; alerts?: any[]; noNativeLinks?: boolean; realAssignments?: boolean; failOnce?: RegExp; repository?: string; onDisk?: boolean } = {}) {
    const repository = options.repository ?? REPOSITORY;
    const f = fakeGitHub(5, { repository, onDisk: options.onDisk }), calls: { source: string; line: string }[] = [];
    let failed = false;
    const issues = () => [f.state.issue, ...Object.values(f.state.issues)].filter(issue => issue.state === 'open');
    const backlogReads: { prepared: boolean; issue: any }[] = [];
    const execute = async (program: string, args: string[], rest: any) => {
        calls.push({ source: currentGitHubSource(), line: `${program} ${args.join(' ')}${String(rest?.input || '').includes('mutation') ? ' mutation' : ''}` });
        if (program === 'gh' && options.failOnce?.test(args[1] || '') && !failed) { failed = true; throw new Error('gh exited 1: HTTP 502'); }
        if (program === 'gh' && args[1] === `repos/${repository}/issues?state=open&per_page=100`) return JSON.stringify([issues(), []]);
        if (program === 'gh' && args[1] === `repos/${repository}/issues?state=open&assignee=JFusco&per_page=100`)
            return JSON.stringify([issues().filter(issue => issue.assignees?.some((a: any) => a.login === 'JFusco')), []]);
        if (program === 'gh' && args[1] === `repos/${repository}/pulls?state=open&per_page=100`) {
            const open = f.state.prs.filter(p => p.state === 'open');
            return JSON.stringify(options.pages ? options.pages(open) : [open.slice(0, 1), open.slice(1)]);
        }
        if (program === 'gh' && args[1]?.includes('dependabot/alerts?') && options.alerts) return JSON.stringify([options.alerts]);
        if (program === 'gh' && options.noNativeLinks && String(rest?.input || '').includes('OfficePickupClosingIssues')) {
            const { pr } = JSON.parse(rest.input).variables;
            return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, pullRequest: { number: pr, url: `https://github.com/${REPOSITORY}/pull/${pr}`,
                closingIssuesReferences: { nodes: [], pageInfo: { hasNextPage: false } } } } } });
        }
        if (program === 'gh' && args[0] === 'pr' && args[1] === 'view' && options.noNativeLinks) return JSON.stringify({ closingIssuesReferences: [] });
        if (String(rest?.input || '').includes('OfficeInitialBacklog')) {
            const { issue } = JSON.parse(rest.input).variables;
            const prepared = promotionIntent(f.store, 'GH-' + issue).saved?.status === 'prepared';
            const response = await f.execute(program, args, rest);
            backlogReads.push({ prepared, issue: JSON.parse(response).data.repository.issue });
            return response;
        }
        return f.execute(program, args, rest);
    };
    const c = new Coordinator(f.store, f.engine, execute as any);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    if (!options.realAssignments) c.readAssignments = async () => [ready];
    f.engine.agents.run = async () => { throw new Error('No model run expected'); };
    const traversals = () => calls.filter(call => call.line === `gh api ${LIST} --paginate --slurp`).length;
    const writes = () => calls.filter(call => /POST|PATCH|DELETE|mutation/.test(call.line));
    return { f, c, execute, backlogReads, calls, traversals, writes };
}

test('manual GitHub assignment reads retain the historical human default', async () => {
    const x = poll({ realAssignments: true });
    x.f.store.project.id = 'manual-project';
    x.f.state.issue.assignees = [{ login: 'JFusco' }, { login: 'other-human' }];
    expect(await x.c.readAssignments()).toMatchObject([{ key: 'GH-5', assignee: 'JFusco', pickupStatus: 'Ready' }]);
    expect(x.calls).toContainEqual(expect.objectContaining({ line: `gh api ${ASSIGNED} --paginate --slurp` }));

    x.f.state.issue.assignees = [{ login: 'other-human' }];
    expect(await x.c.readAssignments()).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('disabled hands-off pickup retains the human-filtered inventory and cannot start unassigned work', async () => {
    const x = poll({ realAssignments: true });
    x.c.state.pickup = { enabled: false, status: 'Ready' };
    x.f.state.issue.assignees = [];
    expect(await x.c.readAssignments()).toEqual([]);
    expect(x.calls.some(call => call.line.startsWith(`gh api ${ASSIGNED}`))).toBe(true);
    expect(x.calls.some(call => call.line.startsWith(`gh api ${ALL_OPEN}`))).toBe(false);
    expect(x.writes()).toEqual([]);
});

test.each(['backlog', 'ready'])('hands-off admission assigns an unowned %s issue once and retains its owners across polls', async lane => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = lane;
    x.f.state.issue.assignees = [];
    x.c.state.humanDefaultAssignee = 'alex';
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    if (lane === 'backlog') {
        expect(x.c.state.jobs).toEqual([]);
        expect(x.c.state.listener.assigned[0].pickupStatus).toBe('Backlog');
        expect(x.f.state.cards[0].status).toBe('ready');
        expect(x.writes().map(write => write.line.includes('mutation') ? 'board' : 'assignment')).toEqual(['assignment', 'board']);
    }
    x.c.state.humanDefaultAssignee = 'sam';
    await x.c.poll();
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.c.state.jobs![0]).toMatchObject({ key: 'GH-5', admittedAssignees: ['alex'], status: 'queued', automaticStatus: 'Ready' });
    expect(x.calls.filter(c => c.line.includes('/issues/5/assignees --method POST'))).toHaveLength(1);
});

test('hands-off Backlog preserves every existing human and admits only from a later Ready read', async () => {
    const x = poll({ realAssignments: true });
    x.c.state.humanDefaultAssignee = 'elsewhere';
    x.f.state.cards[0].status = 'backlog';
    x.f.state.issue.assignees = [{ login: 'alice' }, { login: 'bob' }];
    await x.c.poll();
    expect(x.c.state.jobs).toEqual([]);
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.jobs).toMatchObject([{ automaticStatus: 'Ready', admittedAssignees: ['alice','bob'], key: 'GH-5' }]);
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.f.state.issue.assignees).toEqual([{ login: 'alice' }, { login: 'bob' }]);
    expect(x.writes().map(write => write.line.includes('mutation'))).toEqual([true]);
});

test('a return to Backlog after qualification is refused by final provider preflight', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'backlog';
    const initial = x.f.state.backlogHistory();
    x.f.state.backlogHistory = () => {
        if (promotionIntent(x.f.store, 'GH-5').saved?.status !== 'prepared') return initial;
        x.f.state.cards[0].editedAt = '2026-10-31T12:00:02.000Z';
        const returned = { ...initial.nodes[1], createdAt: '2026-10-31T12:00:02.000Z', id: 'returned', previousStatus: 'Ready' };
        const readyMove = { ...returned, id: 'ready', previousStatus: 'Backlog', status: 'Ready' };
        x.f.state.backlogHistory = () => ({ ...initial, nodes: [...initial.nodes, readyMove, returned] });
        return x.f.state.backlogHistory();
    };
    await x.c.poll();
    expect(x.backlogReads.filter(read => read.prepared).map(read => read.issue)).toMatchObject([{
        projectItems: { nodes: [{ fieldValueByName: { optionId: 'backlog', updatedAt: '2026-10-31T12:00:02.000Z' } }] },
        timelineItems: { nodes: [...initial.nodes,
            { id: 'ready', previousStatus: 'Backlog', status: 'Ready' },
            { id: 'returned', previousStatus: 'Ready', status: 'Backlog' }] },
    }]);
    expect(x.f.store.getEffect(promotionBase(x.f.store, 'GH-5'))).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
    await x.c.poll();
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('history proving a Backlog return is read only once per card revision', async () => {
    const x = poll({ realAssignments: true });
    const card = x.f.state.cards[0];
    card.status = 'backlog';
    const initial = x.f.state.backlogHistory();
    const readyMove = { ...initial.nodes[1], id: 'ready', previousStatus: 'Backlog', status: 'Ready' };
    const returned = { ...readyMove, id: 'returned', previousStatus: 'Ready', status: 'Backlog' };
    x.f.state.backlogHistory = vi.fn(() => ({ ...initial, nodes: [...initial.nodes, readyMove, returned] }));
    for (let index = 0; index < 3; index++) await x.c.poll();
    expect(x.f.state.backlogHistory).toHaveBeenCalledTimes(1);
    card.editedAt = '2026-10-31T12:01:00.000Z';
    await x.c.poll();
    expect(x.f.state.backlogHistory).toHaveBeenCalledTimes(2);
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('an add-only history can qualify later at the same card revision', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'backlog';
    const initial = x.f.state.backlogHistory();
    x.f.state.backlogHistory = () => ({ ...initial, nodes: initial.nodes.slice(0, 1) });
    await x.c.poll();
    expect(x.backlogReads).toHaveLength(1);
    expect(x.writes()).toEqual([]);
    x.f.state.backlogHistory = () => initial;
    await x.c.poll();
    expect(x.f.store.getEffect(promotionBase(x.f.store, 'GH-5'))?.status).toBe('verified');
    expect(x.writes()).toHaveLength(1);
    expect(x.c.state.jobs).toEqual([]);
});

test('an unsent preparation releases its field fence after restart and a human move', async () => {
    const x = poll({ realAssignments: true, onDisk: true });
    x.f.state.cards[0].status = 'backlog';
    const [issue] = await x.c.readAssignments();
    const intent = preparePromotion(x.f.store, issue);
    expect(() => assertFieldSettled(x.f.store, intent.payload, 'other')).toThrow('earlier write');
    const { store, engine } = x.f.reopen();
    const c = new Coordinator(store, engine, x.execute);
    x.f.state.cards[0].status = 'progress';
    x.f.state.cards[0].editedAt = '2026-10-31T12:01:00.000Z';
    await c.poll();
    expect(c.state.listener.error).toBe('');
    expect(store.getEffect(intent.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(() => assertFieldSettled(store, intent.payload, 'other')).not.toThrow();
    expect(c.state.jobs).toEqual([]);
    expect(x.f.state.mutations).toEqual([]);
});

test('a board without a Ready option leaves a first Backlog issue untouched', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.issue.assignees = [];
    x.f.state.cards[0].status = 'backlog';
    x.f.state.lanes = x.f.state.lanes.filter(option => option.name !== 'Ready');
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.listener.assigned).toMatchObject([{ key: 'GH-5', pickupStatus: 'Backlog' }]);
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('historical Backlog admission keeps implementation authority and excludes fresh pickup', async () => {
    const x = poll({ realAssignments: true });
    x.c.pickup.status = 'Triage';
    x.f.state.cards[0].status = 'backlog';
    const prior = x.f.candidate({ status: 'cancelled', automaticStatus: 'Backlog', admittedAssignees: ['JFusco'] });
    expect(implementationLane(x.f.store, prior, 'Backlog')).toBe(true);
    await x.c.poll();
    expect(x.c.state.jobs).toMatchObject([{ id: prior.id, status: 'cancelled' }]);
    expect(x.backlogReads).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('the Accessibility scanner owns its marked card while an unowned sibling advances', async () => {
    const projectId = 'accessibility-standards';
    const previous = projectPolicies.get(projectId);
    projectPolicies.set(projectId, { handsOff: true });
    try {
        const x = poll({ realAssignments: true, repository: 'JFusco/accessibility-standards' });
        x.f.store.project.id = projectId;
        x.c.pickup.status = 'Triage';
        x.f.state.cards[0].status = 'backlog';
        Object.assign(x.f.state.issue, {
            body: `<!-- official-source:${'a'.repeat(64)} -->`,
            user: { login: 'github-actions[bot]', id: 41898282 }, assignees: [],
        });
        x.f.state.issues[6] = { ...x.f.state.issue, number: 6, html_url: x.f.issueUrl.replace(/5$/, '6'),
            node_id: 'sibling-issue', body: '', user: { login: 'person' }, assignees: [] };
        x.f.state.cards.push({ id: 'sibling-card', kind: 'Issue', number: 6, status: 'backlog' });
        await x.c.poll();
        expect(x.backlogReads[0].issue.author).toMatchObject({ __typename: 'Bot', login: 'github-actions', databaseId: 41898282 });
        expect(x.f.state.issue.assignees).toEqual([]);
        expect(x.f.state.issues[6].assignees).toEqual([{ login: 'JFusco' }]);
        expect(x.f.state.cards.map(card => card.status)).toEqual(['backlog', 'ready']);
        expect(x.c.state.jobs).toEqual([]);
        expect(x.f.state.mutations).toMatchObject([{ method: 'POST', target: expect.stringMatching(/\/issues\/6\/assignees$/) },
            { method: 'GRAPHQL', args: [expect.stringContaining('"item":"sibling-card"')] }]);
        await x.c.poll();
        expect(x.c.state.listener.error).toBe('');
        expect(x.c.state.jobs).toMatchObject([{ key: 'GH-6', automaticStatus: 'Ready', admittedAssignees: ['JFusco'] }]);
        expect(x.writes()).toHaveLength(2);
    } finally {
        if (previous) projectPolicies.set(projectId, previous);
        else projectPolicies.delete(projectId);
    }
});

test.each([false, true])('a verified Effect uses exact observation after a policy change, changed revision %s', async changed => {
    const x = poll({ realAssignments: true });
    const { store } = x.f;
    const previous = projectPolicies.get(store.project.id);
    x.f.state.cards[0].status = 'backlog';
    await x.c.poll();
    const id = promotionBase(store, 'GH-5');
    expect(store.getEffect(id)?.status).toBe('verified');
    if (changed) x.f.state.cards[0].editedAt = '2026-10-31T12:01:00.000Z';
    const revision = JSON.stringify(['value-issue-card', x.f.state.cards[0].editedAt]);
    projectPolicies.set(store.project.id, { handsOff: false });
    try {
        await x.c.poll();
        await x.c.poll();
        const [issue] = x.c.state.listener.assigned;
        const events = store.replay(0).filter(event => event.kind === 'pickup-promotion-unobserved');
        if (changed) {
            expect(issue.observedBacklogPromotion).toBeUndefined();
            expect(promotionWait(store, 'GH-5', issue)).toContain('Waiting to observe');
            expect(events).toMatchObject([{ role: 'pm', ticket: 'GH-5', message: expect.stringContaining(id) }]);
            expect(events[0].message).toContain('lane Ready, revision ' + revision);
        } else {
            expect(issue.observedBacklogPromotion).toBe(id);
            expect(promotionWait(store, 'GH-5', issue)).toBeUndefined();
            expect(events).toEqual([]);
        }
        expect(x.c.state.jobs).toEqual([]);
        expect(x.writes()).toHaveLength(1);
    } finally {
        if (previous) projectPolicies.set(store.project.id, previous);
        else projectPolicies.delete(store.project.id);
    }
});

test('Brain uses the same Ready transition and normal assessment even with saved Triage', async () => {
    const x = poll({ realAssignments: true, repository: 'JFusco/brain' }), { store } = x.f;
    store.project.id = 'brain';
    const previous = FEATURE_PLANNING.brain;
    FEATURE_PLANNING.brain = { assessment: { enabled: true, ordinaryLabels: ['task'] } };
    x.c.pickup.status = 'Triage';
    x.f.state.cards[0].status = 'backlog';
    x.f.state.issue.assignees = [];
    const capture = async () => {
        const evidence = blankEvidence('brain', 'GH-5', 'github', x.f.issueUrl);
        evidence.labels = ['task'];
        evidence.coverage = { issue: { state: 'complete' }, comments: { state: 'complete' }, children: { state: 'complete' } };
        return { evidence, reference: storeEvidence(store, evidence) };
    };
    try {
        await x.c.poll();
        const episode = latestAssessment(store, 'GH-5');
        expect(episode).toMatchObject({ disposition: 'pending' });
        const entry = { store, engine: x.f.engine, coordinator: x.c } as any;
        const [held] = scheduledCaptures(entry, capture);
        expect(held.claimEligible?.()).toBe(false);
        await held.execute();
        expect(latestAssessment(store, 'GH-5')?.closedAt).toBeUndefined();
        expect(x.c.state.jobs).toEqual([]);
        await x.c.poll();
        expect(x.c.state.listener.assigned[0]).toMatchObject({ pickupStatus: 'Ready', observedBacklogPromotion: promotionBase(store, 'GH-5') });
        expect(x.c.state.jobs).toEqual([]);
        const [readyCapture] = scheduledCaptures(entry, capture);
        expect(readyCapture.claimEligible?.()).toBe(true);
        await readyCapture.execute();
        expect(latestAssessment(store, 'GH-5')).toMatchObject({ id: episode?.id, outcome: 'ordinary-by-rule' });
        await x.c.poll();
        expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', automaticStatus: 'Ready', admittedAssignees: ['JFusco'] }]);
        expect(x.writes().map(write => write.line.includes('mutation') ? 'board' : 'assignment')).toEqual(['assignment', 'board']);
    } finally {
        if (previous) FEATURE_PLANNING.brain = previous;
        else delete FEATURE_PLANNING.brain;
    }
});

function assessmentPoll() {
    const x = poll({ realAssignments: true, repository: 'JFusco/brain' }), { store, engine } = x.f;
    store.project.id = 'brain';
    FEATURE_PLANNING.brain = { assessment: { enabled: true, ordinaryLabels: ['task'] } };
    const entry = { store, engine, coordinator: x.c } as Parameters<typeof scheduledCaptures>[0];
    const capture = async () => {
        const evidence = blankEvidence('brain', 'GH-5', 'github', x.f.issueUrl);
        evidence.labels = ['task'];
        evidence.coverage = { issue: { state: 'complete' }, comments: { state: 'complete' }, children: { state: 'complete' } };
        return { evidence, reference: storeEvidence(store, evidence) };
    };
    return { ...x, store, entry, capture };
}

test('an unpromoted Backlog episode waits through Block, including interrupted capture recovery', async () => {
    const x = assessmentPoll(), { store } = x;
    const card = x.f.state.cards[0];
    card.status = 'backlog';
    const history = x.f.state.backlogHistory();
    x.f.state.backlogHistory = () => ({ ...history, nodes: history.nodes.slice(0, 1) });
    await x.c.poll();
    const episode = latestAssessment(store, 'GH-5')!;
    const target = 'assessment:' + episode.id;
    const request = captureRequest(store, target)!;
    expect(scheduledCaptures(x.entry, x.capture)[0].claimEligible?.()).toBe(false);
    saveCaptureRequest(store, { ...request, status: 'working', attempts: 3 });
    card.status = 'block';
    await x.c.poll();
    expect(scheduledCaptures(x.entry, x.capture)[0].claimEligible?.()).toBe(false);
    maintainAssessmentWork(x.entry);
    expect(captureRequest(store, target)).toMatchObject({ status: 'queued', attempts: 2 });
    expect(latestAssessment(store, 'GH-5')).toMatchObject({ id: episode.id, disposition: 'pending' });
    expect(latestAssessment(store, 'GH-5')?.closedAt).toBeUndefined();
    expect(x.c.state.jobs).toEqual([]);
    card.status = 'ready';
    await x.c.poll();
    expect(scheduledCaptures(x.entry, x.capture)[0].claimEligible?.()).toBe(true);
    expect(x.writes()).toEqual([]);
});

test.each(['success', 'failure'] as const)('late capture %s cannot decide the promotion-bound generation', async result => {
    const x = assessmentPoll(), { store } = x;
    const [card] = x.f.state.cards.splice(0);
    await x.c.poll();
    const episode = latestAssessment(store, 'GH-5')!, target = 'assessment:' + episode.id;
    const old = captureRequest(store, target)!;
    const evidence = await x.capture();
    let complete!: () => void;
    const deferred = new Promise<typeof evidence>((resolve, reject) => {
        complete = () => result === 'success' ? resolve(evidence) : reject(new Error('old capture failed'));
    });
    const [work] = scheduledCaptures(x.entry, () => deferred);
    expect(work.claimEligible?.()).toBe(true);
    const working = work.execute();
    expect(captureRequest(store, target)).toMatchObject({ status: 'working', generation: old.generation, attempts: 1 });
    card.status = 'backlog';
    x.f.state.cards.push(card);
    await x.c.poll();
    const id = promotionBase(store, 'GH-5');
    expect(store.getEffect(id)?.status).toBe('verified');
    expect(captureRequest(store, target)?.status).toBe('working');
    await x.c.poll();
    const next = captureRequest(store, target)!;
    expect(next).toMatchObject({ status: 'queued', generation: old.generation + 1, providerVersion: old.providerVersion });
    expect(next.attempts ?? 0).toBe(0);
    expect(latestAssessment(store, 'GH-5')).toMatchObject({ id: episode.id, backlogPromotionId: id, disposition: 'pending' });
    complete();
    await working;
    expect(captureRequest(store, target)).toEqual(next);
    expect(latestAssessment(store, 'GH-5')?.closedAt).toBeUndefined();
    expect(x.c.state.jobs).toEqual([]);
    const [current] = scheduledCaptures(x.entry, x.capture);
    expect(current.claimEligible?.()).toBe(true);
    await current.execute();
    expect(latestAssessment(store, 'GH-5')).toMatchObject({ id: episode.id, outcome: 'ordinary-by-rule' });
});

test('a new native closing PR waits for one successor to the older automatic decision', async () => {
    const x = assessmentPoll(), { store } = x;
    const old = openAssessment(store, 'GH-5', x.f.state.issue.updated_at, false);
    closeAssessment(store, old, 'ordinary-by-rule');
    x.f.state.cards[0].status = 'backlog';
    await x.c.poll();
    const id = promotionBase(store, 'GH-5');
    expect(store.getEffect(id)?.status).toBe('verified');
    x.f.state.prs.push(pull(119, { body: 'Closes #5' }, store.project.repository));
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    const successor = latestAssessment(store, 'GH-5')!;
    expect(successor).toMatchObject({ backlogPromotionId: id, disposition: 'pending' });
    expect(successor.id).not.toBe(old.id);
    expect(x.c.state.listener.assigned[0]).toMatchObject({ linkedPickup: true });
    expect(x.c.state.jobs).toEqual([]);
    await x.c.poll();
    expect(assessmentEpisodes(store).map(episode => episode.id)).toEqual([old.id, successor.id]);
    expect(x.c.state.jobs).toEqual([]);
    const work = scheduledCaptures(x.entry, x.capture).find(work => work.work.id.endsWith(successor.id))!;
    expect(work.claimEligible?.()).toBe(true);
    await work.execute();
    expect(latestAssessment(store, 'GH-5')?.outcome).toBe('ordinary-by-rule');
    await x.c.poll();
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 119, existingPR: true, admittedAssignees: ['JFusco'] }]);
    x.f.state.cards[0].status = 'review';
    x.f.state.cards[0].editedAt = '2026-10-31T12:01:00Z';
    await x.c.poll();
    await x.c.poll();
    expect(promotionWait(store, 'GH-5', x.c.state.listener.assigned[0])).toBeUndefined();
    expect(store.replay(0).filter(event => event.kind === 'pickup-promotion-unobserved')).toEqual([]);
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.writes()).toHaveLength(1);
});

test('a queued promoted Ready review keeps automatic intent under a saved Triage lane', async () => {
    const x = poll({ realAssignments: true });
    x.c.pickup.status = 'Triage';
    x.f.state.cards[0].status = 'backlog';
    await x.c.poll();
    const review = { id: 'queued-ready', key: 'GH-5', summary: 'Restore', url: x.f.issueUrl, detail: '', owner: '',
        status: 'queued' as const, workRequested: 'automatic' as const, queuedAt: '', startedAt: '', endedAt: '' };
    x.c.state.listener.reviews.push(review);
    await x.c.pump({ kind: 'intake', id: review.id });
    expect(review.workRequested).toBe('automatic');
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', automaticStatus: 'Ready', admittedAssignees: ['JFusco'] }]);
});

test.each(['new link', 'disabled pickup'] as const)('Ready-visible uncertainty holds assessment and later reconciles with %s', async change => {
    const x = assessmentPoll(), { store } = x;
    const id = promotionBase(store, 'GH-5');
    x.f.state.cards[0].status = 'backlog';
    const [issue] = await x.c.readAssignments();
    const execute: typeof x.execute = (program, args, options) => {
        if (options?.input?.includes('query($item:ID!)')) throw new Error('Independent read unavailable');
        return x.execute(program, args, options);
    };
    await expect(promoteBacklog(x.c, new GitHubDelivery(store, x.f.engine, execute), issue)).rejects.toThrow('Independent read unavailable');
    const blocked = new Coordinator(store, x.f.engine, execute);
    await blocked.poll();
    expect(store.getEffect(id)).toMatchObject({ status: 'uncertain', receipt: { mutation: id } });
    expect(blocked.state.listener.assigned[0]).toMatchObject({ pickupStatus: 'Ready' });
    expect(blocked.state.listener.assigned[0].observedBacklogPromotion).toBeUndefined();
    expect(scheduledCaptures(x.entry, x.capture)[0].claimEligible?.()).toBe(false);
    expect(latestAssessment(store, 'GH-5')).toMatchObject({ disposition: 'pending' });
    expect(blocked.state.jobs).toEqual([]);
    if (change === 'new link') x.f.state.prs.push(pull(119, { body: 'Closes #5' }, store.project.repository));
    else x.c.pickup.enabled = false;
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    expect(store.getEffect(id)?.status).toBe('verified');
    expect(x.c.state.listener.assigned[0].observedBacklogPromotion).toBe(id);
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toHaveLength(1);
});

test('an ordinary project still leaves Backlog alone and queues a human-assigned card in its selected lane', async () => {
    const x = poll({ realAssignments: true });
    x.f.store.project.id = 'manual-project';
    x.f.state.lanes.push({ id: 'triage', name: 'Triage' });
    x.c.pickup.status = 'Triage';
    x.f.state.cards[0].status = 'backlog';
    await x.c.poll();
    expect(x.c.state.listener.reviews).toEqual([]);
    x.f.state.cards[0].status = 'triage';
    await x.c.poll();
    expect(x.c.state.listener.reviews).toMatchObject([{ key: 'GH-5', status: 'queued', workRequested: 'automatic' }]);
    expect(x.writes()).toEqual([]);
});

test('an explicitly deferred first Backlog placement gets neither assignment nor Status write', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'backlog';
    x.f.state.issue.assignees = [];
    x.c.state.listener.reviews.push({ id: 'deferred', key: 'GH-5', summary: '', url: x.f.issueUrl,
        queuedAt: '', startedAt: '', endedAt: '', status: 'held', owner: '',
        detail: 'GH-5 is in Backlog. Waiting for Ready or an explicit Start; no team work is queued. Earlier intake is retained in session and retry history.' });
    await x.c.poll();
    expect(x.writes()).toEqual([]);
    expect(x.c.state.jobs).toEqual([]);
});

test('a human moving an adopted issue to Block cannot start a linked delivery', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'block';
    x.f.state.prs.push(pull(119, { body: 'Closes #5' }));
    x.c.state.adoptions = [{ id: 'adopted', status: 'adopted', issue: 5, pr: 119, url: '', title: '', detail: '', at: '' }];
    await x.c.poll();
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('an unrelated body reference cannot start or assign an unowned issue', async () => {
    const x = poll({ realAssignments: true, noNativeLinks: true });
    x.f.state.issue.assignees = [];
    x.f.state.prs.push(pull(119, { body: 'Closes #5' }));
    await x.c.poll();
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('a write-free poll traverses the open-PR list once for every reader, and they all see page two', async () => {
    const alert = { number: 22, state: 'open', created_at: '2026-01-01T00:00:00Z', dependency: { package: { name: 'eslint', ecosystem: 'npm' } }, security_advisory: { severity: 'low' } };
    const x = poll({ alerts: [alert] });
    // Manual pickup: the cardless Dependabot PR waits for a person, so this poll only reads.
    x.f.store.project.autoAdopt = [];
    // Page one: someone else's PR. Page two: Dependabot's answer to the alert, and the PR that closes #5.
    x.f.state.prs.push(pull(300, {}),
        pull(121, { user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint from 10.3.0 to 10.4.0', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPOSITORY } } }),
        pull(119, { body: 'Closes #5', head: { sha: HEAD, ref: 'codex/5-restore', repo: { full_name: REPOSITORY } } }));
    noticeState(x.f.store).policy = { enabled: true, recipients: 'assignee', workspace: 'Verndale', mappings: '', enabledAt: '2026-01-01T00:00:00Z' };
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 119, stage: 'prepare-pr', existingPR: true }]);
    expect(x.f.store.state.coordination!.alertIssues ?? []).toEqual([]);
    expect(x.traversals()).toBe(1);
    // Dependency refresh and merge notices found the routed PR in the inventory: neither read anything.
    expect(x.calls.filter(call => ['dependency-refresh', 'merge-notices'].includes(call.source))).toEqual([]);
    expect(x.writes()).toEqual([]);
});
test.each([
    { name: 'a failed page', pages: (open: any[]) => [open, { message: 'Server Error' }] },
    { name: 'zero pages', pages: () => [] },
    { name: 'an unidentified row', pages: () => [[{}]] },
])('$name admits nothing, withdraws nothing, and does not trigger a second traversal', async ({ pages }) => {
    const x = poll({ pages });
    x.f.state.prs.push(pull(119, { body: 'Closes #5', head: { sha: HEAD, ref: 'codex/5-restore', repo: { full_name: REPOSITORY } } }));
    x.f.store.state.coordination!.adoptions = [{ id: 'refused', pr: 121, url: `https://github.com/${REPOSITORY}/pull/121`, title: 'bump', issue: 0, status: 'refused', detail: 'Refused earlier.', at: '' }];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toContain('incomplete');
    expect(x.c.state.jobs).toEqual([]);
    expect(x.f.store.state.coordination!.adoptions).toMatchObject([{ id: 'refused', status: 'refused' }]);
    expect(x.traversals()).toBe(1);
    expect(x.writes()).toEqual([]);
});
test('a PR-body PATCH makes the next reader traverse the list again, so discovery sees the new closing directive', async () => {
    // Before a PR targets the default branch GitHub reports no closing references: only the body links it.
    const x = poll({ noNativeLinks: true });
    x.c.readAssignments = async () => [{ ...ready, pickupStatus: 'In review' }];
    x.f.state.cards = [{ id: 'pr-card', kind: 'PullRequest', number: 121, status: 'ready' }];
    Object.assign(x.f.state.issue, { body: '', assignees: [] });
    x.f.state.prs.push(pull(300, {}), pull(121, { user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint', body: 'Updates `eslint`', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPOSITORY } } }));
    x.f.state.prFiles[121] = ['package.json']; x.f.state.prCommits[121] = ['dependabot[bot]'];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.adoptions).toMatchObject([{ pr: 121, issue: 5, status: 'adopted' }]);
    expect(x.writes().filter(call => call.line.includes('PATCH'))).toHaveLength(1);
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, stage: 'prepare-pr', existingPR: true }]);
    expect(x.traversals()).toBe(2);
});

const dependabotPull = () => pull(121, { user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint', body: 'Updates `eslint`', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPOSITORY } } });
/** The board's issues and PR cards are the double's; this project's PRs have none, and #5 is not yet a tracking issue. */
function cardless(options: Parameters<typeof poll>[0] = {}) {
    const x = poll({ realAssignments: true, ...options });
    x.f.state.cards = [];
    Object.assign(x.f.state.issue, { title: '', body: '', assignees: [] });
    x.f.state.prs.push(dependabotPull());
    x.f.state.prFiles[121] = ['package.json']; x.f.state.prCommits[121] = ['dependabot[bot]'];
    return x;
}

test('on a readable configured board, a cardless Dependabot PR is adopted by default, once', async () => {
    const x = cardless();
    delete x.f.store.project.autoAdopt;
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.calls.filter(call => call.line.startsWith(`gh api ${ALL_OPEN}`))).toHaveLength(1);
    expect(x.c.state.adoptions).toMatchObject([{ pr: 121, issue: 5, status: 'adopted' }]);
    expect(x.f.state.issue.body).toContain(trackingMarker(121));
    expect(x.f.state.prs.find(p => p.number === 121)!.body).toBe('Updates `eslint`\n\nCloses #5\n');
    expect(x.f.state.cards.map(c => [c.kind, c.number, c.status])).toEqual([['Issue', 5, 'review']]);
    const issues = () => x.f.state.mutations.filter(m => m.method === 'POST' && m.target.endsWith('/issues'));
    expect(issues()).toHaveLength(1);
    // The next poll reads the now-assigned tracking issue and routes the PR; it adopts nothing again.
    await x.c.poll(new Date('2026-10-31T12:02:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.adoptions).toHaveLength(1);
    expect(issues()).toHaveLength(1);
    expect(x.f.state.cards.filter(c => c.kind === 'PullRequest')).toEqual([]);
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, stage: 'prepare-pr', existingPR: true }]);
});
test('a board read that returns an error stops the poll before bot intake: no adoption and no write', async () => {
    const x = cardless();
    delete x.f.store.project.autoAdopt;
    const board = x.f.engine.github.board;
    x.f.engine.github.board = async (...args: Parameters<typeof board>) => ({ ...(await board(...args))!, error: 'Project board read failed: HTTP 502' });
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.calls.filter(call => call.line.startsWith(`gh api ${ALL_OPEN}`))).toHaveLength(1);
    expect(x.c.state.listener.error).toContain('Project board read failed: HTTP 502');
    expect(x.calls.filter(call => call.source === 'bot-adoption')).toEqual([]);
    expect(x.c.state.adoptions ?? []).toEqual([]);
    expect(x.f.state.mutations).toEqual([]);
});
test('a card add whose response was lost is read back by the poll that finishes the adoption, and never sent again', async () => {
    const x = cardless();
    delete x.f.store.project.autoAdopt;
    let lost = false;
    // The first board mutation of the adoption is the tracking issue's card add: it lands, and its response is lost.
    x.f.state.loseResponse = (_program, args) => args[1] === 'graphql' && !lost && (lost = true);
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    const record = x.c.state.adoptions![0], id = `harness:${record.id}:card:5`;
    expect([record.status, x.f.store.getEffect(id)?.status]).toEqual(['blocked', 'uncertain']);
    await x.c.poll(new Date('2026-10-31T12:02:00Z'));
    expect([record.status, x.f.store.getEffect(id)?.status]).toEqual(['adopted', 'verified']);
    expect(x.calls.filter(call => call.line.endsWith(' mutation') && call.source === 'bot-adoption')).toHaveLength(2);
    expect(x.f.state.cards.filter(card => card.kind === 'Issue' && card.number === 5)).toHaveLength(1);
});
test('a failed first qualification read skips only that Dependabot PR; pin-courier is adopted in the same poll', async () => {
    const x = cardless({ failOnce: /\/pulls\/121\/commits\?/ });
    delete x.f.store.project.autoAdopt;
    const pin = { login: 'pin-courier[bot]', id: 351979519 };
    x.f.state.prs.push(pull(314, { user: pin, title: 'chore(deps): bump actions', body: 'Renovate update details', head: { sha: HEAD, ref: 'renovate/actions', repo: { full_name: REPOSITORY } } }));
    x.f.state.prCommits[314] = [{ sha: 'd'.repeat(40), author: pin, committer: { login: 'web-flow' }, commit: { verification: { verified: true } } }];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    const unavailable = x.f.store.state.events.filter(e => e.kind === 'dependabot-unavailable');
    expect(unavailable).toHaveLength(1);
    expect(unavailable[0].message).toContain('Dependabot PR #121 could not be qualified');
    expect(unavailable[0].message).toContain('HTTP 502');
    expect(x.c.state.adoptions).toEqual([expect.objectContaining({ bot: 'pin-courier', pr: 314, issue: 5, status: 'adopted' })]);
    expect(x.f.state.prs.find(p => p.number === 314)!.body).toContain('Closes #5');
    expect(x.f.state.prs.find(p => p.number === 121)!.body).toBe('Updates `eslint`');
    expect(x.f.state.mutations.filter(m => m.target.endsWith('/pulls/121'))).toEqual([]);
});

test.each([false, true])('maintenance owns an unbound issue until handoff, including linked pickup: %s', async linked => {
    const x = poll({ realAssignments: true });
    x.f.state.issue.assignees = [];
    x.f.state.cards[0].status = 'backlog';
    if (linked) x.f.state.prs.push(pull(119, { body: 'Closes #5' }));
    const now = x.f.store.clock.now().toISOString();
    const run: import('../../../src/shared').MaintenanceRun = { id: 'weekly', status: 'working', stage: 'proposal',
        requestedAt: now, startedAt: now, endedAt: '', weekly: true, error: '', steps: [],
        proposalAssignments: [{ step: 0, human: 'Alex', sourceIssue: 0 }] };
    x.f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    await x.c.poll();
    expect(x.c.state.jobs ?? []).toHaveLength(0);
    expect(x.writes()).toEqual([]);
    run.status = 'completed';
    await x.c.poll();
    if (!linked) {
        expect(x.c.state.jobs).toEqual([]);
        await x.c.poll();
    }
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.c.state.jobs![0].pr).toBe(linked ? 119 : 0);
    expect(x.calls.filter(c => c.line.includes('/issues/5/assignees --method POST'))).toHaveLength(1);
});

test('a canonical wiki-sync PR is left to its repository merger: no tracking issue, link or adoption', async () => {
    const x = cardless();
    delete x.f.store.project.autoAdopt;
    const actions = { login: 'github-actions[bot]', id: 41898282 };
    x.f.state.prs.splice(0, x.f.state.prs.length, pull(314, { user: { login: 'JFusco', id: 486049 }, title: 'docs(wiki): reconcile PR #139', commits: 1, changed_files: 2,
        body: 'Automated, reviewable wiki reconciliation for merged PR #139.', head: { sha: HEAD, ref: 'bot/wiki-sync/139', repo: { full_name: REPOSITORY } } }),
    pull(139, { state: 'closed', merged: true, merged_at: '2026-10-31T11:00:00Z', head: { sha: BASE, ref: 'codex/139-change', repo: { full_name: REPOSITORY } } }));
    x.f.state.prFiles[314] = ['wiki/journal/2026-10-31-pr-139.md', 'scripts/wiki/graph/data/graph.json'];
    x.f.state.prCommits[314] = [{ sha: HEAD, author: actions, committer: actions }];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.adoptions ?? []).toEqual([]);
    expect(x.f.state.mutations).toEqual([]);
    expect(x.f.state.prs[0].body).toBe('Automated, reviewable wiki reconciliation for merged PR #139.');
});
