import { afterEach, expect, test, vi } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../../server/store/store';
import { Engine } from '../../../../server/scheduling/engine';
import { coordination } from '../../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { APPROACH_GUARD_REJECTION } from '../../../../server/delivery/pipeline/approach';
import { OPEN_FINDINGS_STOP } from '../../../../server/delivery/findings/advisory';
import { handsOff } from '../../../../server/delivery/harness/scope';
import { classifyStop } from '../../../../server/delivery/pipeline/stop-reason';
import { teamReviewedHead } from '../../../../server/delivery/readiness/team-review';
import type { Finding, OfficeProject, StageResult, WorkApproach } from '../../../../src/shared';

const roots: string[] = [], stores: Store[] = [];
afterEach(() => { vi.restoreAllMocks(); stores.splice(0).forEach(s => s.close()); roots.splice(0).forEach(r => rmSync(r, { recursive: true, force: true })); });
const head = 'a'.repeat(40), repository = 'JFusco/advisory-fixture', url = `https://github.com/${repository}/issues/999`;
// A success summary whose words read as a temporary read failure if it were ever the stop text.
const SUMMARY = 'Implemented the pending branch; the first hosted check read timed out and passed on rerun';

/** A synthetic GitHub project with no policy, so not hands-off; an isolated store and an injected command runner. */
function setup() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-advisory-implement-'));
    roots.push(root);
    const project: OfficeProject = { id: 'advisory-fixture', name: 'Advisory fixture', provider: 'github', repo: resolve(root, 'repo'), repository, target: 'main',
        githubProject: { owner: 'JFusco', number: 1, url: 'https://github.com/users/JFusco/projects/1' } };
    const store = new Store(':memory:', project, root);
    stores.push(store);
    store.state.coordination = coordination();
    store.state.tickets.push({ key: 'GH-999', summary: 'Test', type: 'Issue', status: 'open', statusId: '', assignee: 'JFusco', subtask: false, boardMember: true, url, updated: '', stage: 'mailbox', activity: 'waiting', blocker: '', runId: '', attempt: 0, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0, results: {}, findings: [], evidence: [], pilot: false, observedAt: '' });
    const engine = new Engine(store);
    let lane = 'in-progress';
    const execute = async (_bin: string, args: string[], options?: { input?: string }) => {
        const query: string = args[1] === 'graphql' ? JSON.parse(options?.input || '{}').query || '' : '';
        // The review stage's board move to In review, read back from the same synthetic board.
        if (query.startsWith('mutation')) { lane = 'in-review'; return JSON.stringify({ data: { updateProjectV2ItemFieldValue: { projectV2Item: { id: 'item' } } } }); }
        if (query.includes('fields(first')) return JSON.stringify({ data: { user: { projectV2: { id: 'project', fields: { nodes: [{ id: 'status', name: 'Status', options: [{ id: 'in-progress', name: 'In progress' }, { id: 'in-review', name: 'In review' }] }], pageInfo: { hasNextPage: false } } } } } });
        if (query.includes('items(first')) return JSON.stringify({ data: { node: { items: { nodes: [{ id: 'item', content: { number: 999, repository: { nameWithOwner: repository } } }], pageInfo: { hasNextPage: false } } } } });
        if (query.includes('ProjectV2')) return JSON.stringify({ data: { node: { id: 'item', fieldValues: { nodes: [{ field: { id: 'status' }, optionId: lane }], pageInfo: { hasNextPage: false } } } } });
        if (args[0] === 'rev-parse') return head;
        if (args[0] === 'remote') return `https://github.com/${repository}.git\n`;
        if (args[0] === 'fetch' || args[0] === 'ls-tree') return '';
        if (args[1]?.endsWith('/issues/999')) return JSON.stringify({ number: 999, html_url: url, updated_at: '2026-10-28T12:00:00Z', state: 'open', assignees: [{ login: 'JFusco' }] });
        if (args[1] === 'user') return JSON.stringify({ login: 'JFusco' });
        // The prepared PR at the accepted head, its checks and its dependants (none).
        if (args[0] === 'pr') return JSON.stringify({ closingIssuesReferences: [{ url }] });
        // The Lead PR review's policy reads: an unprotected target with no rulesets.
        if (args[1]?.endsWith('/branches/main')) return JSON.stringify({ name: 'main', protected: false });
        if (args[1]?.includes('/rulesets?')) return JSON.stringify([[]]);
        if (args[1]?.includes('/pulls?')) return JSON.stringify([[]]);
        if (args[1]?.endsWith('/pulls/700')) return JSON.stringify({ number: 700, html_url: `https://github.com/${repository}/pull/700`, state: 'open', draft: false, mergeable: true, merged_at: null,
            head: { sha: head, ref: 'issue-999' }, base: { ref: 'main', sha: 'b'.repeat(40), repo: { full_name: repository } }, updated_at: '2026-10-28T12:00:00Z' });
        if (args[1]?.includes('check-runs')) return JSON.stringify({ total_count: 1, check_runs: [{ id: 1, head_sha: head, status: 'completed', conclusion: 'success' }] });
        if (args[1]?.includes('/status')) return JSON.stringify({ sha: head, total_count: 0, state: 'success', statuses: [] });
        throw new Error(`Unexpected command ${args.join(' ')}`);
    };
    const delivery = new GitHubDelivery(store, engine, execute as any);
    delivery.enqueue('GH-999');
    const job = delivery.jobs[0];
    const artifactRoot = resolve(root, 'ticket-work', job.id);
    mkdirSync(artifactRoot, { recursive: true });
    const artifact = resolve(artifactRoot, 'proof.txt');
    writeFileSync(artifact, 'Synthetic evidence only');
    const result = (kind: 'checks' | 'review', findings: Finding[] = []): StageResult => ({ outcome: 'passed', summary: SUMMARY, commit: head,
        evidence: [{ id: '1', kind, summary: 'Synthetic', path: artifact, commit: head, environment: 'test', url: '', observedAt: '' }],
        findings, receipts: [], previewUrl: '', worktree: resolve(root, 'worktree'), branch: 'issue-999', prId: 0, qaRunDir: '', paidRuns: 0, blocker: '' });
    const returns = (value: StageResult) => { engine.agents.run = (async () => value) as any; };
    return { store, engine, delivery, job, result, returns };
}
const finding = (id: string, advisory?: boolean): Finding => ({ id, summary: `Note ${id}`, expected: '', actual: '', status: 'open', attempts: 0, ...(advisory === undefined ? {} : { advisory }) });

