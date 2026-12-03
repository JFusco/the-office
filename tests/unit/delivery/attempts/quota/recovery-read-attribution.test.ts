import { afterEach, expect, test, vi } from 'vitest';
import type { EffectIntent } from '../../../../../src/shared';
import { currentGitHubSource, type Runner } from '../../../../../server/github/call-scope';
import { GitHubCalls } from '../../../../../server/github/github-calls';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import { QuotaRouting } from '../../../../../server/workers/quota/routing';
import { QuotaObservations } from '../../../../../server/workers/quota/observations';
import { cleanupFakes, fakeGitHub, REPOSITORY } from '../../support/fake-github';
import { salvageGit } from '../../support/salvage-git';
import { refusedWriter } from './refused-writer';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });
const LIST = 'repos/' + REPOSITORY + '/pulls?state=open&per_page=100';
const START = Date.parse('2026-12-03T12:00:00Z');
type RecoveryCase = 'adopt' | 'salvage' | 'alias' | 'two-effects' | 'effect-race';
type Origin = 'timer' | 'coalesced' | 'manual' | 'held' | 'it' | 'wrong-claim' | 'wrong-project' | 'direct';

async function run(scenario: RecoveryCase, enabled: boolean, origin: Origin = 'timer') {
    const f = fakeGitHub(5, { onDisk: true });
    const { store, engine } = f, project = store.project.id;
    let now = START;
    store.clock = { now: () => new Date(now), monotonic: () => now };
    const { job, work, link } = refusedWriter(f);
    const native = scenario === 'salvage' ? undefined : link();
    const effects: EffectIntent[] = [];
    const addEffect = (id: string) => {
        const effect: EffectIntent = {
            id, work: { projectId: project, kind: 'delivery', id: 'unrelated-work' }, attemptId: 'unrelated-attempt',
            operation: 'github-pr-create', target: native!.html_url, authorization: 'office-harness', payload: {}, expectedState: {},
            status: 'uncertain', createdAt: work.startedAt, dispatchedAt: work.startedAt, verifiedAt: '', receipt: null, error: 'lost response', elapsedMs: null,
        };
        store.putEffect(effect);
        effects.push(effect);
    };
    if (scenario === 'alias' || scenario === 'two-effects') addEffect('earlier-original');
    if (scenario === 'two-effects') addEffect('later-original');

    const prior = LOCAL_BINDINGS.delivery;
    const salvage = salvageGit({ head: job.head!, branch: job.branch! });
    if (scenario === 'salvage') {
        LOCAL_BINDINGS.delivery = { ...LOCAL_BINDINGS.delivery, quotaRoutes: [
            { role: 'developer', provider: 'codex', model: 'gpt-6-astra', effort: 'high', stage: 'implement' },
        ] };
        const observations = new QuotaObservations(store.db);
        observations.record(work.quotaRefusal!);
        engine.agents.quota = new QuotaRouting(observations, async () => ({ key: work.quotaRefusal!.account, projects: f.root }));
    }
    const calls: string[] = [];
    let recoveryLists = 0;
    const execute: Runner = async (program, args, options) => {
        if (program === 'gh') {
            const source = currentGitHubSource();
            calls.push(source + ':' + args.join(' '));
            options?.onSpawn?.(1234);
            if (args[0] === 'api' && args[1] === LIST) {
                expect(options?.readOnly).toBe(true);
                if (source === 'pr-observation') {
                    recoveryLists++;
                    if (scenario === 'effect-race' && recoveryLists === 2) addEffect('arrived-during-verification');
                    if (scenario === 'two-effects' && recoveryLists === 3) return '[[],{}]';
                    if ((scenario === 'alias' || scenario === 'two-effects') && recoveryLists > 1)
                        return JSON.stringify([[{ number: 777, head: { ref: job.branch } }]]);
                }
                return JSON.stringify([f.state.prs.filter(pr => pr.state === 'open')]);
            }
            if (args[0] === 'api' && /issues\?state=open|dependabot\/alerts\?/.test(args[1] ?? '')) return '[[]]';
            return f.execute(program, args, options);
        }
        if (scenario === 'salvage' && program === 'codex') {
            if (args[0] === 'login') return 'Logged in';
            if (args[0] === 'mcp') return '[]';
            throw new Error('Unexpected model execution');
        }
        if (scenario === 'salvage' && program === 'git') return salvage.answer(program, args) ?? f.execute(program, args, options);
        return f.execute(program, args, options);
    };
    engine.agents.run = async () => { throw new Error('Unexpected model dispatch'); };
    const github = new GitHubCalls(execute, 'isolated', () => now, undefined, enabled ? project : undefined);
    const timing = github.registerPollTimings(project, () => now);
    const coordinator = new Coordinator(store, engine, github.run, timing, undefined, github.recoveryReads);
    coordinator.activate(new Date(START));
    coordinator.readAssignments = async () => [];
    const due = START + 100;
    coordinator.state.listener.nextCheckAt = new Date(due).toISOString();
    if (origin === 'coalesced') enqueueRequest(store, 'poll');
    now = due;
    if (!['manual', 'direct'].includes(origin)) await coordinator.tick(new Date(now));
    if (origin === 'held') {
        vi.spyOn(engine.quota, 'hold').mockReturnValue({ until: new Date(now + 1000).toISOString() });
    }
    try {
        if (origin === 'direct') await coordinator.poll();
        else {
            const request = enqueueRequest(store, 'poll');
            if (origin === 'it') store.state.it = { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], services: [],
                recoveries: { 'assignment-listener': { requestId: request.id, attempts: 1, nextAt: '', status: 'retrying', detail: 'fixture' } } };
            const claim = store.claimWork({ kind: 'reconciliation', projectId: project,
                id: origin === 'wrong-claim' ? 'other' : request.id }, 'fixture poll', 'poll', 'operations')!;
            const assignment = origin === 'wrong-project' ? { ...claim, work: { ...claim.work, projectId: 'other' } } : claim;
            await withAssignment(assignment, 'operations', () => executeRequest(store, engine, coordinator, request));
        }
    } finally {
        if (scenario === 'salvage') {
            if (prior) LOCAL_BINDINGS.delivery = prior;
            else delete LOCAL_BINDINGS.delivery;
        }
    }
    if (origin !== 'held') expect(coordinator.state.listener.error).toBe('');
    expect(f.state.mutations).toEqual([]);
    for (const effect of effects) expect(store.getEffect(effect.id)).toEqual(effect);
    const report = github.report(), attribution = 'recoveryReadAttribution' in report ? report.recoveryReadAttribution : undefined;
    return { attribution, calls, state: { status: job.status, stage: job.stage, pr: job.pr, adoption: job.quotaAdoption?.pr,
        restarts: job.writerRestarts?.map(restart => restart.stage), wait: job.writerRestartReadError,
        events: store.state.events.filter(event => ['writer-restarted', 'quota-pr-adopted'].includes(event.kind)).map(event => event.kind) },
        timing: report.pollTimings[0]?.polls[0], effects: effects.map(effect => effect.id),
        salvage: salvage.git.writes.filter(call => !call.startsWith('cat-file')) };
}

