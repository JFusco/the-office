import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import { deliveryInputSha256 } from '../../../../../server/github/github-context';
import { syncInvestigations } from '../../../../../server/it/investigations/ledger';
import { investigationEvidence } from '../../../../../server/it/investigations/evidence';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import type { Coordinator } from '../../../../../server/scheduling/coordination';
import { sha } from '../../../../../server/store/readback-evidence';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import type { Receipt, StageResult, TicketJob, WorkTime } from '../../../../../src/shared';
import { approvedRefusal } from '../../../it/investigations/approved-refusal';
import { fakeGitHub } from '../../support/fake-github';
import { missed } from '../../support/missed-board';

function review(f: ReturnType<typeof fakeGitHub>, job: TicketJob, receipt: Receipt, change?: (result: StageResult) => void) {
    const { store, state, engine } = f, { id: project, repository } = store.project;
    const at = store.clock.now().toISOString(), pr = state.prs[0];
    const id = crypto.randomUUID(), dir = resolve(store.dataRoot, 'sessions', id);
    const profile = workerProfile('github-lead-pr', true);
    const result: StageResult = { summary: 'Historical operation requires read-back', blocker: 'See the original evidence',
        commit: job.head, worktree: job.worktree, branch: job.branch, prId: job.pr, paidRuns: 0, outcome: 'blocked',
        evidence: [{ id: 'original', kind: 'review', commit: job.head, observedAt: at, environment: 'fixture',
            url: job.prUrl, path: '', summary: 'Original evidence' }], findings: [], receipts: [receipt], previewUrl: '', qaRunDir: '' };
    change?.(result);
    job.status = 'blocked';
    job.stage = 'lead-pr';
    job.stop = { kind: 'uncertain-effect', at };
    job.detail = 'Error: Uncertain external effect; read back original session before continuing';
    job.reviewInputSha256 = deliveryInputSha256(store, job.key);
    pr.head.sha = state.remote[job.branch] = state.local.head = job.head;
    pr.mergeable = true;
    pr.updated_at = at;
    job.reviewContext = { head: job.head, issueUpdatedAt: state.issue.updated_at, prUpdatedAt: at, target: store.project.target,
        baseSha: pr.base.sha, step: job.steps.length };
    const claim = store.claimWork({ projectId: project, kind: 'delivery', id: job.id }, 'review', job.stage, 'delivery')!;
    const worker: WorkTime = { id, claimId: claim.id, role: 'lead', task: 'review', ticket: job.key, lane: 'delivery',
        stage: 'github-lead-pr', requestId: job.id, provider: 'codex', model: 'fixture', effort: 'high', sessionId: id,
        processId: 2147483645, status: result.outcome === 'passed' ? 'completed' : 'blocked', executionStatus: 'completed',
        startedAt: at, lastHeartbeatAt: at, endedAt: at, elapsedMs: 1, queuedMs: 0, inputTokens: 0, outputTokens: 0,
        reportedAt: at, durationUncertain: false };
    store.state.workLog!.push(worker);
    mkdirSync(dir, { recursive: true });
    const put = (name: string, data: unknown) => writeFileSync(resolve(dir, name + '.json'), JSON.stringify(data));
    const saved = { session: id, provider: worker.provider, result };
    put('provider', { project, repository, provider: worker.provider, role: worker.role, readOnly: true });
    put('result', saved);
    put('capabilities', profile);
    put('assignment-identity', { attemptId: id, requestId: job.id, projectId: project, repository, role: worker.role, threadId: id });
    put('assignment', { id, stage: worker.stage, role: worker.role, profile: profile.name, lane: 'delivery',
        work: claim.work, claimId: claim.id, scope: { repository, worktree: job.worktree, artifacts: dir } });
    put('execution-completion', { workerId: id, session: id, provider: worker.provider, resultSha256: sha(JSON.stringify(saved)) });
    job.steps.push({ stage: job.stage, result });
    store.finishClaim(claim.id, 'completed');
    const sessions = { fresh: true, complete: true, status: 'clear', commentEdited: false, beforeFinal: () => {} };
    const refresh = vi.fn(async () => {}).mockImplementationOnce(async () => {}).mockImplementation(async () => sessions.beforeFinal());
    Object.assign(state.issue, { body: 'Synthetic issue', labels: [] });
    const execute: typeof f.execute = async (program, args, options) => {
        if (program === 'gh' && args[1]?.includes('/comments?per_page=100&page=')) return JSON.stringify(state.comments);
        if (program === 'gh' && args[1] === 'graphql' && options?.input?.includes('on IssueComment')) {
            const { variables: { id } } = JSON.parse(options.input);
            const comment = state.comments.find(row => row.node_id === id);
            return JSON.stringify({ data: { node: { __typename: 'IssueComment', id, fullDatabaseId: String(comment.id),
                url: comment.html_url, body: comment.body, issue: { number: state.issue.number, url: f.issueUrl,
                    repository: { nameWithOwner: repository } },
                lastEditedAt: sessions.commentEdited ? comment.updated_at : null,
                userContentEdits: { totalCount: 0, nodes: [], pageInfo: { hasNextPage: false } } } } });
        }
        return f.execute(program, args, options);
    };
    const coordinator = { execute, sessionBridge: { refresh, forProject: (_store: unknown, key: string) =>
        ({ project, key, fresh: sessions.fresh, complete: sessions.complete, ownership: { status: sessions.status } }) } } as unknown as Coordinator;
    const run = vi.fn(async () => { throw Error('Unexpected model dispatch'); });
    engine.agents.run = run;
    const reconcile = async (head: string = id) => {
        const request = enqueueRequest(store, 'reconcile-review', job.key, head);
        if (request.status !== 'queued') return request;
        const claim = store.claimWork({ projectId: project, kind: 'reconciliation', id: request.id }, 'fixture', request.action)!;
        await withAssignment(claim, 'delivery', () => executeRequest(store, engine, coordinator, request));
        store.finishClaim(claim.id, 'completed');
        return request;
    };
    return { f, store, job, reviewer: worker, result, sessions, reconcile, run, dir, pr, mutations: structuredClone(state.mutations) };
}

