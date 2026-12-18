import { expect, vi } from 'vitest';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { executeRequest } from '../../../../server/scheduling/requests';
import { recoverBoardPreflights } from '../../../../server/it/board-preflight-recovery';
import { recoverAttempt } from '../../../../server/it/recovery-attempt';
import type { ITContext } from '../../../../server/it/context';
import type { Coordinator } from '../../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import type { HarnessRequest, StageResult, TicketJob, WorkTime } from '../../../../src/shared';
import { BASE, HEAD, fakeGitHub } from './fake-github';

const dispatch = '2026-12-01T16:35:53.620Z';
const observed = '2026-12-01T16:35:55Z';
const recorded = '2026-12-01T16:35:57Z';
export const stopped = '2026-12-01T16:36:06.059Z';
export const writerHeads = ['c', 'd', 'e', 'a'].map(letter => letter.repeat(40));

function historicalRuns(job: TicketJob) {
    const result = (commit: string, prId = 0): StageResult => ({
        outcome: 'passed', commit, branch: job.branch, worktree: job.worktree, prId,
        summary: 'Prior accepted work', blocker: '', findings: [], receipts: [], evidence: [],
        previewUrl: '', qaRunDir: '', paidRuns: 0,
    });
    job.steps.push({ stage: 'implement', result: result(writerHeads[0]) });
    const workers: WorkTime[] = [];
    for (const [i, input] of writerHeads.slice(0, -1).entries()) {
        const hour = 10 + i, at = `2026-11-30T${hour}:00:`;
        job.steps.push({ stage: 'update-base', result: result(writerHeads[i + 1]) },
            { stage: 'review', result: result(writerHeads[i + 1]) });
        (job.boardUpdates ??= []).push({ stage: 'update-base', head: input, project: 'project', item: 'issue-card',
            field: 'status', option: 'progress', target: 'In progress', at: `${at}00Z`, status: 'verified', detail: 'Verified history' });
        workers.push({ id: `former-writer-${i}`, claimId: `former-claim-${i}`, requestId: job.id, ticket: job.key, stage: 'github-update-base',
            role: 'developer', status: 'completed', provider: 'claude', startedAt: `${at}01Z`, endedAt: `${at}20Z` } as WorkTime);
    }
    const published = result(job.head, job.pr);
    published.evidence.push({ id: 'draft', kind: 'pr', commit: job.head, environment: 'Office harness', path: '',
        url: job.prUrl, summary: '', observedAt: '2026-11-30T13:00:00Z' });
    published.receipts.push({ id: 'draft-pr', action: 'github-pr-publish', target: job.prUrl, verified: true,
        uncertain: false, detail: `PR #${job.pr} head ${job.head} read back` });
    job.steps.push({ stage: 'draft', result: published }, { stage: 'prepare-pr', result: result(job.head, job.pr) });
    return workers;
}