test.each(['adopt', 'salvage', 'alias', 'two-effects', 'effect-race'] as const)(
    'the normal poll attributes %s while preserving the decisions, call order and original Effects', async scenario => {
        const enabled = await run(scenario, true), disabled = await run(scenario, false);
        expect(disabled.attribution).toBeUndefined();
        expect(enabled.calls).toEqual(disabled.calls);
        expect(enabled.state).toEqual(disabled.state);
        expect(enabled.effects).toEqual(disabled.effects);
        expect(enabled.salvage).toEqual(disabled.salvage);
        const expected = { firstLook: { logical: { accepted: 1 } }, preAdoption: { logical: { accepted: Number(['adopt', 'effect-race'].includes(scenario)) } },
            postSalvage: { logical: { accepted: Number(scenario === 'salvage') } },
            originalPrCreateEffect: { logical: { accepted: Number(['alias', 'two-effects'].includes(scenario)), rejected: Number(scenario === 'two-effects') } },
        };
        expect(enabled.attribution).toMatchObject({ hourly: expected, polls: [{ outcome: 'completed', purposes: expected }] });
        if (scenario === 'adopt') expect(enabled.state).toMatchObject({ stage: 'prepare-pr', adoption: 200, pr: 200 });
        else if (scenario === 'salvage') expect(enabled.state).toMatchObject({ status: 'queued', restarts: ['implement'] });
        else expect(enabled.state).toMatchObject({ status: 'blocked', pr: 0, adoption: undefined });
        if (scenario === 'alias' || scenario === 'two-effects') expect(enabled.state.wait).toContain('Branch pull request observed.');
    });

test.each(['coalesced', 'manual', 'held', 'it', 'wrong-claim', 'wrong-project', 'direct'] as const)(
    'only an exact consumed timer registration admits attribution for %s', async origin => {
        const result = await run('adopt', true, origin);
        if (origin === 'coalesced') {
            expect(result.timing?.dueAt).toBeNull();
            expect(result.attribution).toMatchObject({ polls: [{ purposes: { firstLook: { logical: { accepted: 1 } } } }] });
        } else expect(result.attribution).toMatchObject({ polls: [], hourly: { firstLook: { physical: { invocations: 0 } } } });
    });