test('a passed implement whose only open finding the writer marked advisory advances to review', async () => {
    const a = setup();
    expect(handsOff(a.store)).toBe(false);
    a.returns(a.result('checks', [finding('wiki-journal', true)]));
    await a.delivery.step(a.job);
    expect(a.job.status, a.job.detail).toBe('queued');
    expect(a.job.stage).toBe('review');
    expect(a.job.head).toBe(head);
    expect(a.job.stop).toBeUndefined();
});

test.each([['advisory=false', false], ['no advisory flag', undefined]])('a passed implement with an open finding (%s) still stops, naming the finding, not the summary', async (_name, advisory) => {
    const a = setup();
    a.returns(a.result('checks', [finding('real-defect', advisory)]));
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'blocked', stage: 'implement', head: '' });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: real-defect`);
    expect(a.job.detail).not.toContain(SUMMARY);
    // The summary alone would have been saved as a temporary read; the veto that replaces it is not one.
    expect(classifyStop(new Error(SUMMARY))).toBe('transient');
    expect(a.job.stop?.kind).toBe('unclassified');
});

test('mixed advisory and blocking findings still stop, and the stop names only the blocking one', async () => {
    const a = setup();
    a.returns(a.result('checks', [finding('wiki-journal', true), finding('uncertain-timeout', false)]));
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'blocked', stage: 'implement' });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: uncertain-timeout`);
    // The worker's finding ID reads like an uncertain write and a temporary read; the stop is neither.
    expect(a.job.stop?.kind).toBe('unclassified');
});

test('a review that passes with an open advisory finding still stops on a project that is not hands-off', async () => {
    const a = setup();
    a.job.stage = 'review';
    a.job.head = head;
    const review = a.result('review', [finding('read-timeout', true)]);
    a.job.worktree = review.worktree;
    a.job.branch = review.branch;
    a.returns(review);
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'blocked', stage: 'review' });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: read-timeout`);
    // A finding ID that reads like a timeout does not make the stop a temporary read.
    expect(a.job.stop?.kind).toBe('unclassified');
});

test('a passed PR preparation vetoed by its findings names them, not its summary', async () => {
    const a = setup();
    Object.assign(a.job, { stage: 'prepare-pr', head, pr: 700 });
    a.returns({ ...a.result('checks', [finding('hosted-check-timeout', true)]), prId: 700 });
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'blocked', stage: 'prepare-pr' });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: hosted-check-timeout`);
    expect(a.job.stop?.kind).toBe('unclassified');
});

