import { mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { workerActivity } from '../../../../server/workers/activity';
import { GitHubMonitor } from '../../../../server/github/github';
import { expect, vi } from 'vitest';
import { projectById } from '../../../../server/office/projects';
import { Store } from '../../../../server/store/store';
import { coordination, Coordinator } from '../../../../server/scheduling/coordination';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { BASE, CREATED, fakeGitHub } from './fake-github';
import type { Prerequisite, StageResult, WorkTime } from '../../../../src/shared';

export const dependency = (projectId: string, id: string): Prerequisite => ({
    target: { kind: 'issue', projectId, id }, condition: 'issue-closed', evidence: 'Upstream issue', observedAt: '2026-12-01T01:00:00Z',
});

export function refusalFixture() {
    const f = fakeGitHub(5, { onDisk: true });
    const project = f.store.project.id, previous = dependency(project, '77'), proposed = dependency('brain', '376');
    const upstream = new Store(':memory:', projectById('brain'), f.root);
    upstream.state.coordination = coordination();
    const job = f.candidate({ stage: 'implement', head: '', automaticStatus: 'Backlog', admittedAssignees: ['JFusco'],
        prerequisites: [previous], approach: { plan: 'none', review: 'full', validation: 'browser', checks: ['pnpm test'], reason: 'Independent checks required' } });
    mkdirSync(resolve(job.worktree, '.git'));
    f.state.local.head = BASE;
    f.state.cards[0].status = 'backlog';
    const raw: StageResult = { outcome: 'blocked', blocker: 'Source evidence is missing.', summary: 'Could not finish verification.',
        commit: BASE, worktree: job.worktree, branch: job.branch, prId: 0, receipts: [], paidRuns: 0, previewUrl: '', qaRunDir: '',
        findings: [{ id: 'source', status: 'open', summary: 'Missing evidence', actual: 'Absent', expected: 'Reviewed source', attempts: 1 }],
        evidence: [{ id: 'source-file', kind: 'checks', path: f.root + '/checks', commit: BASE, summary: 'Writer diagnostics', environment: 'fixture', url: '', observedAt: previous.observedAt }],
        resolution: { kind: 'provider-wait', findingIds: ['source'], evidenceIds: ['source-file'] }, prerequisites: [proposed],
        approach: { ...job.approach!, review: 'none', validation: 'developer-checks', reason: 'No implementation to review' } };
    let runtime = { store: f.store, engine: f.engine, delivery: f.delivery }, current = job;
    const stores = () => new Map([[runtime.store.project.id, runtime.store], [upstream.project.id, upstream]]);
    let workers = 1, count = 0;
    const run = vi.fn(async () => {
        const at = runtime.store.clock.now().toISOString();
        for (let i = 0; i < workers; i++) {
            const id = 'writer-' + (++count);
            const worker: WorkTime = { id, claimId: currentAssignment()!.claim.id, role: 'developer', task: workerActivity('developer', 'github-implement', runtime.store.project.name, current.key), ticket: current.key,
                lane: 'delivery', stage: 'github-implement', requestId: current.id, provider: 'claude', model: 'fixture', effort: 'high',
                sessionId: id, status: 'blocked', executionStatus: 'completed', startedAt: at, lastHeartbeatAt: at, endedAt: at, reportedAt: at,
                elapsedMs: 1, queuedMs: 0, inputTokens: 0, outputTokens: 0, durationUncertain: false };
            const dir = resolve(runtime.store.dataRoot, 'sessions', id);
            mkdirSync(dir, { recursive: true });
            const original = JSON.stringify({ session: id, provider: worker.provider, result: raw });
            writeFileSync(resolve(dir, 'result.json'), original);
            writeFileSync(resolve(dir, 'assignment.json'), JSON.stringify({ id, role: worker.role, lane: worker.lane, stage: worker.stage,
                claimId: worker.claimId, work: currentAssignment()!.claim.work, scope: { worktree: current.worktree } }));
            writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: id, session: id, provider: worker.provider,
                resultSha256: createHash('sha256').update(original).digest('hex') }));
            (runtime.store.state.workLog ??= []).push(worker);
        }
        return structuredClone(raw);
    });
    runtime.engine.agents.run = run as typeof runtime.engine.agents.run;
    function reopen() {
        runtime = f.reopen();
        runtime.engine.agents.run = run as typeof runtime.engine.agents.run;
        current = runtime.delivery.jobs.find(j => j.id === job.id)!;
    }
    function boardPage() {
        const { store } = runtime;
        return {
            id: 'project', title: 'Synthetic project', url: store.project.githubProject!.url,
            fields: { nodes: [{ id: 'status', name: 'Status', options: structuredClone(f.state.lanes) }], pageInfo: { hasNextPage: false } },
            items: { nodes: f.state.cards.filter(card => card.kind === 'Issue').map(card => {
                const name = f.state.lanes.find(lane => lane.id === card.status)!.name;
                return { id: card.id, content: { number: card.number, title: 'Fixture', state: 'OPEN', url: f.issueUrl,
                    repository: { nameWithOwner: store.project.repository } }, fieldValues: { nodes: [{ id: 'value-' + card.id,
                    updatedAt: card.editedAt || CREATED, optionId: card.status, name, field: { id: 'status', name: 'Status' } }],
                    pageInfo: { hasNextPage: false } } };
            }), pageInfo: { hasNextPage: false } },
        };
    }
    async function poll(edit?: (page: ReturnType<typeof boardPage>) => void, afterBoardRead?: () => void) {
        const page = boardPage();
        edit?.(page);
        const monitor = new GitHubMonitor(runtime.store, async (_program, args) => {
            expect(args.find(arg => arg.startsWith('query='))).toContain('updatedAt optionId');
            return JSON.stringify({ data: { user: { projectV2: page } } });
        });
        runtime.engine.github.board = async (...args) => {
            const board = await monitor.board(...args);
            afterBoardRead?.();
            return board;
        };
        const coordinator = new Coordinator(runtime.store, runtime.engine, async (program, args, options) => {
            if (args[1]?.includes('/issues?state=open')) return JSON.stringify([[f.state.issue]]);
            return runtime.delivery.execute(program, args, options);
        });
        coordinator.dependencyStores = stores;
        runtime.store.state.coordination!.enabled = true;
        await coordinator.poll(runtime.store.clock.now());
        return runtime.store.state.coordination!.listener;
    }
    function closed(dep: Prerequisite) {
        const target = stores().get(dep.target.projectId)!;
        (target.state.coordination!.dependencyObservations ??= []).push({
            target: dep.target, condition: dep.condition, exists: true, complete: true, version: 'v1',
            githubIssue: true, error: '', observedAt: runtime.store.clock.now().toISOString(),
        });
    }
    closed(previous);
    async function perform(pump = false) {
        if (pump) {
            const coordinator = new Coordinator(runtime.store, runtime.engine, runtime.delivery.execute);
            coordinator.dependencyStores = stores;
            await claimedDelivery(runtime.store, current, () => coordinator.pump(current.id), false);
        } else await claimedDelivery(runtime.store, current, () => runtime.delivery.step(current, stores));
        expect(current.stage).toBe('implement');
    }
    return { f, previous, proposed, raw, upstream, stores, run, perform, poll, closed, reopen, workers: (n: number) => { workers = n; },
        get job() { return current; }, get store() { return runtime.store; }, get delivery() { return runtime.delivery; } };
}
