import { linkSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { captureReviewDirectory } from '../../../../../server/delivery/pipeline/technical-review/directory-evidence';
import { reviewRepairEvidence } from '../../../../../server/delivery/pipeline/technical-review/repair-evidence';
import { technicalReviewAssignmentSchema, type TechnicalReviewAssignment } from '../../../../../server/delivery/pipeline/technical-review/assignment';
import { decideTechnicalReview } from '../../../../../server/delivery/pipeline/technical-review/decide-review';
import { deliveryTask } from '../../../../../server/delivery/pipeline/delivery-task';
import { technicalReviewRepairInput } from '../../../../../server/delivery/pipeline/technical-review/repair-input';
import { readReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';
import { routeHeadFault } from '../../../../../server/incidents/repair/route-head';
import { officeCapacity } from '../../../../../server/office/projects';
import { waitingForCard, scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { inventoryStartupWait, STARTUP_WAIT_REASON } from '../../../../../server/scheduling/inventory-startup-wait';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { scheduledWork, type OfficeEntry } from '../../../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../../../server/scheduling/scheduler';
import { Store } from '../../../../../server/store/store';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import type { HarnessRequest } from '../../../../../src/shared';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { markAwaitingRepair, unmark } from '../../../incidents/repair/mark-fixture';
import { reviewFixture } from './fixture';

type Fixture = Awaited<ReturnType<typeof reviewFixture>>;
const attempt = ({ store, project, attempt }: Fixture) => readReviewAttempt(store.db, project.id, attempt)!;
const effects = ({ store }: Fixture) => store.db.prepare('SELECT body FROM effects ORDER BY id').all();
const submitReview = (world: Fixture) => enqueueRequest(world.store, 'reconcile-review', world.job.key, world.attempt);

async function runScheduledRequest(world: Fixture, request: HarnessRequest, kind: 'reconciliation' | 'delivery' = 'reconciliation') {
    const { store, project, execute, bridge } = world;
    const claim = store.claimWork({ kind, id: request.id, projectId: project.id }, 'fixture', request.action, 'delivery')!;
    try {
        await withAssignment(claim, 'delivery', () => executeRequest(store, {} as never, { execute, sessionBridge: bridge } as never, request));
    } finally {
        store.finishClaim(claim.id, 'completed');
    }
}

test.each([false, true])('the original native review queues one scoped repair after guarded readback (stopped card %s)', async stoppedCard => {
    const world = await reviewFixture({ stoppedCard });
    try {
        const { store, job, negative } = world;
        const original = attempt(world);
        const originalEffects = effects(world);
        expect(routeHeadFault(store, job, 'reconcile-review', world.attempt)).toBeNull();
        expect(routeHeadFault(store, job, 'reconcile-review', 'other-worker')).toBeTruthy();
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request).toMatchObject({ status: 'completed', detail: expect.stringContaining('original-finding') });
        expect(job).toMatchObject({ status: 'queued', stage: 'update-base', head: negative.commit,
            repairCycle: { attempts: 1, phase: 'repair', pendingFindingIds: ['original-finding'] } });
        expect(attempt(world)).toMatchObject({ ...original, recovery: {
            requestId: request.id, attemptId: world.attempt, resultSha256: world.completion.resultSha256,
        } });
        expect(effects(world)).toEqual(originalEffects);
        expect(world.remote.writes).toBe(0);
        expect(submitReview(world)).toBe(request);
        if (stoppedCard) {
            expect(waitingForCard(job)).toBe(true);
            scheduleStoppedCards(store);
            const cardRequest = store.state.coordination!.requests!.find(item => item.action === 'reconcile-stopped-card')!;
            await runScheduledRequest(world, cardRequest);
            expect(cardRequest.status, cardRequest.detail).toBe('completed');
            expect(world.remote.writes).toBe(1);
            expect(world.remote.lane).toBe(job.stoppedCard!.route!.source);
            expect(waitingForCard(job)).toBe(false);
        }
        const prompt = deliveryTask({ store, project: world.project, job, root: world.root, issue: world.observedIssue,
            instructions: '', policyInstruction: '', discoveryNote: undefined, technicalPhase: false, recoveredFindingIds: undefined });
        const marker = 'ORIGINAL TECHNICAL REVIEW REPAIR INPUT: ';
        expect(prompt.startsWith(marker)).toBe(true);
        expect(JSON.parse(prompt.split('\n')[0].slice(marker.length))).toEqual({ findings: negative.findings, evidence: negative.evidence });
        expect(job.steps.at(-1)?.result.findings[0].summary).toBe('');
        expect(job.technicalReviewCredit).toBeUndefined();
        expect(job.approach?.review).toBe('focused');
        expect(job.approach?.validation).toBe('independent-checks');
        const reopened = new Store(world.database, world.project, world.root);
        try {
            expect(enqueueRequest(reopened, 'reconcile-review', job.key, world.attempt).id).toBe(request.id);
        } finally { reopened.close(); }
        store.db.prepare('UPDATE technical_review_attempts SET recovery=json_set(recovery,\'$.resultSha256\',?) WHERE id=?')
            .run('c'.repeat(64), world.attempt);
        expect(() => technicalReviewRepairInput(store, job)).toThrow(/receipt conflicts/);
    } finally { world.close(); }
});

test.each([
    ['edited and restored', (world: Fixture) => { world.remote.edited = true; }, /edited or its edit history/],
    ['different full comment ID', (world: Fixture) => { world.remote.fullCommentId = '3000000001'; }, /edit history is incomplete/],
    ['missing full comment ID', (world: Fixture) => { world.remote.fullCommentId = undefined; }, /edit history is incomplete/],
    ['missing edit coverage', (world: Fixture) => { world.remote.incompleteEdits = true; }, /edit history is incomplete/],
    ['changed card revision', (world: Fixture) => { world.remote.revision = '2026-12-04T14:00:05Z'; }, /changed the stopped issue card/],
    ['late issue timestamp', (world: Fixture) => { world.observedIssue.updated_at = '2026-12-04T13:30:45Z'; }, /timestamp differs/],
    ['early comment timestamp', (world: Fixture) => { world.stopComment.created_at = world.stopComment.updated_at = '2026-12-04T13:30:36Z'; }, /timestamp differs/],
    ['changed issue prose', (world: Fixture) => { world.observedIssue.body = 'Edited objective'; }, /issue or its comments changed/],
    ['added human comment', (world: Fixture) => { world.remote.comments.push({ ...world.stopComment, id: 11,
        html_url: world.observedIssue.html_url + '#issuecomment-11', body: 'New instruction' }); }, /issue or its comments changed/],
    ['missing stop comment', (world: Fixture) => { world.remote.comments.pop(); }, /stop comment or issue timestamp differs/],
    ['changed stop', (world: Fixture) => { world.job.updatedAt = '2026-12-04T14:30:00Z'; }, /stop changed after/],
    ['later delivery step', (world: Fixture) => { world.job.steps.push(structuredClone(world.job.steps[0])); }, /Another delivery step/],
    ['published branch', (world: Fixture) => { world.remote.branch = true; }, /already on the remote/],
    ['dirty candidate', (world: Fixture) => { world.remote.dirty = true; }, /checkout moved/],
    ['mutated sealed input', (world: Fixture) => { rmSync(world.checks.path); writeFileSync(world.checks.path, 'changed'); }, /required-input-altered:writer-evidence-1/],
    ['failed final transaction', (world: Fixture) => { world.store.db.exec(`CREATE TRIGGER fail_recovery BEFORE INSERT ON events
        WHEN json_extract(new.body,'$.kind') = 'delivery-repair-requested'
        BEGIN SELECT RAISE(ABORT, 'failed fixture commit'); END`); }, /failed fixture commit/],
] as const)('refused recovery preserves the original state when %s', async (_case, mutate, reason) => {
    const world = await reviewFixture({ stoppedCard: true });
    try {
        mutate(world);
        const job = structuredClone(world.job), original = attempt(world), originalEffects = effects(world);
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        const current = world.store.state.coordination!;
        expect(current.requests!.find(item => item.id === request.id)).toMatchObject({ status: 'blocked', detail: expect.stringMatching(reason) });
        expect(current.jobs!.find(item => item.id === job.id)).toEqual(job);
        expect(attempt(world)).toEqual(original);
        expect(effects(world)).toEqual(originalEffects);
        expect(world.remote.writes).toBe(0);
    } finally { world.close(); }
});

test('only the exact headed recovery waits for the first complete inventory and clear ownership', async () => {
    const world = await reviewFixture();
    try {
        const { store, bridge, execute } = world;
        const request = submitReview(world);
        const coordinator: { execute: typeof execute; sessionBridge?: Partial<typeof bridge> } = { execute };
        const entry = { store, engine: {}, conversations: {}, coordinator } as unknown as OfficeEntry;
        const stores = new Map([[store.project.id, store]]);
        const scheduler = new Scheduler(officeCapacity(), store.clock);
        const claims = () => store.db.prepare("SELECT 1 FROM work_claims WHERE json_extract(body, '$.work.id') = ?").all(request.id);
        const wait = async (reason: string) => {
            const items = scheduledWork(entry, stores, store.clock.now());
            expect(items.find(item => item.work.id === request.id)?.eligibility).toMatchObject({ state: 'waiting', reason });
            await scheduler.pump([{ store, items }]);
            expect(request.status).toBe('queued');
            expect(claims()).toHaveLength(0);
        };
        await wait(STARTUP_WAIT_REASON);
        const completeAt = bridge.firstCompleteAt;
        bridge.firstCompleteAt = '';
        coordinator.sessionBridge = bridge;
        await wait(STARTUP_WAIT_REASON);
        expect(inventoryStartupWait(store, { ...request, head: '' }, { firstCompleteAt: bridge.firstCompleteAt })).toBeNull();
        bridge.firstCompleteAt = completeAt;
        const ownershipWait = 'Waiting for clear candidate ownership before reconciling the saved review';
        coordinator.sessionBridge = { firstCompleteAt: completeAt };
        await wait(ownershipWait);
        coordinator.sessionBridge = bridge;
        const clear = bridge.forProject;
        for (const observed of [
            { ...clear(), complete: false },
            { ...clear(), fresh: false },
            { ...clear(), ownership: { status: 'owned' } },
            { ...clear(), ownership: { status: 'uncertain' } },
        ]) {
            bridge.forProject = () => observed;
            await wait(ownershipWait);
        }
        bridge.forProject = clear;
        await scheduler.pump([{ store, items: scheduledWork(entry, stores, store.clock.now()) }]);
        expect(request.status, request.detail).toBe('completed');
        expect(claims()).toHaveLength(1);
    } finally { world.close(); }
});

test('a headed review request cannot fall through to the saved PR reader', async () => {
    const world = await reviewFixture();
    try {
        world.job.stage = 'lead-pr';
        world.job.pr = 7;
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('No saved review recovery matches') });
        expect(world.job.steps).toHaveLength(1);
        expect(attempt(world).recovery).toBeNull();
    } finally { world.close(); }
});