const NO_REVIEW: WorkApproach = { plan: 'none', review: 'none', validation: 'developer-checks', checks: ['Relevant checks'], reason: 'Small understood change.' };

test('with no open findings a writer can choose review=none: the job reaches draft, and the Lead PR review still runs', async () => {
    const a = setup();
    a.returns({ ...a.result('checks'), approach: NO_REVIEW });
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'queued', stage: 'draft', head });
    // Not harness-delivered, so no team-reviewed head: prepare-pr routes to lead-pr, never straight to merge.
    expect(teamReviewedHead(a.store, a.job)).toBeNull();
    // The writer's draft publication, then preparation of that PR at the same head.
    Object.assign(a.job, { stage: 'prepare-pr', pr: 700 });
    a.returns({ ...a.result('checks'), prId: 700 });
    await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ stage: 'lead-pr', status: 'queued', head });
    // The next step dispatches the Lead PR review itself; its verdict is outside this test.
    const dispatched: string[] = [];
    a.engine.agents.run = (async (role: string, _task: string, _schema: unknown, options: { stage: string }) => { dispatched.push(`${role}:${options.stage}`); throw new Error('Synthetic end after dispatch'); }) as any;
    await a.delivery.step(a.job);
    expect(dispatched, a.job.detail).toEqual(['lead:github-lead-pr']);
});

test('on a job whose approach already says review=none, an advisory note still stops the passed implement', async () => {
    const a = setup();
    a.job.approach = NO_REVIEW;
    // An ID whose words read as an uncertain write: only the veto's cause keeps the stop unclassified.
    a.returns(a.result('checks', [finding('uncertain-wiki-journal', true)]));
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'blocked', stage: 'implement', head: '' });
    expect(a.job.detail).toBe(`Error: ${OPEN_FINDINGS_STOP}: uncertain-wiki-journal`);
    expect(classifyStop(new Error(a.job.detail.slice('Error: '.length)))).toBe('uncertain-effect');
    expect(a.job.stop?.kind).toBe('unclassified');
});

test('a writer that reports its own advisory note cannot also drop review or validation', async () => {
    const a = setup();
    a.returns({ ...a.result('checks', [finding('wiki-journal', true)]), approach: NO_REVIEW });
    await a.delivery.step(a.job);
    expect(a.job).toMatchObject({ status: 'blocked', stage: 'implement', head: '' });
    expect(a.job.detail).toContain(APPROACH_GUARD_REJECTION);
    expect(a.job.approach).toBeUndefined();
});

test('a writer that reports its own advisory note and keeps review advances to review', async () => {
    const a = setup();
    a.returns({ ...a.result('checks', [finding('wiki-journal', true)]),
        approach: { plan: 'none', review: 'focused', validation: 'independent-checks', checks: ['Relevant checks'], reason: 'Quick review of a small change.' } });
    await a.delivery.step(a.job);
    expect(a.job, a.job.detail).toMatchObject({ status: 'queued', stage: 'review', head });
    expect(a.job.approach?.review).toBe('focused');
});

test('the approach guard still counts an earlier advisory note as unresolved and refuses a reduced review', async () => {
    const a = setup();
    // An earlier passed implement whose advisory note was never verified; the guard reads earlier results.
    a.job.steps = [{ stage: 'implement', result: a.result('checks', [finding('wiki-journal', true)]) }];
    // The incoming result has no findings of its own, so only the earlier note can refuse the reduction.
    a.returns({ ...a.result('checks'), approach: { plan: 'none', review: 'none', validation: 'developer-checks', checks: ['Relevant checks'], reason: 'Skip review.' } });
    await a.delivery.step(a.job);
    expect(a.job.status).toBe('blocked');
    expect(a.job.detail).toContain(APPROACH_GUARD_REJECTION);
    expect(a.job.approach).toBeUndefined();
    expect(a.job.head).toBe('');
});