export async function laterBoardPreflight(history?: (subject: string) => unknown[]) {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(dispatch));
    const f = fakeGitHub(5, { onDisk: true });
    let { store, engine } = f;
    store.state.coordination!.enabled = true;
    const initial = f.candidate({ stage: 'update-base', status: 'queued', pr: 156, existingPR: false, repairReason: 'conflicts',
        prUrl: `https://github.com/${store.project.repository}/pull/156`, repairCycle: {
            phase: 'verify', attempts: 3, owner: 'developer', findingAttempts: { F1: 3 }, pendingFindingIds: [],
            sourceStage: 'review', sourceHead: writerHeads[2],
        } });
    if (history) { delete initial.repairCycle; initial.admittedAssignees = ['JFusco']; }
    const prior = historicalRuns(initial);
    store.state.workLog!.push(...prior);
    const [issue] = f.state.cards, pr = { id: 'pr-card', kind: 'PullRequest', number: 156, status: 'review', editedAt: '2026-11-30T13:00:00Z' };
    issue.status = 'review';
    f.state.cards.push(pr);
    f.state.prs.push({ number: 156, html_url: initial.prUrl, state: 'open', body: 'Closes #5', draft: false, mergeable: false,
        head: { sha: HEAD, ref: initial.branch, repo: { full_name: store.project.repository } },
        base: { ref: 'main', sha: BASE, repo: { full_name: store.project.repository } }, merged_at: null });
    let failedOnce = false, lose = true, owner = 'clear';
    const changes = [{ __typename: 'ProjectV2ItemStatusChangedEvent', id: 'original-status-event', project: { id: 'project' },
        actor: { login: 'JFusco' }, previousStatus: 'In review', status: 'In progress', wasAutomated: false, createdAt: recorded }];
    const refresh = vi.fn(async () => ({})), sessionBridge = { refresh, firstCompleteAt: stopped, forProject: () => ({
        project: store.project.id, key: initial.key, complete: true, fresh: true, ownership: { status: owner, matches: [] }
    }) };
    let onMutation: ((item: string, option: string, before: boolean) => void) | undefined;
    let timelineIncomplete = false;
    let afterRead = (_query: string, _target: string) => {};
    let stale: 'verified' | 'unrelated' | 'contradiction' | undefined;
    const commands: Execute = async (program, args, options) => {
        const gql = program === 'gh' && args[1] === 'graphql' ? JSON.parse(options!.input!) : {};
        const query: string = gql.query || '';
        if (stale && program === 'gh' && args[1].endsWith('/compare/' + BASE + '...' + f.state.targetTip))
            return JSON.stringify({ status: 'ahead', behind_by: 0, ahead_by: 1, base_commit: { sha: BASE },
                merge_base_commit: { sha: stale === 'unrelated' ? HEAD : BASE } });
        if (stale && query.includes('baseRef{target{oid}}')) {
            const ref = { target: { oid: f.state.targetTip } }, repo = { nameWithOwner: store.project.repository };
            return JSON.stringify({ data: { repository: { ref, pullRequest: {
                number: initial.pr, url: initial.prUrl, state: 'OPEN', isDraft: false, headRefOid: HEAD, headRefName: initial.branch,
                baseRefOid: BASE, baseRefName: 'main', baseRef: ref, headRepository: repo, baseRepository: repo,
                mergeable: stale === 'contradiction' ? 'MERGEABLE' : 'CONFLICTING', mergeStateStatus: 'DIRTY',
            } } } });
        }
        if (query.includes('timelineItems')) {
            const field = query.includes('pullRequest(number:') ? 'pullRequest' : 'issue';
            const res = JSON.stringify({ data: { viewer: { login: 'JFusco' }, repository: { nameWithOwner: store.project.repository,
                [field]: { number: gql.variables.number, timelineItems: { nodes: history?.(field) ?? changes, pageInfo: { hasNextPage: timelineIncomplete } } },
            } } });
            afterRead(query, '');
            return res;
        }
        if (query.startsWith('mutation')) onMutation?.(gql.variables.item, gql.variables.option, true);
        const result = await f.execute(program, args, options);
        if (query.startsWith('mutation')) onMutation?.(gql.variables.item, gql.variables.option, false);
        if (lose && !failedOnce && query.startsWith('mutation') && gql.variables.item === issue.id) {
            failedOnce = true;
            if (history) issue.status = 'review';
            issue.editedAt = observed;
            vi.setSystemTime(new Date(stopped));
            throw new Error('HTTP 499 after provider applied board write');
        }
        afterRead(query, gql.variables?.item || args[1] || '');
        return result;
    };
    const coordinator = { execute: commands, sessionBridge } as unknown as Coordinator;
    const work = vi.fn(async (_role: string, _task: string): Promise<StageResult> => { throw new Error('Synthetic writer stop'); });
    const job = () => store.state.coordination!.jobs!.find(job => job.id === initial.id)!;
    const delivery = () => new GitHubDelivery(store, engine, commands, coordinator.sessionBridge);
    const runStage = async () => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: initial.id }, 'schedule', 'update-base')!;
        await withAssignment(claim, 'delivery', () => delivery().step(job()));
        store.finishClaim(claim.id, 'completed');
    };
    engine.agents.run = work as typeof engine.agents.run;
    await runStage();
    expect(job()).toMatchObject({ status: 'blocked', stop: { kind: 'uncertain-effect', at: stopped },
        detail: expect.stringContaining('HTTP 499') });
    expect(issue.status).toBe(history ? 'review' : 'progress');
    expect(work).not.toHaveBeenCalled();
    expect(f.state.mutations).toHaveLength(1);
    lose = false;
    function reopen() {
        ({ store, engine } = f.reopen());
        engine.agents.run = work as typeof engine.agents.run;
    }
    const observe = async (freeze?: ITContext['freeze']) => {
        const it = store.state.it ??= { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], recoveries: {}, services: [] };
        const context = { store, state: store.state, engine, it, freeze, current: new Set(), coordinator,
            offices: { sessions: sessionBridge }, now: new Date(), actions: [], followUps: [],
            activationBudget: () => undefined,
            recover: (...args: Parameters<ITContext['recover']>) => recoverAttempt(context, ...args),
        } as unknown as ITContext;
        await recoverBoardPreflights(context);
        store.save();
        return context;
    };
    const request = () => store.state.coordination!.requests!.at(-1)!;
    const execute = async (intent: HarnessRequest = request(), leaveRunning = false) => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: intent.id }, 'schedule', intent.action)!;
        await withAssignment(claim, 'delivery', () => executeRequest(store, engine, coordinator, intent));
        if (!leaveRunning) store.finishClaim(claim.id, 'completed');
        return claim.id;
    };
    const advanceTarget = () => { f.state.targetTip = 'f'.repeat(40); f.state.prs[0].base.sha = f.state.targetTip; };
    const laggingBase = (mode: NonNullable<typeof stale>) => {
        stale = mode;
        f.state.prs[0].mergeable_state = 'dirty';
        return f.state.targetTip = 'e'.repeat(40);
    };
    return { f, job, request, delivery, laggingBase, get store() { return store; }, get engine() { return engine; }, coordinator, sessionBridge, issue, pr, changes, prior, work, reopen, execute, observe, runStage, advanceTarget,
        onMutation: (fn: typeof onMutation) => { onMutation = fn; },
        timelineIncomplete: (value: boolean) => { timelineIncomplete = value; },
        owner: (value: string) => { owner = value; }, afterRead: (fn: typeof afterRead) => { afterRead = fn; }, refresh };
}
