import { readFileSync } from 'node:fs';
import { expect, test, vi } from 'vitest';
import { commandFeature, createFeature } from '../../../../server/features/commands';
import { artifactPath } from '../../../../server/features/documents';
import { featureGate } from '../../../../server/features/enrollment-gate';
import { captureRequest, requestCapture, saveCaptureRequest } from '../../../../server/features/handoff/capture-store';
import { openAssessment, saveAssessment } from '../../../../server/features/handoff/disposition-store';
import { enrollFromAssessment } from '../../../../server/features/handoff/enroll-from-assessment';
import { blankEvidence } from '../../../../server/features/handoff/evidence-contract';
import { storeEvidence } from '../../../../server/features/handoff/evidence-artifacts';
import { observeAssessmentAssignments } from '../../../../server/features/handoff/observe-assignments';
import { scheduledCaptures } from '../../../../server/features/handoff/scheduled-captures';
import { assertFeaturePlanningConfig } from '../../../../server/features/progression/policy';
import { draftInputDigest } from '../../../../server/features/progression/private-draft';
import { recoveryPreconditions } from '../../../../server/features/questions/harness-question';
import { pendingQuestions } from '../../../../server/features/questions/pending-questions';
import { beginReader, acceptReader } from '../../../../server/features/reader-attempts';
import { recoverFeatures } from '../../../../server/features/recovery';
import { scheduledFeatures } from '../../../../server/features/scheduled-features';
import { FeatureWorkflow } from '../../../../server/features/workflow';
import { FEATURE_PLANNING, HOLDS } from '../../../../server/office/config';
import { officeCapacity } from '../../../../server/office/projects';
import { Scheduler } from '../../../../server/scheduling/scheduler';
import type { OfficeEntry } from '../../../../server/scheduling/scheduled-work';
import type { WorkerRuntime } from '../../../../server/workers/worker-runtime';
import { fixture } from '../test-store';
import { handoffFixture } from '../handoff/fixture';
import { savedState } from '../../store/saved-state-fixture';

const ready = { summary: 'Settled', brief: 'Preserve saved edits.', questions: [], ready: true };
const draft = { summary: 'Draft', markdown: '# Check the editor\nKeep unsaved changes.', scope: ['editor.ts'], questions: [] };
const key = 'GH-17';

function planning(openQuestions: string[] = []) {
    const f = handoffFixture(), { store } = f;
    const policy = { progression: 'private-draft' as const, assessment: { enabled: true } };
    FEATURE_PLANNING.brain = policy;
    assertFeaturePlanningConfig(FEATURE_PLANNING);
    store.state.coordination!.listener.assigned = [{ key, status: 'OPEN', pickupStatus: 'Ready', updated: 'v1' } as any];
    const episode = openAssessment(store, key, 'v1', true);
    const evidence = blankEvidence('brain', key, 'github', store.project.repository);
    evidence.coverage = { issue: { state: 'complete' }, comments: { state: 'complete' }, children: { state: 'complete' } };
    episode.evidence = storeEvidence(store, evidence);
    episode.result = { disposition: 'planning', rationale: 'Improve the editor', requirements: ['Keep edits'], acceptanceCriteria: [], settledDecisions: [], openQuestions, imageObservations: [] };
    saveAssessment(store, episode);
    const target = 'assessment:' + episode.id;
    const capture = requestCapture(store, target, key, 'observation', 'v1');
    saveCaptureRequest(store, { ...capture, status: 'complete', completedAt: episode.evidence.capturedAt });
    const feature = enrollFromAssessment(store, episode.id, episode.generation, { status: 'clear', reason: '' }, 'Editor')!;
    feature.baseline = { repository: store.project.repository, path: f.root, ref: 'main', sha: 'base', files: {}, scope: [] };

    const run = vi.fn(async (role: string, _prompt: string, _schema: unknown, _options: unknown): Promise<unknown> => role === 'analyst' ? ready : draft);
    const execute = vi.fn(async () => { throw new Error('Unexpected command'); });
    const publisher = vi.fn(() => { throw new Error('Unexpected publisher'); });
    const workflow = new FeatureWorkflow(store, { run, active: new Map() } as unknown as WorkerRuntime, execute, publisher);
    const scheduler = new Scheduler(officeCapacity(), store.clock);
    const work = () => scheduledFeatures({ store, engine: { features: workflow } } as OfficeEntry).find(item => item.work.id === feature.id)!;
    const pump = () => scheduler.pump([{ store, items: [work()] }]);
    return { ...f, feature, policy, target, evidence, run, execute, publisher, work, workflow, pump };
}