test('a moved Block revision cannot release a recovered technical-review card', async () => {
    const world = await reviewFixture({ stoppedCard: true });
    try {
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request.status).toBe('completed');
        const settledBlockEffects = effects(world);
        world.remote.revision = '2026-12-04T13:33:00Z';
        scheduleStoppedCards(world.store);
        const cardRequest = world.store.state.coordination!.requests!.find(item => item.action === 'reconcile-stopped-card')!;
        await runScheduledRequest(world, cardRequest);
        expect(cardRequest).toMatchObject({ status: 'blocked', detail: expect.stringContaining('could not be returned') });
        expect(waitingForCard(world.job)).toBe(true);
        expect(world.job.stoppedCard?.phase).toBe('commented');
        expect(effects(world)).toEqual(settledBlockEffects);
        expect(world.remote.writes).toBe(0);
        expect(() => technicalReviewRepairInput(world.store, world.job)).toThrow(/card has not been released/);
    } finally { world.close(); }
});

test('a second stop on the recovered head returns its own card and keeps the original findings', async () => {
    const world = await reviewFixture({ stoppedCard: true });
    try {
        const { store, job, remote, negative } = world;
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request.status, request.detail).toBe('completed');
        const original = job.stoppedCard!;
        const runCardRequest = async () => {
            scheduleStoppedCards(store);
            const cardRequest = store.state.coordination!.requests!.find(item => item.action === 'reconcile-stopped-card' &&
                item.head === job.stoppedCard?.id)!;
            await runScheduledRequest(world, cardRequest);
            expect(cardRequest.status, cardRequest.detail).toBe('completed');
        };
        await runCardRequest();
        expect(original.phase).toBe('released');
        const returned = store.getEffect<{ item: string }>(`harness:${job.id}:stopped-card:${original.id}:return`)!;
        expect(returned.status).toBe('verified');

        job.status = 'blocked';
        job.detail = 'The repair stopped again before changing the candidate.';
        await runCardRequest();
        expect(job.stoppedCard).toMatchObject({ stage: 'update-base', phase: 'commented' });
        expect(job.stoppedCard?.id).not.toBe(original.id);
        expect(job.head).toBe(negative.commit);
        expect(remote.lane).toBe(job.stoppedCard?.route?.block);

        job.status = 'queued';
        await runCardRequest();
        expect(job.stoppedCard?.phase).toBe('released');
        expect(remote.lane).toBe(job.stoppedCard?.route?.source);
        expect(remote.writes).toBe(3);
        expect(store.getEffect(returned.id)).toEqual(returned);
        expect(technicalReviewRepairInput(store, job)?.findings).toEqual(negative.findings);

        store.putEffect({ ...returned, target: 'board:other-card', payload: { ...returned.payload, item: 'other-card' },
            receipt: { ...(returned.receipt as object), item: 'other-card' } });
        expect(() => technicalReviewRepairInput(store, job)).toThrow(/verified Effect receipt/);
    } finally { world.close(); }
});

