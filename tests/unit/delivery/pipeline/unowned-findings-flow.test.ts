import { afterEach, expect, test, vi } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { Engine } from '../../../../server/scheduling/engine';
import { coordination } from '../../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { OPEN_FINDINGS_STOP } from '../../../../server/delivery/findings/advisory';
import { handsOff } from '../../../../server/delivery/harness/scope';
import type { Finding, OfficeProject, StageResult, TicketJob, WorkApproach } from '../../../../src/shared';

const roots: string[] = [], stores: Store[] = [];
afterEach(() => { vi.restoreAllMocks(); stores.splice(0).forEach(s => s.close()); roots.splice(0).forEach(r => rmSync(r, { recursive: true, force: true })); });
const head = 'a'.repeat(40), base = 'b'.repeat(40), earlier = 'c'.repeat(40);
const repository = 'JFusco/unowned-fixture', url = `https://github.com/${repository}/issues/999`, prUrl = `https://github.com/${repository}/pull/700`;
const FOCUSED: WorkApproach = { plan: 'none', review: 'focused', validation: 'developer-checks', checks: ['Relevant checks'], reason: 'Small understood change.' };

/** A synthetic GitHub project with no policy, so not hands-off: workers publish and prepare, the Lead reviews readiness. */
function setup() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-unowned-findings-'));
    roots.push(root);
    const project: OfficeProject = { id: 'unowned-fixture', name: 'Unowned fixture', provider: 'github', repo: resolve(root, 'repo'), repository, target: 'main',
        githubProject: { owner: 'JFusco', number: 1, url: 'https://github.com/users/JFusco/projects/1' } };
    const store = new Store(':memory:', project, root);
    stores.push(store);
    store.state.coordination = coordination();
    store.state.tickets.push({ key: 'GH-999', summary: 'Test', type: 'Issue', status: 'open', statusId: '', assignee: 'JFusco', subtask: false, boardMember: true, url, updated: '', stage: 'mailbox', activity: 'waiting', blocker: '', runId: '', attempt: 0, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0, results: {}, findings: [], evidence: [], pilot: false, observedAt: '' });
    const engine = new Engine(store);
    const pr: any = { number: 700, html_url: prUrl, state: 'open', draft: true, mergeable: true, merged_at: null, head: { sha: head, ref: 'issue-999' },
        base: { ref: 'main', sha: base, repo: { full_name: repository } }, updated_at: '2026-10-28T12:00:00Z' };
    let lane = 'in-progress', comments: any[] = [];
    const execute = async (_bin: string, args: string[], options?: { input?: string }) => {
        const query: string = args[1] === 'graphql' && options?.input ? JSON.parse(options.input).query || '' : '';
        if (query.startsWith('mutation')) { lane = 'in-review'; return JSON.stringify({ data: { updateProjectV2ItemFieldValue: { projectV2Item: { id: 'item' } } } }); }
        if (query.includes('fields(first')) return JSON.stringify({ data: { user: { projectV2: { id: 'project', fields: { nodes: [{ id: 'status', name: 'Status', options: [{ id: 'in-progress', name: 'In progress' }, { id: 'in-review', name: 'In review' }] }], pageInfo: { hasNextPage: false } } } } } });
        if (query.includes('items(first')) return JSON.stringify({ data: { node: { items: { nodes: [{ id: 'item', content: { number: 999, repository: { nameWithOwner: repository } } }], pageInfo: { hasNextPage: false } } } } });
        if (query.includes('ProjectV2')) return JSON.stringify({ data: { node: { id: 'item', fieldValues: { nodes: [{ field: { id: 'status' }, optionId: lane }], pageInfo: { hasNextPage: false } } } } });
        // The Lead review's thread read: a clean PR with no unresolved threads.
        if (args[1] === 'graphql') return JSON.stringify({ data: { repository: { pullRequest: { headRefOid: pr.head.sha, baseRefName: pr.base.ref, mergeStateStatus: 'CLEAN', reviewDecision: null, reviewThreads: { nodes: [], pageInfo: { hasNextPage: false } } } } } });
        if (args[0] === 'rev-parse') return head;
        if (args[0] === 'remote') return `https://github.com/${repository}.git\n`;
        if (['fetch', 'ls-tree', 'merge-base'].includes(args[0])) return '';
        if (args[0] === 'pr') return JSON.stringify({ closingIssuesReferences: [{ url }] });
        const path = args[1] || '';
        if (path === 'user') return JSON.stringify({ login: 'JFusco' });
        if (path.endsWith('/issues/999')) return JSON.stringify({ number: 999, html_url: url, updated_at: '2026-10-28T12:00:00Z', state: 'open', assignees: [{ login: 'JFusco' }] });
        // The draft's issue link comment: posted once, then read back from the same synthetic issue.
        if (path.includes('/issues/999/comments')) {
            if (args.includes('POST')) { comments = [{ id: 1, html_url: `${url}#issuecomment-1`, user: { login: 'JFusco' }, body: args[args.length - 1].slice('body='.length) }]; return JSON.stringify(comments[0]); }
            return JSON.stringify([comments]);
        }
        if (path.endsWith('/branches/main')) return JSON.stringify({ name: 'main', protected: false });
        if (path.includes('/rulesets?')) return JSON.stringify([[]]);
        if (path.includes('/pulls?')) return JSON.stringify([[]]);
        if (path.endsWith('/pulls/700')) return JSON.stringify(pr);
        if (path.endsWith('/commits/main')) return JSON.stringify({ sha: base });
        if (path.includes('check-runs')) return JSON.stringify({ total_count: 1, check_runs: [{ id: 1, head_sha: pr.head.sha, status: 'completed', conclusion: 'success' }] });
        if (path.includes('/status')) return JSON.stringify({ sha: pr.head.sha, total_count: 0, state: 'success', statuses: [] });
        if (path.includes('actions/runs')) return JSON.stringify({ total_count: 0, workflow_runs: [] });
        throw new Error(`Unexpected command ${args.join(' ')}`);
    };
    const delivery = new GitHubDelivery(store, engine, execute as any);
    delivery.enqueue('GH-999');
    const job = delivery.jobs[0];
    const artifactRoot = resolve(root, 'ticket-work', job.id);
    mkdirSync(artifactRoot, { recursive: true });
    const artifact = resolve(artifactRoot, 'proof.txt');
    writeFileSync(artifact, 'Synthetic evidence only');
    const worktree = resolve(root, 'worktree');
    const result = (kind: 'checks' | 'review' | 'pr', findings: Finding[] = [], over: Partial<StageResult> = {}): StageResult => ({ outcome: 'passed', summary: 'Synthetic stage', commit: head,
        evidence: [{ id: '1', kind, summary: 'Synthetic', path: artifact, commit: over.commit || head, environment: 'test', url: '', observedAt: '' }],
        findings, receipts: [], previewUrl: '', worktree, branch: 'issue-999', prId: 700, qaRunDir: '', paidRuns: 0, blocker: '', ...over });
    return { store, engine, delivery, job, result, pr, worktree };
}
const finding = (id: string, advisory: boolean, status: Finding['status'] = 'open'): Finding => ({ id, summary: `Note ${id}`, expected: '', actual: '', status, attempts: 0, advisory });
const NOTE = 'wiki-graph-main-conflict';