function recapture(f: ReturnType<typeof planning>, capture: Parameters<typeof scheduledCaptures>[1]) {
    const work = scheduledCaptures({ store: f.store } as OfficeEntry, capture)
        .find(item => item.work.id === 'evidence-capture:' + f.target)!;
    expect(work.claimEligible!()).toBe(true);
    return work.execute();
}

function changeProviderVersion(f: ReturnType<typeof planning>, version = 'v2') {
    f.advance(1000);
    const assigned = f.store.state.coordination!.listener.assigned;
    assigned[0].updated = version;
    observeAssessmentAssignments(f.store, assigned, { enabled: true, status: 'Ready' });
    expect(captureRequest(f.store, f.target)).toMatchObject({ status: 'queued', providerVersion: version });
}

async function exhaustCapture(f: ReturnType<typeof planning>) {
    const fail = vi.fn(async () => { throw new Error('Capture service unavailable'); });
    for (const delay of [0, 30_000, 120_000]) {
        f.advance(delay);
        await recapture(f, fail);
    }
    expect(fail).toHaveBeenCalledTimes(3);
    const failed = captureRequest(f.store, f.target)!;
    expect(failed).toMatchObject({ status: 'failed', attempts: 3 });
    return failed;
}

function recoveryAction(f: ReturnType<typeof planning>, roundId: string, optionId: 'retry' | 'pause', requestId: string) {
    return commandFeature(f.store, f.feature.id, { action: 'harness-action', operation: 'apply', optionId, roundId, expectedRevision: 1, requestId });
}

function toolbar(f: ReturnType<typeof planning>, action: 'pause' | 'resume', requestId: string = action) {
    return commandFeature(f.store, f.feature.id, { action, expectedRevision: 1, requestId });
}

async function completeCapture(f: ReturnType<typeof planning>) {
    f.advance(1000);
    await recapture(f, async () => ({ reference: storeEvidence(f.store, f.evidence), evidence: f.evidence }));
}