export async function refusalReview(change?: (result: StageResult) => void) {
    const { f, job, work, entry, file } = await approvedRefusal();
    syncInvestigations(f.store);
    const ref = investigationEvidence(f.store, entry).evidence.find(e => e.ref === 'worker:' + work.id)!.ref;
    job.stoppedCard!.phase = 'released';
    job.head = '6'.repeat(40);
    job.steps.push({ stage: 'update-base', result: { summary: 'The conflict was repaired', commit: job.head, worktree: job.worktree,
        branch: job.branch, prId: job.pr, outcome: 'passed', evidence: [], findings: [], receipts: [], previewUrl: '', qaRunDir: '',
        paidRuns: 0, blocker: '' } });
    const receipt = { id: ref, action: work.stage, target: entry.id, verified: false, uncertain: true, detail: 'Older worker' };
    return { ...review(f, job, receipt, change), file, entry, work };
}

export async function commentedRefusalReview() {
    const fixture = await refusalReview(), { f, store, job } = fixture;
    const previous = job.stoppedCard!;
    const card = job.stoppedCard = { ...previous, id: 'review-card', stage: job.stage, stop: stoppedAt(job),
        phase: 'commented', reason: job.detail };
    const route = card.route!, board = f.state.cards[0];
    // GitHub issue and comment timestamps have second precision.
    const now = Math.floor(store.clock.now().getTime() / 1000) * 1000;
    const blockedAt = new Date(now + 1000).toISOString(), postedAt = new Date(now + 2000).toISOString();
    vi.mocked(store.clock.now).mockReturnValue(new Date(now + 3000));
    board.editedAt = blockedAt;
    const comment = { id: 34, node_id: 'review-stop-comment', html_url: f.issueUrl + '#issuecomment-34',
        issue_url: `https://api.github.com/repos/${store.project.repository}/issues/${f.state.issue.number}`,
        user: { login: f.state.user }, author_association: 'OWNER', body: 'Exact saved Office review stop message',
        created_at: postedAt, updated_at: postedAt };
    f.state.issue.updated_at = postedAt;
    f.state.comments.push(comment);
    const block = store.getEffect(`harness:${job.id}:stopped-card:${previous.id}:block`)!;
    const blockKey = `stopped-card:${card.id}:block`, commentKey = `stopped-card:${card.id}:comment`;
    store.putEffect({ ...block, id: `harness:${job.id}:${blockKey}`, expectedState: { key: blockKey },
        createdAt: blockedAt, dispatchedAt: blockedAt, verifiedAt: blockedAt,
        receipt: { item: route.item, option: route.block, revision: JSON.stringify([`value-${route.item}`, blockedAt]) } });
    store.putEffect({ ...block, id: `harness:${job.id}:${commentKey}`, expectedState: { key: commentKey },
        operation: 'github-issue-comment', target: f.issueUrl, payload: { body: comment.body },
        createdAt: postedAt, dispatchedAt: postedAt, verifiedAt: postedAt, receipt: { id: comment.id, url: comment.html_url } });
    return { ...fixture, board };
}

export async function boardReview(change?: (result: StageResult) => void) {
    const { x, job, admit, effect } = await missed();
    const original = admit();
    await x.execute(original);
    const commit = '6'.repeat(40), path = resolve(x.f.artifactRoot(job), 'checks.log');
    writeFileSync(path, 'passed');
    x.work.mockImplementation(async () => {
        x.f.state.local.head = commit;
        return { ...job.steps.at(-1)!.result, commit, outcome: 'passed', evidence: [{ kind: 'checks', id: 'candidate', commit, path,
            environment: 'fixture', summary: 'passed', url: '', observedAt: x.store.clock.now().toISOString() }] };
    });
    await x.runStage();
    if (job.baseBoardPreflight?.acceptedHead !== commit) throw Error(job.detail);
    const saved = x.store.getEffect(effect.id)!;
    const receipt = { id: saved.id, action: saved.operation, target: saved.target, verified: false, uncertain: false, detail: 'Earlier board miss' };
    return { ...review(x.f, job, receipt, change), effect: saved, original };
}