/** A reviewed candidate whose next stage is the worker's draft publication. */
function atDraft(a: ReturnType<typeof setup>) {
    Object.assign(a.job, { stage: 'draft', head, branch: 'issue-999', worktree: a.worktree, approach: FOCUSED });
    a.job.steps = [{ stage: 'implement', result: { ...a.result('checks'), prId: 0 } }, { stage: 'review', result: { ...a.result('review', [finding('reviewed', false, 'verified')]), prId: 0 } }];
}

test('a passed draft whose only open finding is advisory records its PR, passes preparation and reaches the guarded merge', async () => {
    const a = setup();
    expect(handsOff(a.store)).toBe(false);
    a.store.state.coordination!.merges = { enabled: true, authorizedAt: '2026-10-28T00:00:00Z' };
    atDraft(a);
    const stages: string[] = [];
    a.engine.agents.run = (async (_role: string, _task: string, _schema: unknown, options: { stage: string }) => {
        stages.push(options.stage);
        // The draft worker opens the draft PR and notes a generated-file conflict as advisory.
        if (a.job.stage === 'draft') return a.result('pr', [finding('reviewed', false, 'verified'), finding(NOTE, true)]);
        // Preparation marks the PR ready and, as every worker is told, carries the unresolved note.
        if (a.job.stage === 'prepare-pr') { a.pr.draft = false; return a.result('checks', [finding(NOTE, true)]); }
        // The readiness review judges the note on the current head.
        return { ...a.result('review', [finding(NOTE, false, 'verified')]) };
    }) as any;
    await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ stage: 'prepare-pr', status: 'queued', pr: 700, prUrl });
    expect(a.job.stop).toBeUndefined();
    await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ stage: 'lead-pr', status: 'queued', pr: 700, head });
    await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ stage: 'merge', status: 'queued', pr: 700, head });
    expect(stages).toEqual(['github-draft', 'github-prepare-pr', 'github-lead-pr']);
});

