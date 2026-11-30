import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { vi } from 'vitest';
import { Store } from '../../../../../server/store/store';
import type { ProjectPolicyInput } from '../../../../../server/office/project-policy-config';
import { projectById, PROJECT_POLICY_INPUTS } from '../../../../../server/office/projects';
import { Coordinator, coordination } from '../../../../../server/scheduling/coordination';
import { Engine } from '../../../../../server/scheduling/engine';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { dashboardBindings } from '../../../../../server/delivery/intake/dependency-bots/dashboard-identity';
import { executeRequest } from '../../../../../server/scheduling/requests';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import type { EffectIntent, HarnessRequest, TicketJob, WorkTime } from '../../../../../src/shared';

export function fixture(stoppedCard: boolean) {
    const root = mkdtempSync(join(tmpdir(), 'dashboard-retirement-')), db = join(root, 'store.sqlite');
    const binding = dashboardBindings[stoppedCard ? 0 : 1], repository = binding.repository;
    const project = { ...projectById('cms-field-vocabulary'), id: repository.split('/')[1], repo: join(root, 'primary'), repository };
    const key = 'GH-' + binding.number, id = randomUUID(), stop = randomUUID(), base = 'a'.repeat(40);
    const hold = 'This exact informational dashboard is held.', at = '2026-11-30T13:59:45Z';
    const inputs = PROJECT_POLICY_INPUTS as Map<string, ProjectPolicyInput>;
    const policy = inputs.get(project.id), setHold = (reason: string) =>
        inputs.set(project.id, { handsOff: true, holds: { [key]: reason } });
    setHold(hold);
    const user = { login: 'pin-courier[bot]', type: 'Bot', id: 351979519, node_id: 'BOT_kgDOFPrH_w' };
    const issue = { number: binding.number, node_id: binding.issueNode, html_url: 'https://github.com/' + repository + '/issues/' + binding.number,
        repository_url: 'https://api.github.com/repos/' + repository, state: 'open', user, title: 'Dashboard', body: '- [ ] approval', assignees: [{ login: 'Joe', type: 'User' }] };
    const live = { option: 'block', at, remoteBranch: '', dirty: '', owner: 'clear', fenced: false };
    const execute = vi.fn(async (program: string, args: string[], options?: { input?: string; readOnly?: boolean }) => {
        if (!options?.readOnly) throw new Error('Unexpected external write');
        if (program === 'git') {
            if (args[0] === 'remote') return 'https://github.com/' + repository;
            if (args[0] === 'branch') return 'codex/dashboard';
            if (args[0] === 'status') return live.dirty;
            if (args[0] === 'rev-parse') return base;
            if (args[0] === 'ls-remote') return base + '\trefs/heads/main\n' + live.remoteBranch;
        }
        if (program === 'gh' && args[0] === 'pr' && args[1] === 'list') return '[]';
        if (args[1] === 'repos/' + repository) return JSON.stringify({ full_name: repository, node_id: binding.repositoryNode });
        if (args[1] === 'repos/' + repository + '/issues/' + binding.number) return JSON.stringify(issue);
        if (args[1] === 'graphql') {
            const { query } = JSON.parse(options!.input!);
            if (query.includes('mutation')) throw new Error('Unexpected board write');
            const pageInfo = { hasNextPage: false };
            const data = query.includes('projectV2(number:') ? { user: { projectV2: { id: 'project', fields: { pageInfo, nodes: [{ id: 'field',
                name: 'Status', options: [{ id: 'backlog', name: 'Backlog' }, { id: 'active', name: 'In progress' }, { id: 'block', name: 'Block' }] }] } } } } :
                query.includes('items(first:') ? { node: { items: { pageInfo, nodes: [{ id: 'item', content: { __typename: 'Issue', number: binding.number, repository: { nameWithOwner: repository } } }] } } } :
                { node: { id: 'item', fieldValues: { pageInfo, nodes: [{ id: 'value', field: { id: 'field' }, optionId: live.option, updatedAt: live.at }] } } };
            return JSON.stringify({ data });
        }
        throw new Error('Unexpected provider read: ' + args.join(' '));
    });
    let store: Store, c: Coordinator, delivery: GitHubDelivery;
    function open() {
        store = new Store(db, project, root); const engine = new Engine(store);
        c = new Coordinator(store, engine, execute as any);
        c.deploymentFenced = () => live.fenced;
        c.sessionBridge = { refresh: async () => {}, forProject: () => ({ complete: true, fresh: true, ownership: { status: live.owner } }) } as any;
        delivery = new GitHubDelivery(store, engine, execute as any);
    }
    open();
    store!.state.paused = false;
    store!.state.coordination = { ...coordination(), enabled: true };
    const route = { project: 'project', field: 'field', item: 'item' }, worktree = join(root, 'checkout'), branch = 'codex/dashboard';
    const first = { ...route, stage: 'implement', status: 'verified', head: '', target: 'In progress', option: 'active', at };
    const job = { key, id, detail: 'Dashboard requires a maintainer decision', requestedAt: at, status: 'blocked', stage: 'implement', automaticStatus: 'Backlog', admission: { kind: 'pickup', projectId: project.id, jobId: id, key },
        admittedAssignees: ['Joe'], head: '', candidateBase: base, pr: 0, branch, worktree, steps: [{ stage: 'implement', result: {
            commit: base, branch, worktree, outcome: 'blocked', receipts: [], prId: 0, findings: [{ id: 'keep' }] } }],
        boardUpdates: stoppedCard ? [first] : [first, { ...first, option: 'block', target: 'Block' }],
        ...(stoppedCard ? { stoppedCard: { id: stop, phase: 'commented', stage: 'implement', repository, route: { ...route, source: 'active', block: 'block' } } } :
            { parked: { at, stage: 'implement', reason: 'Pending maintainer selection', published: true } }) } as unknown as TicketJob;
    store!.state.coordination.jobs = [job];
    const workerClaim = store!.claimWork({ projectId: project.id, kind: 'delivery', id }, 'scheduler', 'implement', 'delivery')!;
    store!.finishClaim(workerClaim.id, 'completed');
    store!.state.workLog = [{ id: 'worker', ticket: key, requestId: id, claimId: workerClaim.id, role: 'developer', lane: 'delivery',
        provider: 'codex', sessionId: 'worker', stage: 'github-implement', status: 'blocked', executionStatus: 'completed', endedAt: at }] as WorkTime[];
    const dir = join(root, 'sessions', 'worker'), raw = JSON.stringify({ result: job.steps[0].result });
    mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, 'result.json'), raw);
    writeFileSync(join(dir, 'execution-completion.json'), JSON.stringify({ session: 'worker', workerId: 'worker', provider: 'codex',
        resultSha256: createHash('sha256').update(raw).digest('hex') }));
    function putEffect(overrides: Partial<EffectIntent> = {}) {
        const e = { id: 'harness:' + id + ':stopped-card:' + stop + ':block', work: { projectId: project.id, kind: 'delivery', id }, attemptId: id,
            operation: 'github-project-status', target: 'project:item', status: 'verified', payload: { ...route, option: 'block' },
            receipt: { item: 'item', option: 'block', revision: JSON.stringify(['value', at]) }, dispatchedAt: at, ...overrides } as EffectIntent;
        store.putEffect(e);
        return e.id;
    }
    if (stoppedCard) putEffect();
    const commentKey = stoppedCard ? 'stopped-card:' + stop + ':comment' : 'park-comment:1';
    putEffect({ id: 'harness:' + id + ':' + commentKey, operation: 'github-issue-comment', target: issue.html_url,
        receipt: { id: 100, url: issue.html_url + '#issuecomment-100' } });
    store!.save();
    const run = async (r: HarnessRequest) => {
        const claim = store.claimWork({ projectId: project.id, kind: 'reconciliation', id: r.id }, 'scheduler', r.action, 'delivery')!;
        try { await withAssignment(claim, 'delivery', () => executeRequest(store, c.engine, c, r)); }
        finally { store.finishClaim(claim.id, 'completed'); }
    };
    return { get store() { return store; }, get c() { return c; }, get delivery() { return delivery; },
        get job() { return delivery.jobs.find(row => row.id === id)!; }, key, id, hold, setHold, live, issue, execute, putEffect, run,
        restart() { store.save(); store.db.close(); open(); }, close() { store.db.close(); rmSync(root, { recursive: true, force: true });
            if (policy) inputs.set(project.id, policy); else inputs.delete(project.id); } };
}
