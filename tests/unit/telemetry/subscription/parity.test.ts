import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { Store } from '../../../../server/store/store';
import { Effects } from '../../../../server/store/effects';
import { projectById } from '../../../../server/office/projects';
import { decideTechnicalReview } from '../../../../server/delivery/pipeline/technical-review/decide-review';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { WorkerRuntime } from '../../../../server/workers/worker-runtime';
import { codexArguments } from '../../../../server/workers/codex';
import { codexNotifyArguments } from '../../../../server/workers/codex-notify';
import { CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL } from '../../../../server/telemetry/model-routes';
import { childEnvironment } from '../../../../server/workers/child-environment';
import { observeLaunch, rehearsalEnvironment, type Boundary } from '../../../../server/telemetry/subscription/boundary';
import { subscriptionReport } from '../../../../server/telemetry/subscription/report';
import { LifecycleDiagnostic } from '../../../../server/workers/lifecycle/contract';
import { rehearsal, replayTime } from '../../../../scripts/model-launches/rehearsal';
import { reviewFixture } from '../../delivery/recovery/technical-review/fixture';

afterEach(() => { vi.unstubAllEnvs(); vi.useRealTimers(); });

async function run(reporting: boolean) {
    const root = mkdtempSync(join(tmpdir(), 'office-parity-')), repo = join(root, 'fixture');
    mkdirSync(repo);
    vi.stubEnv('PATH', root);
    const store = new Store(':memory:', { ...projectById('cms-field-vocabulary'), repo }, root,
        { now: () => new Date(replayTime), monotonic: () => 100 });
    try {
        const ref = { kind: 'conversation' as const, projectId: store.project.id, id: 'request' };
        const stage = 'conversation-readback', claim = store.claimWork(ref, 'scheduler', stage)!;
        const commands: unknown[] = [], writes: string[] = [], facts: Boundary[] = [];
        const route = { model: CODEX_DEFAULT_MODEL, effort: CODEX_DEFAULT_EFFORT };
        const runtime = new WorkerRuntime(store, async (program, args, options) => {
            const id = store.state.workLog!.at(-1)!.id;
            const schema = join(root, 'sessions', id, 'schema.json');
            const selected = [...codexArguments(schema, repo, true, route), ...codexNotifyArguments('codex'), '-'];
            const hook = reporting ? observeLaunch({ ...route, provider: 'codex', root, args: selected },
                result => facts.push(result), options?.checkLaunch) : options?.checkLaunch;
            const env = childEnvironment({}, rehearsalEnvironment(root));
            hook?.(join(root, program), args, options?.cwd, env, options?.stdoutPath, options?.stdoutLimit);
            commands.push({ program, args, cwd: options?.cwd, input: options?.input, env, readOnly: options?.readOnly });
            options?.onLifecycle?.(LifecycleDiagnostic.parse(rehearsal('codex').diagnostic));
            return JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: '{"ok":true}' } });
        });
        const answer = await withAssignment(claim, 'delivery', () => runtime.run('pm', 'PrivatePrompt',
            z.strictObject({ ok: z.boolean() }), { stage, requestId: ref.id, readOnly: true }));
        const work = store.state.workLog!.at(-1)!;
        const artifact = (name: string) => JSON.parse(readFileSync(join(root, 'sessions', work.id, name + '.json'), 'utf8'));
        if (reporting) {
            const report = subscriptionReport({ work, policy: artifact('launch-policy'), settings: artifact('model-settings'),
                diagnostic: artifact('process-lifecycle') }, replayTime);
            expect(report).toMatchObject({ provider: 'codex', profile: 'reader', requestedModel: route.model,
                observedModel: null, eligibility: 'unknown', authorized: false });
            expect(JSON.stringify(report)).not.toContain('PrivatePrompt');
            expect(facts).toMatchObject([{ matches: true, toolFreeReference: false }]);
        }
        // A real persisted intent and an injected remote. Count what was actually dispatched.
        await new Effects(store).execute({ id: 'reply', work: ref, attemptId: work.id, operation: 'reply', target: 'fake',
            authorization: 'fixture', payload: answer, expectedState: {}, preflight: async () => {},
            dispatch: async result => { writes.push(JSON.stringify(result)); return 1; }, verify: async count => count === writes.length });
        store.finishClaim(claim.id, 'completed');
        expect(work.claimId).toBe(claim.id);
        expect(writes).toEqual(['{"ok":true}']);
        expect(commands).toHaveLength(1);
        const normalized = JSON.stringify({ commands, answer, writes, effect: store.getEffect('reply'), claims: store.activeClaims(),
            owner: work.claimId, status: work.status, cost: work.accounting?.cost, events: store.state.events.map(e => e.kind) })
            .replaceAll(root, '<root>').replaceAll(work.id, '<worker>').replaceAll(claim.id, '<claim>');
        return JSON.parse(normalized);
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
}

test('reporting on and off preserve the request, prompt, claim, transitions, estimate and external effect', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(replayTime);
    const off = await run(false);
    expect(off.cost).toMatchObject({ completeness: 'unpriced', microUsd: null });
    expect(off.commands[0].input).toContain('PrivatePrompt');
    expect(off).toMatchObject({ status: 'completed', claims: [], effect: { status: 'verified' } });
    expect(await run(true)).toEqual(off);
});

test('reporting on and off preserve the technical review job transition and external writes', async () => {
    async function decide(reporting: boolean) {
        const fixture = await reviewFixture({ live: true, change: result => { result.resolution = null; } });
        try {
            const { store, job, delivery, reviewClaim, attempt, completion, negative, remote } = fixture;
            expect(job).toMatchObject({ stage: 'review', status: 'working' });
            if (reporting) {
                const work = store.state.workLog!.find(row => row.id === attempt)!;
                expect(work).toMatchObject({ requestId: job.id, claimId: reviewClaim.id });
                const policy = { version: 1, workerId: attempt, stage: work.stage, at: work.startedAt, program: work.provider,
                    profile: { name: 'reader', readOnly: true }, effective: { readOnly: true, terminateStragglers: true } };
                expect(subscriptionReport({ work, policy }, replayTime)).toMatchObject({
                    provider: 'codex', profile: 'reader', eligibility: 'unknown', authorized: false,
                });
            }
            const decision = await withAssignment(reviewClaim, 'delivery', () => decideTechnicalReview(delivery, job, {
                attempt, claim: reviewClaim, completion, result: negative, previousWorkers: new Set(),
            }));
            expect(decision).toMatchObject({ disposition: 'declined', reason: 'review-verdict-declined',
                transition: { from: 'review', to: 'review', status: 'blocked' } });
            expect(job).toMatchObject({ stage: 'review', status: 'blocked', pr: 0 });
            expect(remote.writes).toBe(0);
            expect(remote.comments).toHaveLength(0);
            return { decision, stage: job.stage, status: job.status, writes: remote.writes, comments: remote.comments.length };
        } finally {
            fixture.close();
        }
    }

    const off = await decide(false);
    expect(await decide(true)).toEqual(off);
});