test('a readiness review that keeps the draft note open leaves the PR watching, not stopped and not merged', async () => {
    const a = setup();
    a.store.state.coordination!.merges = { enabled: true, authorizedAt: '2026-10-28T00:00:00Z' };
    atDraft(a);
    a.engine.agents.run = (async () => {
        if (a.job.stage === 'draft') return a.result('pr', [finding(NOTE, true)]);
        if (a.job.stage === 'prepare-pr') { a.pr.draft = false; return a.result('checks', [finding(NOTE, true)]); }
        return a.result('review', [finding(NOTE, true)]);
    }) as any;
    for (let i = 0; i < 3; i++) await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ stage: 'lead-pr', status: 'watching', pr: 700 });
});

test('a passed draft with a blocking finding still stops before recording its PR, naming only the blocking one', async () => {
    const a = setup();
    atDraft(a);
    a.engine.agents.run = (async () => a.result('pr', [finding(NOTE, true), finding('source-defect', false)])) as any;
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ stage: 'draft', status: 'blocked', pr: 0 });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: source-defect`);
});

test('preparation still stops on an advisory note it raised itself', async () => {
    const a = setup();
    atDraft(a);
    a.engine.agents.run = (async () => a.job.stage === 'draft' ? a.result('pr', [finding(NOTE, true)]) : a.result('checks', [finding(NOTE, true), finding('hosted-check-timeout', true)])) as any;
    await a.delivery.step(a.job);
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ stage: 'prepare-pr', status: 'blocked' });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: hosted-check-timeout`);
});

const QUALITY = 'required-quality-pending', APPROVAL = 'exact-head-merge-approval';
/** A published candidate whose readiness review left readiness findings open, now in a CI repair's base update. */
function atBaseUpdate(a: ReturnType<typeof setup>, over: Partial<TicketJob> = {}) {
    const at = (stage: string, kind: 'checks' | 'review' | 'pr', findings: Finding[] = [], outcome: StageResult['outcome'] = 'passed') => ({ stage, result: a.result(kind, findings, { commit: earlier, outcome }) });
    Object.assign(a.job, { stage: 'update-base', head: earlier, branch: 'issue-999', worktree: a.worktree, pr: 700, prUrl, repairReason: 'ci',
        approach: { ...FOCUSED, validation: 'independent-checks' },
        repairCycle: { owner: 'developer', findingAttempts: {}, attempts: 1, pendingFindingIds: [], sourceStage: 'review', sourceHead: earlier, phase: 'verify' }, ...over });
    a.job.steps = [at('review', 'review'), at('validate', 'checks'), at('draft', 'pr'), at('prepare-pr', 'checks'),
        at('lead-pr', 'review', [finding('reviewed', false, 'verified'), finding(QUALITY, false), finding(APPROVAL, false)], 'blocked')];
    // The published PR is still at the head the readiness review assessed; the forward merge is local until published.
    Object.assign(a.pr, { draft: false, head: { sha: earlier, ref: 'issue-999' } });
}
/** The base update's forward merge, carrying the readiness review's open findings as workers are told to. */
const carried = (a: ReturnType<typeof setup>, extra: Finding[] = []) => a.result('checks', [finding('reviewed', false, 'verified'), finding(QUALITY, false), finding(APPROVAL, false), ...extra]);

test('a passed base update is not vetoed by findings its last readiness review left open, and goes on to review its new head', async () => {
    const a = setup();
    atBaseUpdate(a);
    a.engine.agents.run = (async () => carried(a)) as any;
    await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ stage: 'review', status: 'queued', head, pr: 700 });
    expect(a.job.stop).toBeUndefined();
});