test('a later stop whose unmoved card was dropped still proves the original card return for the repair', async () => {
    const world = await reviewFixture({ stoppedCard: true });
    try {
        const { store, job, remote, negative } = world;
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request.status, request.detail).toBe('completed');
        const original = job.stoppedCard!;
        const runCardRequest = async () => {
            scheduleStoppedCards(store);
            const cardRequest = store.state.coordination!.requests!.find(item => item.action === 'reconcile-stopped-card' &&
                item.head === job.stoppedCard?.id)!;
            await runScheduledRequest(world, cardRequest);
            expect(cardRequest.status, cardRequest.detail).toBe('completed');
        };
        await runCardRequest();
        expect(original.phase).toBe('released');
        const returned = store.getEffect<{ item: string }>(`harness:${job.id}:stopped-card:${original.id}:return`)!;

        job.status = 'blocked';
        job.detail = 'The repair stopped again before changing the candidate.';
        scheduleStoppedCards(store);
        expect(job.stoppedCard).toMatchObject({ stage: 'update-base', phase: 'pending' });
        expect(job.stoppedCard!.id).not.toBe(original.id);
        // A repair wait admitted before the claimed handler: the later card is dropped with nothing sent.
        const at = store.clock.now().toISOString();
        markAwaitingRepair(store.state, store.project.id, { kind: 'delivery', id: job.id }, job.stage, { since: at, progressAt: at });
        await runCardRequest();
        expect(job.stoppedCard).toBeUndefined();
        expect(remote.writes).toBe(1);

        unmark(store.state);
        job.status = 'queued';
        expect(technicalReviewRepairInput(store, job)?.findings).toEqual(negative.findings);

        store.putEffect({ ...returned, target: 'board:other-card', payload: { ...returned.payload, item: 'other-card' },
            receipt: { ...(returned.receipt as object), item: 'other-card' } });
        expect(() => technicalReviewRepairInput(store, job)).toThrow(/verified Effect receipt/);
    } finally { world.close(); }
});

