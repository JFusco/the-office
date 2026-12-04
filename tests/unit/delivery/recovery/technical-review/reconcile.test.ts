import { linkSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { decideTechnicalReview } from '../../../../../server/delivery/pipeline/technical-review/decide-review';
import { deliveryTask } from '../../../../../server/delivery/pipeline/delivery-task';
import { technicalReviewRepairInput } from '../../../../../server/delivery/pipeline/technical-review/repair-input';
import { readReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';
import { routeHeadFault } from '../../../../../server/incidents/repair/route-head';
import { waitingForCard, scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { Store } from '../../../../../server/store/store';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import type { HarnessRequest } from '../../../../../src/shared';
import { reviewFixture } from './fixture';

type Fixture = ReturnType<typeof reviewFixture>;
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
    const world = reviewFixture({ stoppedCard });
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
    ['missing edit coverage', (world: Fixture) => { world.remote.incompleteEdits = true; }, /edit history is incomplete/],
    ['changed card revision', (world: Fixture) => { world.remote.revision = '2026-12-04T14:00:05Z'; }, /changed the stopped issue card/],
    ['late issue timestamp', (world: Fixture) => { world.observedIssue.updated_at = '2026-12-04T13:30:45Z'; }, /timestamp differs/],
    ['early comment timestamp', (world: Fixture) => { world.stopComment.created_at = world.stopComment.updated_at = '2026-12-04T13:30:36Z'; }, /timestamp differs/],
    ['changed issue prose', (world: Fixture) => { world.observedIssue.body = 'Edited objective'; }, /issue or its comments changed/],
    ['added human comment', (world: Fixture) => { world.remote.comments.push({ ...world.stopComment, id: 11,
        html_url: world.observedIssue.html_url + '#issuecomment-11', body: 'New instruction' }); }, /issue or its comments changed/],
    ['missing stop comment', (world: Fixture) => { world.remote.comments.pop(); }, /stop comment or issue timestamp differs/],
    ['published branch', (world: Fixture) => { world.remote.branch = true; }, /already on the remote/],
    ['dirty candidate', (world: Fixture) => { world.remote.dirty = true; }, /checkout moved/],
    ['mutated sealed input', (world: Fixture) => { rmSync(world.checks.path); writeFileSync(world.checks.path, 'changed'); }, /source-repair-input-altered|unavailable-input-citation/],
    ['failed final transaction', (world: Fixture) => { world.store.db.exec(`CREATE TRIGGER fail_recovery BEFORE INSERT ON events
        WHEN json_extract(new.body,'$.kind') = 'delivery-repair-requested'
        BEGIN SELECT RAISE(ABORT, 'failed fixture commit'); END`); }, /failed fixture commit/],
] as const)('refused recovery preserves the original state when %s', async (_case, mutate, reason) => {
    const world = reviewFixture({ stoppedCard: true });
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

test('a delivery claim cannot consume the review recovery', async () => {
    const world = reviewFixture();
    try {
        const request = submitReview(world);
        await runScheduledRequest(world, request, 'delivery');
        expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('exact working review recovery request') });
        expect(attempt(world).recovery).toBeNull();
    } finally { world.close(); }
});

test('an otherwise exact request waits when another session owns the candidate', async () => {
    const world = reviewFixture();
    try {
        world.bridge.forProject = () => ({ fresh: true, complete: true, ownership: { status: 'owned' } });
        const request = submitReview(world);
        await runScheduledRequest(world, request);
        expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('session ownership') });
        expect(attempt(world).recovery).toBeNull();
        expect(world.job.status).toBe('blocked');
    } finally { world.close(); }
});

test('historical review storage remains readable and migrates before a successful reconciliation', async () => {
    const world = reviewFixture();
    try {
        world.store.db.exec('ALTER TABLE technical_review_attempts DROP COLUMN recovery');
        expect(attempt(world).recovery).toBeNull();
        const reopened = new Store(world.database, world.project, world.root);
        try {
            const job = reopened.state.coordination!.jobs![0];
            const restarted = { ...world, job, store: reopened };
            const request = submitReview(restarted);
            await runScheduledRequest(restarted, request);
            expect(request.status, request.detail).toBe('completed');
            expect(attempt(restarted).recovery?.requestId).toBe(request.id);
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
    ['bound', () => {}, 'source-repair-queued', undefined],
    ['missing', (world: Fixture) => rmSync(world.checks.path), 'unavailable-input-citation:writer-evidence-1', undefined],
    ['symlink', (world: Fixture) => { const original = resolve(world.root, 'alternate'); writeFileSync(original, 'Exact writer output');
        rmSync(world.checks.path); symlinkSync(original, world.checks.path); }, 'unavailable-input-citation:writer-evidence-1', undefined],
    ['hardlink', (world: Fixture) => linkSync(world.checks.path, resolve(world.root, 'alternate')), 'unavailable-input-citation:writer-evidence-1', undefined],
    ['changed writer', (world: Fixture) => { world.store.state.workLog![0].claimId = 'other'; }, 'source-repair-writer-unverified', undefined],
] as const)('live technical review evaluates %s evidence through the issued assignment', async (_case, mutate, reason, change) => {
    const world = reviewFixture({ live: true, change });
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