test('a finding the base update raises itself still stops it, named alone', async () => {
    const a = setup();
    atBaseUpdate(a);
    a.engine.agents.run = (async () => carried(a, [finding('forward-merge-check', false)])) as any;
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ stage: 'update-base', status: 'blocked', head: earlier });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: forward-merge-check`);
});

test('a conflict repair still owns every finding it returns open', async () => {
    const a = setup();
    atBaseUpdate(a, { repairReason: 'conflicts' });
    a.engine.agents.run = (async () => carried(a)) as any;
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ stage: 'update-base', status: 'blocked', head: earlier });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: ${QUALITY}, ${APPROVAL}`);
});

/** `reconcile-base-update` on the saved passed base update of a stopped job, with no worker and no write. */
function stoppedBaseUpdate(a: ReturnType<typeof setup>, extra: Finding[] = [], over: Partial<TicketJob> = {}) {
    atBaseUpdate(a, { status: 'blocked', ...over });
    a.job.steps.push({ stage: 'update-base', result: carried(a, extra) });
    a.engine.agents.run = (async () => { throw new Error('No worker may run'); }) as any;
    a.engine.maintenance.verifyCandidate = (async (candidate: { head: string }) => { expect(candidate.head).toBe(head); }) as any;
}

test('reconcile-base-update applies the same rule: carried readiness findings do not refuse it', async () => {
    const a = setup();
    stoppedBaseUpdate(a);
    await a.delivery.reconcileBaseUpdate('GH-999');
    expect(a.job, a.job.detail).toMatchObject({ stage: 'review', status: 'queued', head });
});

test('reconcile-base-update still refuses a finding the base update raised, or one a repair is answering', async () => {
    const a = setup();
    stoppedBaseUpdate(a, [finding('forward-merge-check', false)]);
    await expect(a.delivery.reconcileBaseUpdate('GH-999')).rejects.toThrow('completed, certain');
    expect(a.job).toMatchObject({ stage: 'update-base', status: 'blocked', head: earlier });
    const b = setup();
    stoppedBaseUpdate(b, [], { repairCycle: { owner: 'developer', findingAttempts: { [QUALITY]: 1 }, attempts: 1, pendingFindingIds: [QUALITY], sourceStage: 'lead-pr', sourceHead: earlier, phase: 'review' } });
    await expect(b.delivery.reconcileBaseUpdate('GH-999')).rejects.toThrow('completed, certain');
    expect(b.job.head).toBe(earlier);
});

test('reconcile-base-update does not let a later readiness review vouch for an earlier base update', async () => {
    const a = setup();
    // The first base update was accepted and published at `head`; a later readiness review of `head` left the same
    // findings open, and a second base update was interrupted before it returned a result.
    stoppedBaseUpdate(a, [], { head, status: 'interrupted' });
    a.job.steps.push({ stage: 'lead-pr', result: a.result('review', [finding(QUALITY, false), finding(APPROVAL, false)], { outcome: 'blocked' }) });
    a.pr.head.sha = head;
    await expect(a.delivery.reconcileBaseUpdate('GH-999')).rejects.toThrow('completed, certain');
    expect(a.job).toMatchObject({ stage: 'update-base', status: 'interrupted', head });
});

/** `reconcile-preparation` on a stopped preparation whose saved result passed, after a draft that left an advisory note. */
function stoppedPreparation(a: ReturnType<typeof setup>, prepared: Finding[]) {
    Object.assign(a.job, { stage: 'prepare-pr', status: 'blocked', head, branch: 'issue-999', worktree: a.worktree, pr: 700, prUrl, approach: FOCUSED });
    a.job.steps = [{ stage: 'review', result: a.result('review') }, { stage: 'draft', result: a.result('pr', [finding(NOTE, true)]) }, { stage: 'prepare-pr', result: a.result('checks', prepared) }];
    a.pr.draft = false;
}

test('reconcile-preparation applies the same rule: the carried draft note does not refuse it, a note of its own does', async () => {
    const a = setup();
    stoppedPreparation(a, [finding(NOTE, true)]);
    await a.delivery.reconcilePreparation('GH-999');
    expect(a.job, a.job.detail).toMatchObject({ stage: 'lead-pr', status: 'queued', head });
    const b = setup();
    stoppedPreparation(b, [finding(NOTE, true), finding('hosted-check-timeout', true)]);
    await expect(b.delivery.reconcilePreparation('GH-999')).rejects.toThrow('Saved preparation findings require reconciliation');
    expect(b.job).toMatchObject({ stage: 'prepare-pr', status: 'blocked' });
});