test('a settled PM handoff earns two read-only claims and a local draft, including after restart and policy expansion', async () => {
    const f = planning();
    try {
        const { store, feature, workflow } = f;
        const pending = structuredClone(store.state.knowledge?.pending);
        await f.pump();
        expect(feature).toMatchObject({ phase: 'plan', status: 'queued', confirmedBrief: feature.briefs[0].digest,
            briefAuthority: { kind: 'policy', policyDigest: feature.policyDigest } });
        await f.pump();
        expect(feature).toMatchObject({ phase: 'plan', status: 'waiting', approvals: [], publication: [] });
        expect(feature.manifest).toBeUndefined();
        expect(feature.review).toBeUndefined();
        expect(feature.releases).toBeUndefined();
        expect(featureGate(store, key).allowed).toBe(false);
        expect(readFileSync(artifactPath(store, feature, feature.plans[0].id), 'utf8')).toBe(draft.markdown);
        expect(savedState(store).features!.find(row => row.id === feature.id)).toMatchObject({ status: 'waiting', plans: [{ markdown: draft.markdown }] });
        expect(f.run.mock.calls.map(([role, , , options]) => [role, options])).toEqual([
            ['analyst', expect.objectContaining({ readOnly: true, stage: 'feature-research' })],
            ['developer', expect.objectContaining({ readOnly: true, stage: 'feature-plan' })],
        ]);
        expect(f.run.mock.calls[1][1]).toContain('private draft');
        expect(f.work().claimEligible!()).toBe(false);
        await f.pump();
        commandFeature(store, feature.id, { action: 'pause', expectedRevision: 1, requestId: 'pause' });
        commandFeature(store, feature.id, { action: 'resume', expectedRevision: 1, requestId: 'resume' });
        expect(feature.detail).toContain('Open Plan');
        FEATURE_PLANNING.brain = { ...f.policy, progression: 'automatic' };
        recoverFeatures(store, true, () => false);
        await f.pump();
        await workflow.step(feature.id);
        expect(feature.timing.map(t => t.stage)).toEqual(['feature-discovery', 'feature-plan']);
        expect(store.state.knowledge?.pending).toEqual(pending);
        expect(store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
        expect(store.state.coordination!.listener.reviews).toEqual([]);
        expect(f.execute).not.toHaveBeenCalled();
        expect(f.publisher).not.toHaveBeenCalled();
        expect(f.run).toHaveBeenCalledTimes(2);
    } finally { f.close(); }
});

test('a ready reply cannot erase PM questions, and the displayed brief cannot bypass a new round', async () => {
    const f = planning(['Which editors?']);
    try {
        const { store, feature } = f;
        await f.pump();
        expect(feature).toMatchObject({ phase: 'discovery', status: 'waiting' });
        expect(feature.confirmedBrief).toBeUndefined();
        const [round] = pendingQuestions([store]);
        expect(round.questions[0].question).toBe('Which editors?');
        expect(() => commandFeature(store, feature.id, { action: 'create-plan', requestId: 'bypass', expectedRevision: 1, briefDigest: feature.briefs[0].digest })).toThrow('settled brief');
        commandFeature(store, feature.id, { action: 'answer', requestId: 'answer', expectedRevision: 1, roundId: round.roundId, answers: { [round.questions[0].id]: 'All' } });
        await f.pump();
        expect(feature).toMatchObject({ revision: 2, phase: 'plan', status: 'queued' });
        f.run.mockResolvedValueOnce({ ...draft, questions: [{ question: 'Which devices?', recommendation: 'All' }] });
        await f.pump();
        expect(feature).toMatchObject({ phase: 'discovery', status: 'waiting', plans: [] });
        expect(f.work().claimEligible!()).toBe(false);
        expect(() => commandFeature(store, feature.id, { action: 'revise', requestId: 'skip', expectedRevision: 2, instruction: 'Minor edit' })).toThrow('Answer the current questions');
        expect(f.publisher).not.toHaveBeenCalled();
    } finally { f.close(); }
});

test.each(['manual', 'removed', 'expanded', 'changed', 'hold', 'capture', 'baseline', 'question', 'paused'])(
    '%s stops a previously projected plan at claim and direct dispatch', async reason => {
        const f = planning();
        try {
            await f.pump();
            const queued = f.work();
            expect(queued.claimEligible!()).toBe(true);
            if (reason === 'manual') FEATURE_PLANNING.brain = { progression: 'manual' };
            if (reason === 'removed') delete FEATURE_PLANNING.brain;
            if (reason === 'expanded') FEATURE_PLANNING.brain = { progression: 'automatic' };
            if (reason === 'changed') FEATURE_PLANNING.brain = { ...f.policy, assessment: { enabled: true, ordinaryLabels: ['changed'] } };
            if (reason === 'hold') HOLDS[key] = 'Wait for product review';
            if (reason === 'capture') requestCapture(f.store, f.target, key, 'provider-version', 'v2');
            if (reason === 'baseline') f.feature.baseline!.sha = 'new';
            if (reason === 'question') f.feature.rounds.push({ id: 'open', author: 'harness', revision: 1, createdAt: '', questions: [], answers: {} });
            if (reason === 'paused') f.feature.paused = true;
            expect(queued.claimEligible!()).toBe(false);
            expect(f.work().eligibility.state).toBe('waiting');
            await queued.execute();
            expect(f.run).toHaveBeenCalledTimes(1);
            expect(f.feature.plans).toEqual([]);
        } finally { delete HOLDS[key]; f.close(); }
    });

test.each(['manual', 'legacy', 'automatic'])('%s keeps its original brief and review route', mode => {
    const f = fixture();
    try {
        const { store } = f;
        FEATURE_PLANNING.brain = { progression: mode === 'automatic' ? 'automatic' : 'private-draft' };
        const feature = mode === 'automatic' ? createFeature(store, { action: 'create', requestId: 'auto', title: 'Editor', intent: 'Save' }) : f.feature;
        if (mode === 'legacy') delete feature.progression;
        feature.baseline = { repository: store.project.repository, path: f.root, ref: 'main', sha: 'base', files: {}, scope: [] };
        acceptReader(store, feature, beginReader(store, feature), ready);
        if (mode !== 'automatic') {
            expect(feature).toMatchObject({ phase: 'discovery', status: 'waiting' });
            commandFeature(store, feature.id, { action: 'create-plan', expectedRevision: 1, requestId: 'confirm', briefDigest: feature.briefs[0].digest });
        }
        expect(feature).toMatchObject({ phase: 'plan', status: 'queued' });
        const manifest = { provider: 'github', destination: store.project.repository, items: [
            { id: 'save', title: 'Save', key: '', action: 'create', predecessor: '', criteria: ['Keep edits'], operations: [{ id: 'create', kind: 'create', payload: {}, expected: {} }] },
        ] };
        acceptReader(store, feature, beginReader(store, feature), { ...draft, markdown: 'Plan\n```feature-manifest\n' + JSON.stringify(manifest) + '\n```' });
        expect(feature).toMatchObject({ phase: 'review', status: 'queued', manifest });
    } finally { delete FEATURE_PLANNING.brain; f.close(); }
});

test('late results cannot use withdrawn authority and retry cannot start paid review or publication', async () => {
    const f = planning();
    try {
        await f.pump();
        f.run.mockImplementationOnce(async () => { delete FEATURE_PLANNING.brain; return draft; });
        await f.pump();
        expect(f.feature.attempts.at(-1)?.status).toBe('interrupted');
        expect(f.feature.plans).toEqual([]);
        recoverFeatures(f.store, true, () => false);
        expect(f.feature.attempts).toHaveLength(2);
        FEATURE_PLANNING.brain = f.policy;
        for (const phase of ['review', 'approval', 'delivery'] as const) {
            f.feature.phase = phase; f.feature.status = 'queued';
            expect(f.work().claimEligible!()).toBe(false);
            await f.workflow.step(f.feature.id);
            if (phase === 'review') await expect(f.workflow.review.step(f.feature)).rejects.toThrow('not eligible');
            if (phase === 'approval') await expect(f.workflow.change(f.feature.id, { action: 'approve', requestId: 'bad', expectedRevision: 1, planDigest: 'plan', manifestDigest: 'items' })).rejects.toThrow('Private drafts');
        }
        expect(f.execute).not.toHaveBeenCalled();
        expect(f.publisher).not.toHaveBeenCalled();
        expect(f.feature.approvals).toEqual([]);
        expect(f.feature.publication).toEqual([]);
    } finally { f.close(); }
});

test.each(['discovery', 'plan'])('interrupted private %s readers respect both delays and an explicit fourth execution', async phase => {
    const f = planning();
    try {
        const { store, feature } = f;
        if (phase === 'plan') await f.pump();
        const authority = structuredClone(feature.briefAuthority);
        const recover = (startup = false) => recoverFeatures(store, startup, () => false);
        const first = beginReader(store, feature);
        let attempt = first;
        for (const delay of [30_000, 120_000]) {
            recover(true);
            expect(attempt.status).toBe('interrupted');
            expect(feature).toMatchObject({ status: 'waiting', recovery: { nextAt: new Date(store.clock.now().getTime() + delay).toISOString() } });
            expect(feature.attempts.at(-1)).toMatchObject({ status: 'queued', replacementOf: attempt.id });
            f.advance(delay - 1);
            recover(true);
            expect(f.work().claimEligible!()).toBe(false);
            f.advance(1);
            recover();
            expect(f.work().claimEligible!()).toBe(true);
            attempt = beginReader(store, feature);
        }
        recover(true);
        recover(true);
        const [round] = pendingQuestions([store]);
        expect(pendingQuestions([store])).toHaveLength(1);
        expect(round).toMatchObject({ asker: 'harness', options: expect.arrayContaining([expect.objectContaining({ label: 'Retry once' })]) });
        expect(feature.attempts.slice(phase === 'plan' ? 1 : 0).map(a => a.status)).toEqual(['interrupted', 'interrupted', 'interrupted']);
        expect(feature.recovery).toMatchObject({ attempts: 3, wait: 'questions', nextAt: null });
        expect(f.work().claimEligible!()).toBe(false);
        const exhausted = structuredClone(feature.recovery), before = f.run.mock.calls.length;
        recoveryAction(f, round.roundId, 'pause', 'pause-reader');
        expect(pendingQuestions([store])).toEqual([]);
        expect(toolbar(f, 'resume')).toMatchObject({ paused: false, status: 'waiting', recovery: exhausted, detail: round.questions[0].question });
        expect(pendingQuestions([store])).toEqual([round]);
        recover(true);
        await f.pump();
        expect(f.run).toHaveBeenCalledTimes(before);
        commandFeature(store, feature.id, { action: 'harness-action', operation: 'apply', optionId: 'retry', roundId: round.roundId, expectedRevision: 1, requestId: 'reader-retry' });
        recover(true);
        expect(feature).toMatchObject({ status: 'queued', recovery: { attempts: 3 } });
        expect(feature.briefAuthority).toEqual(authority);
        await f.pump();
        expect(feature.attempts.at(-1)).toMatchObject({ status: 'completed', stage: phase === 'plan' ? 'feature-plan' : expect.stringMatching(/^feature-/) });
        expect(feature.attempts).toHaveLength(phase === 'plan' ? 5 : 4);
        expect(pendingQuestions([store])).toEqual([]);
        expect(feature.review).toBeUndefined();
        expect(feature.publication).toEqual([]);
        expect(f.publisher).not.toHaveBeenCalled();
    } finally { f.close(); }
});

test('standalone private product questions remain visible with assessment off', () => {
    const f = handoffFixture();
    try {
        FEATURE_PLANNING.brain = { progression: 'private-draft' };
        const feature = createFeature(f.store, { action: 'create', requestId: 'private', title: 'Editor', intent: 'Save' });
        feature.baseline = { repository: f.store.project.repository, path: f.root, ref: 'main', sha: 'base', files: {}, scope: [] };
        acceptReader(f.store, feature, beginReader(f.store, feature), {
            ...ready, ready: false, questions: [{ question: 'What should be saved?', recommendation: 'Edits' }],
        });
        f.feature.status = 'waiting';
        f.feature.rounds.push({ ...structuredClone(feature.rounds[0]), revision: f.feature.revision });
        expect(pendingQuestions([f.store])).toMatchObject([{ featureId: feature.id, asker: 'product' }]);
        feature.paused = true;
        expect(pendingQuestions([f.store])).toEqual([]);
        feature.paused = false;
        delete FEATURE_PLANNING.brain;
        expect(pendingQuestions([f.store])).toEqual([]);
    } finally { f.close(); }
});

test.each(['matching', 'changed', 'incomplete', 'stale authority'])('a private recapture handles %s inputs before planning', async mode => {
    const f = planning();
    try {
        await f.pump();
        const { feature, store } = f, handoff = structuredClone(feature.handoff);
        const previous = feature.evidence!;
        if (mode === 'stale authority') feature.intent += ' Updated outside the confirmed brief.';
        const authority = structuredClone(feature.briefAuthority);
        changeProviderVersion(f);
        expect(f.work().claimEligible!()).toBe(false);
        const evidence = structuredClone(f.evidence);
        if (mode === 'changed') evidence.description = 'Changed requirements';
        if (mode === 'incomplete') evidence.coverage.comments = { state: 'permission-denied' };
        const reference = storeEvidence(store, evidence);
        await recapture(f, async () => ({ reference, evidence }));
        expect(feature.handoff).toEqual(handoff);
        if (mode === 'matching') {
            expect(feature.evidence).toEqual(reference);
            expect(feature.evidence!.capturedAt).not.toBe(previous.capturedAt);
            expect(feature.briefAuthority).toMatchObject({ ...authority, draftInputDigest: draftInputDigest(feature) });
            expect(feature.briefAuthority).not.toEqual(authority);
            expect(f.work().claimEligible!()).toBe(true);
            await f.pump();
            expect(feature.plans).toHaveLength(1);
        } else {
            expect(f.work().claimEligible!()).toBe(false);
            await f.pump();
            expect(feature.plans).toEqual([]);
            if (mode === 'changed') expect(feature.confirmedBrief).toBeUndefined();
            if (mode === 'stale authority') expect(feature.briefAuthority).toEqual(authority);
            if (mode === 'incomplete') {
                expect(captureRequest(store, f.target)).toMatchObject({ status: 'queued', attempts: 1, error: expect.stringContaining('incomplete') });
                expect(feature.evidence).toEqual(previous);
            }
        }
        expect(feature.approvals).toEqual([]);
        expect(feature.publication).toEqual([]);
        expect(feature.review).toBeUndefined();
        expect(f.publisher).not.toHaveBeenCalled();
    } finally { f.close(); }
});

test('failed private recapture exposes only authorized retry and keeps its execution count', async () => {
    const f = planning();
    try {
        const { store, feature } = f;
        await f.pump();
        changeProviderVersion(f);
        const failed = await exhaustCapture(f);
        const [round] = pendingQuestions([store]);
        expect(round).toMatchObject({ asker: 'harness', options: expect.arrayContaining([expect.objectContaining({ label: 'Retry once' })]) });
        const retry = (requestId: string, roundId = round.roundId) => commandFeature(store, feature.id, {
            action: 'harness-action', operation: 'apply', optionId: 'retry', roundId, expectedRevision: 1, requestId,
        });
        expect(() => retry('stale', 'other-round')).toThrow();
        const restrictions = [
            () => { HOLDS[key] = 'Wait for approval'; return () => { delete HOLDS[key]; }; },
            () => { feature.paused = true; return () => { feature.paused = false; }; },
            () => { store.state.paused = true; return () => { store.state.paused = false; }; },
            () => { delete FEATURE_PLANNING.brain; return () => { FEATURE_PLANNING.brain = f.policy; }; },
            () => { const listener = store.state.coordination!.listener, assigned = listener.assigned; listener.assigned = []; return () => { listener.assigned = assigned; }; },
        ];
        for (const [index, restrict] of restrictions.entries()) {
            const restore = restrict();
            try {
                expect(pendingQuestions([store])).toEqual([]);
                expect(() => retry('restriction-' + index)).toThrow();
                expect(captureRequest(store, f.target)).toEqual(failed);
            } finally { restore(); }
        }
        retry('retry-capture');
        expect(captureRequest(store, f.target)).toMatchObject({ status: 'queued', attempts: 3, generation: failed.generation + 1 });
        expect(() => retry('retry-stale-round')).toThrow();
        expect(f.work().claimEligible!()).toBe(false);
        f.advance(1000);
        await recapture(f, async () => ({ reference: storeEvidence(store, f.evidence), evidence: f.evidence }));
        expect(captureRequest(store, f.target)).toMatchObject({ status: 'complete', attempts: 4, generation: failed.generation + 1 });
        expect(f.work().claimEligible!()).toBe(true);
        await f.pump();
        expect(feature.plans).toHaveLength(1);
        expect(f.publisher).not.toHaveBeenCalled();
    } finally { f.close(); }
});

test.each(['toolbar', 'question'] as const)('private capture Resume restores its decision after %s Pause', async route => {
    const f = planning();
    try {
        await f.pump();
        changeProviderVersion(f);
        const failed = await exhaustCapture(f);
        const [round] = pendingQuestions([f.store]), before = structuredClone(f.feature.recovery);
        if (route === 'toolbar') toolbar(f, 'pause');
        else recoveryAction(f, round.roundId, 'pause', 'pause-question');
        expect(pendingQuestions([f.store])).toEqual([]);
        HOLDS[key] = 'Wait for product review';
        expect(() => toolbar(f, 'resume', 'held-resume')).toThrow('Wait for product review');
        delete HOLDS[key];
        delete FEATURE_PLANNING.brain;
        expect(() => toolbar(f, 'resume', 'withdrawn-resume')).toThrow('no longer active');
        FEATURE_PLANNING.brain = f.policy;
        expect(f.feature.paused).toBe(true);
        expect(toolbar(f, 'resume')).toMatchObject({ paused: false, status: 'waiting', detail: round.questions[0].question,
            recovery: { ...before, wait: 'questions' } });
        expect(pendingQuestions([f.store])).toEqual([round]);
        recoverFeatures(f.store, true, () => false);
        await f.pump();
        expect(captureRequest(f.store, f.target)).toEqual(failed);
        expect(f.run).toHaveBeenCalledTimes(1);
        expect(f.work().claimEligible!()).toBe(false);
        recoveryAction(f, round.roundId, 'retry', 'retry-after-resume');
        expect(captureRequest(f.store, f.target)).toMatchObject({ status: 'queued', attempts: 3, generation: failed.generation + 1 });
    } finally { delete HOLDS[key]; f.close(); }
});

test.each(['retry', 'supersede'] as const)('a newer capture retires the earlier decision and can %s', async route => {
    const f = planning();
    try {
        await f.pump();
        changeProviderVersion(f);
        await exhaustCapture(f);
        const [old] = pendingQuestions([f.store]);
        changeProviderVersion(f, 'v3');
        expect(f.feature.rounds.find(round => round.id === old.roundId)?.resolvedAt).toBeDefined();
        expect(pendingQuestions([f.store])).toEqual([]);
        expect(f.work().claimEligible!()).toBe(false);
        if (route === 'retry') {
            const failed = await exhaustCapture(f), [current] = pendingQuestions([f.store]);
            expect(current.roundId).not.toBe(old.roundId);
            const before = structuredClone(f.feature);
            expect(() => recoveryAction(f, old.roundId, 'retry', 'stale')).toThrow('no longer current');
            expect(f.feature).toEqual(before);
            expect(captureRequest(f.store, f.target)).toEqual(failed);
            recoveryAction(f, current.roundId, 'retry', 'current');
            expect(() => recoveryAction(f, current.roundId, 'retry', 'duplicate')).toThrow();
            expect(captureRequest(f.store, f.target)).toMatchObject({ status: 'queued', attempts: 3, generation: failed.generation + 1 });
        }
        await completeCapture(f);
        expect(captureRequest(f.store, f.target)).toMatchObject({ status: 'complete', providerVersion: 'v3', attempts: route === 'retry' ? 4 : 1 });
        expect(pendingQuestions([f.store])).toEqual([]);
        expect(f.work().claimEligible!()).toBe(true);
        await f.pump();
        expect(f.feature.plans).toHaveLength(1);
    } finally { f.close(); }
});

test('startup replaces an unbound saved capture question without authorizing a new execution', async () => {
    const f = planning();
    try {
        await f.pump();
        changeProviderVersion(f);
        const failed = await exhaustCapture(f), legacy = f.feature.rounds[0];
        delete legacy.captureRecovery;
        for (const option of legacy.options!) option.preconditionsDigest = recoveryPreconditions(f.feature);
        expect(pendingQuestions([f.store])).toEqual([]);
        expect(() => recoveryAction(f, legacy.id, 'retry', 'unbound')).toThrow('no longer current');
        expect(captureRequest(f.store, f.target)).toEqual(failed);
        recoverFeatures(f.store, true, () => false);
        const projected = pendingQuestions([f.store]);
        expect(projected).toHaveLength(1);
        expect(projected[0].roundId).not.toBe(legacy.id);
        expect(captureRequest(f.store, f.target)).toEqual(failed);
        expect(f.work().claimEligible!()).toBe(false);
        recoverFeatures(f.store, true, () => false);
        expect(pendingQuestions([f.store])).toEqual(projected);
        recoveryAction(f, projected[0].roundId, 'retry', 'bound');
        await completeCapture(f);
        expect(f.work().claimEligible!()).toBe(true);
    } finally { f.close(); }
});

test.each(['retry', 'supersede', 'recover saved history'] as const)('a failed assessment can %s without authorizing the exhausted reader', async route => {
    const f = planning();
    try {
        const recover = (startup = false) => recoverFeatures(f.store, startup, () => false);
        beginReader(f.store, f.feature);
        for (const delay of [30_000, 120_000]) {
            recover(true);
            f.advance(delay);
            recover();
            beginReader(f.store, f.feature);
        }
        recover(true);
        const [reader] = pendingQuestions([f.store]), exhausted = structuredClone(f.feature.recovery);
        expect(exhausted).toMatchObject({ attempts: 3, wait: 'questions' });

        changeProviderVersion(f);
        const failed = await exhaustCapture(f);
        if (route === 'recover saved history') {
            // Reconstruct the historical state where a reader question suppressed the capture question.
            f.feature.rounds = f.feature.rounds.filter(round => !round.captureRecovery);
            expect(pendingQuestions([f.store])).toEqual([]);
            recover(true);
            const recovered = pendingQuestions([f.store]);
            expect(recovered).toHaveLength(1);
            recover(true);
            expect(pendingQuestions([f.store])).toEqual(recovered);
            expect(f.feature.recovery).toEqual(exhausted);
            expect(captureRequest(f.store, f.target)).toEqual(failed);
        }
        const projected = pendingQuestions([f.store]);
        expect(projected).toMatchObject([{ questions: [{ question: expect.stringContaining('capture exhausted') }] }]);
        const [capture] = projected;
        expect(capture.roundId).not.toBe(reader.roundId);
        expect(f.feature.rounds.find(round => round.id === reader.roundId)?.resolvedAt).toBeUndefined();
        expect(() => recoveryAction(f, reader.roundId, 'retry', 'missing-evidence')).toThrow('complete ticket evidence');
        if (route !== 'supersede') {
            recoveryAction(f, capture.roundId, 'retry', 'retry-capture');
            expect(captureRequest(f.store, f.target)).toMatchObject({ status: 'queued', attempts: 3, generation: failed.generation + 1 });
        } else changeProviderVersion(f, 'v3');
        expect(pendingQuestions([f.store])).toEqual([]);
        await completeCapture(f);
        expect(pendingQuestions([f.store])).toEqual([reader]);
        expect(f.feature.recovery).toEqual(exhausted);
        expect(f.work().claimEligible!()).toBe(false);
        recover(true);
        await f.pump();
        expect(f.run).not.toHaveBeenCalled();
        expect(f.feature.attempts).toHaveLength(3);
        recoveryAction(f, reader.roundId, 'retry', 'retry-reader');
        await f.pump();
        expect(f.run).toHaveBeenCalledTimes(1);
        expect(f.feature.attempts).toHaveLength(4);
    } finally { f.close(); }
});