test('the actual developer invocation receives only attributable original repair evidence', async () => {
    const world = await reviewFixture({ stoppedCard: true, change: result => {
        result.evidence.push({ ...result.evidence[1], id: 'unissued-advisory', path: '/outside/unissued.txt' });
    } });
    try {
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request.status, request.detail).toBe('completed');
        expect(waitingForCard(world.job)).toBe(true);
        scheduleStoppedCards(world.store);
        const cardRequest = world.store.state.coordination!.requests!.find(item => item.action === 'reconcile-stopped-card')!;
        await runScheduledRequest(world, cardRequest);
        expect(cardRequest.status, cardRequest.detail).toBe('completed');
        expect(waitingForCard(world.job)).toBe(false);
        const prompts: string[] = [];
        const delivery = new GitHubDelivery(world.store, { agents: { run: async (_role: string, prompt: string) => {
            prompts.push(prompt);
            throw new Error('Fixture stopped after recording the task');
        } } } as never, world.execute);
        await claimedDelivery(world.store, world.job, () => delivery.step(world.job), false);
        expect(prompts, world.job.detail).toHaveLength(1);
        const marker = 'ORIGINAL TECHNICAL REVIEW REPAIR INPUT: ';
        expect(prompts[0].startsWith(marker)).toBe(true);
        expect(JSON.parse(prompts[0].split('\n')[0].slice(marker.length))).toEqual({
            findings: world.negative.findings, evidence: world.negative.evidence.slice(0, 2),
        });
        expect(prompts[0]).not.toContain('/outside/unissued.txt');
        expect(attempt(world).completion?.resultSha256).toBe(world.completion.resultSha256);
    } finally { world.close(); }
});

test.each([
    ['wrong head', (issued: TechnicalReviewAssignment) => { issued.writer.candidate.head = 'c'.repeat(40); }, 'source-repair-writer-unverified'],
    ['wrong review claim', (issued: TechnicalReviewAssignment) => { issued.claim = 'other'; }, 'source-repair-writer-unverified'],
    ['wrong review project', (issued: TechnicalReviewAssignment) => { issued.project = 'other'; }, 'source-repair-writer-unverified'],
    ['partial input', (issued: TechnicalReviewAssignment) => { issued.writer.inputs[0].gap = 'partial'; }, 'source-repair-input-unissued'],
    ['mismatched expected digest', (issued: TechnicalReviewAssignment) => { issued.writer.inputs[0].expectedSha256 = 'e'.repeat(64); }, 'source-repair-input-unissued'],
    ['duplicate input identity', (issued: TechnicalReviewAssignment) => { issued.writer.inputs.push({ ...issued.writer.inputs[0] }); }, 'source-repair-input-unissued'],
    ['different input leaf', (issued: TechnicalReviewAssignment, world: Fixture) => {
        issued.writer.inputs[0].artifact!.path += '-noncanonical';
        world.negative.evidence[1].path = issued.writer.inputs[0].artifact!.path;
    }, 'source-repair-input-unissued'],
] as const)('issued evidence evaluates %s before admission', async (_case, mutate, reason) => {
    const world = await reviewFixture();
    try {
        const issued = technicalReviewAssignmentSchema.parse(world.manifest), original = attempt(world);
        expect(reviewRepairEvidence(world.store, world.job, original, issued, world.negative).assigned).toBe(true);
        mutate(issued, world);
        world.job.technicalReviewWriter = issued.writer;
        expect(() => reviewRepairEvidence(world.store, world.job, original, issued, world.negative)).toThrow(reason);
    } finally { world.close(); }
});

test('source repair can cite an exact issued directory member and refuses an unissued neighbor', async () => {
    const world = await reviewFixture();
    try {
        const issued = technicalReviewAssignmentSchema.parse(world.manifest);
        const input = issued.writer.inputs[0], dir = dirname(input.artifact!.path);
        const source = resolve(world.root, 'writer-evidence-source');
        mkdirSync(source);
        writeFileSync(resolve(source, 'comparison.json'), '{"comparison":"fresh"}');
        const capture = captureReviewDirectory(world.store, world.root, {
            ...input, locator: source, artifact: null, gap: 'unowned', expectedSha256: null,
        }, world.job.head, resolve(dir, 'directory-review-' + crypto.randomUUID() + '-0'), world.store.clock.now().toISOString());
        issued.writer.inputs[0] = capture;
        world.job.technicalReviewWriter = issued.writer;
        world.negative.evidence[1].path = capture.directoryCapture!.files[0].artifact.path;
        expect(reviewRepairEvidence(world.store, world.job, attempt(world), issued, world.negative).assigned).toBe(true);
        world.negative.evidence[1].path += '-unissued';
        writeFileSync(world.negative.evidence[1].path, '{"comparison":"unissued"}');
        expect(() => reviewRepairEvidence(world.store, world.job, attempt(world), issued, world.negative))
            .toThrow('source-repair-input-unissued');
    } finally { world.close(); }
});

test('a delivery claim cannot consume the review recovery', async () => {
    const world = await reviewFixture();
    try {
        const request = submitReview(world);
        await runScheduledRequest(world, request, 'delivery');
        expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('exact working review recovery request') });
        expect(attempt(world).recovery).toBeNull();
    } finally { world.close(); }
});

test('an otherwise exact request waits when another session owns the candidate', async () => {
    const world = await reviewFixture();
    try {
        const current = world.bridge.forProject();
        world.bridge.forProject = () => ({ ...current, ownership: { status: 'owned' } });
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('session ownership') });
        expect(attempt(world).recovery).toBeNull();
        expect(world.job.status).toBe('blocked');
    } finally { world.close(); }
});

test('historical review storage remains readable and migrates before a successful reconciliation', async () => {
    const world = await reviewFixture();
    try {
        world.store.db.exec('ALTER TABLE technical_review_attempts DROP COLUMN recovery');
        expect(attempt(world).recovery).toBeNull();
        const reopened = new Store(world.database, world.project, world.root);
        try {
            expect(reopened.db.prepare('PRAGMA table_info(technical_review_attempts)').all().map(row => row.name)).not.toContain('recovery');
            const job = reopened.state.coordination!.jobs![0];
            const restarted = { ...world, job, store: reopened };
            const request = submitReview(restarted);
            await runScheduledRequest(restarted, request);
            expect(request.status, request.detail).toBe('completed');
            expect(attempt(restarted).recovery?.requestId).toBe(request.id);
            expect(reopened.db.prepare('PRAGMA table_info(technical_review_attempts)').all().map(row => row.name)).toContain('recovery');
        } finally { reopened.close(); }
    } finally { world.close(); }
});

test.each([
    ['candidate-only evidence', () => {}, 'source-repair-queued',
        (result: Fixture['negative']) => { result.evidence[1].path = result.evidence[0].path; }],
    ['unissued neighboring file', (world: Fixture) => { writeFileSync(world.checks.path + '-other', 'Exact writer output'); },
        'source-repair-input-unissued', (result: Fixture['negative']) => { result.evidence[1].path += '-other'; }],
    ['uncited exact input', () => {}, 'source-repair-input-unissued',
        (result: Fixture['negative']) => { result.citedInputIds = []; }],
    ['ambiguous review evidence ID', () => {}, 'source-repair-evidence-ambiguous',
        (result: Fixture['negative']) => { result.evidence.push({ ...result.evidence[1] }); }],
    ['redundant owned path spelling', () => {}, 'source-repair-queued',
        (result: Fixture['negative']) => { result.evidence[0].path = result.evidence[0].path.replace('/source.md', '/./source.md'); }],
    ['ambiguous finding ID', () => {}, 'source-repair-finding-ambiguous',
        (result: Fixture['negative']) => { result.findings.push({ ...result.findings[0] }); }],
    ['bound', () => {}, 'source-repair-queued', undefined],
    ['missing', (world: Fixture) => rmSync(world.checks.path), 'required-input-missing:writer-evidence-1', undefined],
    ['symlink', (world: Fixture) => { const original = resolve(world.root, 'alternate'); writeFileSync(original, 'Exact writer output');
        rmSync(world.checks.path); symlinkSync(original, world.checks.path); }, 'required-input-altered:writer-evidence-1', undefined],
    ['hardlink', (world: Fixture) => linkSync(world.checks.path, resolve(world.root, 'alternate')), 'required-input-altered:writer-evidence-1', undefined],
    ['changed writer', (world: Fixture) => { world.store.state.workLog![0].claimId = 'other'; }, 'source-repair-writer-unverified', undefined],
] as const)('live technical review evaluates %s evidence through the issued assignment', async (_case, mutate, reason, change) => {
    const world = await reviewFixture({ live: true, change });
    try {
        mutate(world);
        const outcome = await withAssignment(world.reviewClaim, 'delivery', () => decideTechnicalReview(world.delivery, world.job, {
            attempt: world.attempt, claim: world.reviewClaim, completion: world.completion, result: world.negative, previousWorkers: new Set(),
        }));
        expect(outcome.reason).toBe(reason);
        expect(world.job.stage).toBe(reason === 'source-repair-queued' ? 'update-base' : 'review');
        expect(attempt(world).recovery).toBeNull();
        if (reason === 'source-repair-queued') expect(technicalReviewRepairInput(world.store, world.job)?.findings).toEqual(world.negative.findings);
    } finally { world.close(); }
});
