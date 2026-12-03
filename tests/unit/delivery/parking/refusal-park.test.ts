import { mkdirSync, renameSync, rmSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { CREATED, cleanupFakes } from '../support/fake-github';
import { refusalFixture } from '../support/refusal-fixture';
import { resumeRefusalParks } from '../../../../server/delivery/parking/resume';
import { returnCardToPickup } from '../../../../server/delivery/parking/return-to-pickup';
import { unparkReleasedWaits } from '../../../../server/delivery/parking/release-unpark';
import { unparkSignedIn } from '../../../../server/delivery/parking/sign-in-unpark';
import { observePrerequisites } from '../../../../server/delivery/pipeline/dependencies';
import { repeatRefusal } from '../../../../server/delivery/pipeline/blocked-implement-refusal';
import { EffectUncertainError } from '../../../../server/store/effects';
import * as stopReasons from '../../../../server/delivery/pipeline/stop-reason';
import type { AssignedIssue, EffectIntent } from '../../../../src/shared';
afterEach(cleanupFakes);

type Fixture = ReturnType<typeof refusalFixture>;
const pickup = { enabled: true, status: 'Ready' };

function humanInput(x: Fixture) {
    const requestId = 'human-input', createdAt = x.store.clock.now().toISOString();
    const message = { ticket: x.job.key, actionId: '', status: 'answered' as const, createdAt, sessionId: '', recheck: false, error: '', recipients: [], receipts: [] };
    x.store.state.messages.push({ ...message, id: requestId, requestId, from: 'human', to: 'pm', body: 'Use revised scope' },
        { ...message, id: 'pm-answer', requestId, from: 'pm', to: 'pm', body: 'Revised scope recorded' });
    x.store.state.projectNotes.push({ id: 'scope-note', ticket: x.job.key, requestId, summary: 'Scope changed', detail: 'Revised scope', createdAt });
}

function unsettled(x: Fixture, status: 'verified' | 'uncertain') {
    const at = x.store.clock.now().toISOString();
    const effect: EffectIntent = { id: 'outstanding', work: { projectId: x.store.project.id, kind: 'delivery', id: x.job.id },
        attemptId: x.job.id, operation: 'github-issue-comment', authorization: 'fixture', target: x.f.issueUrl, expectedState: {},
        payload: {}, status, createdAt: at, dispatchedAt: at, verifiedAt: status === 'verified' ? at : '', receipt: null, elapsedMs: null, error: '' };
    x.store.putEffect(effect);
}
function resume(x: Fixture) {
    const card = x.f.state.cards[0];
    return resumeRefusalParks(x.store, x.delivery.execute, [x.job], [{ key: x.job.key, url: x.f.issueUrl, assignees: ['JFusco'], pickupStatus: 'Ready',
        pickupBoard: { project: 'project', field: 'status', item: card.id, option: 'ready',
            revision: JSON.stringify(['value-' + card.id, card.editedAt || CREATED]) } } as AssignedIssue], x.stores);
}
const uncertainReceipt = { id: 'unread', action: 'write', target: 'fixture', detail: 'Lost response', verified: false, uncertain: true };

test.each(['during comment lookup', 'after verified comment', 'candidate base', 'current receipt', 'prior receipt', 'ledger', 'board update'])(
    '%s prevents the next refusal mutation and retains the original proof', async scenario => {
        const x = refusalFixture();
        try {
            const execute = x.delivery.execute;
            x.delivery.execute = async (program, args, options) => {
                const answer = await execute(program, args, options);
                if (x.run.mock.calls.length && args.some(arg => arg.includes('/comments?')) && scenario === 'during comment lookup') humanInput(x);
                if (x.f.state.comments.length === 1 && args[1] === 'graphql') {
                    if (scenario === 'after verified comment') humanInput(x);
                    if (scenario === 'candidate base') x.job.candidateBase = 'e'.repeat(40);
                }
                return answer;
            };
            if (scenario === 'current receipt') x.raw.receipts = [uncertainReceipt];
            const write = x.run.getMockImplementation()!;
            x.run.mockImplementation(async () => {
                const result = await write();
                if (scenario === 'prior receipt') x.job.steps.push({ stage: 'earlier', result: { ...result, receipts: [uncertainReceipt] } });
                if (scenario === 'ledger') unsettled(x, 'uncertain');
                if (scenario === 'board update') x.job.boardUpdates!.at(-1)!.status = 'uncertain';
                return result;
            });
            await x.perform();
            expect(x.job.status).toBe('blocked');
            expect(x.job.steps.at(-1)?.result).toEqual(x.raw);
            expect(x.job.parked?.published).toBeFalsy();
            expect(x.f.state.cards[0].status).toBe('progress');
            const sent = ['after verified comment', 'candidate base'].includes(scenario);
            expect(x.f.state.comments).toHaveLength(sent ? 1 : 0);
            if (sent) expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('verified');
        } finally { x.upstream.close(); }
    });

test('lost comment response is reconciled on the same stored partial decision without posting or moving again', async () => {
    const x = refusalFixture();
    try {
        x.f.state.loseResponse = (_p, args) => args.some(a => a.endsWith('/comments')) && args.includes('POST');
        await x.perform(); x.reopen();
        expect(x.job.stop?.kind).toBe('uncertain-effect');
        expect(x.job.parked).toMatchObject({ published: false, reason: expect.stringContaining(x.raw.blocker) });
        const step = x.job.steps[0], refusal = step.implementRefusal!, mutations = x.f.state.mutations.length;
        expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('uncertain');
        const origin = { claim: refusal.claim, workers: refusal.workers, writer: step.workerId };
        await repeatRefusal(x.delivery, x.job, origin, x.raw);
        expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('verified');
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.job.parked?.published).toBe(false);
        expect(x.job.steps).toHaveLength(1); expect(x.run).toHaveBeenCalledTimes(1);
    } finally { x.upstream.close(); }
});

test('pickup uses fresh issue-kind evidence and the exact retained job, then admits one new implement execution', async () => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen();
        const now = x.store.clock.now(), at = now.getTime();
        const response: { number: number; state: string; updated_at: string; pull_request?: object } = { number: 376, state: 'open', updated_at: 'v1' };
        const observe = (offset: number) => observePrerequisites([x.proposed], x.stores(), async (_p, args) => {
            expect(args[1]).toBe('repos/JFusco/brain/issues/376'); return JSON.stringify(response);
        }, new Date(at + offset));
        // A recently cached closed issue from a legacy reader has no kind proof. Observe it again.
        x.upstream.state.coordination!.dependencyObservations = [{ target: x.proposed.target, condition: 'issue-closed',
            exists: true, complete: true, version: 'old', error: '', observedAt: new Date(at - 120000).toISOString() }];
        expect(await resume(x)).toEqual([]);
        await observe(-120000); expect(await resume(x)).toEqual([]);
        response.state = 'closed'; response.pull_request = {};
        await observe(-60000); expect(await resume(x)).toEqual([]);
        delete response.pull_request;
        await observe(0);
        const previous = x.job.prerequisites!;
        x.job.prerequisites = []; expect(await resume(x)).toEqual([]); x.job.prerequisites = previous;
        x.job.candidateBase = 'e'.repeat(40); expect(await resume(x)).toEqual([]); x.job.candidateBase = 'b'.repeat(40);
        unsettled(x, 'uncertain'); expect(await resume(x)).toEqual([]); unsettled(x, 'verified');
        x.job.boardUpdates!.at(-1)!.status = 'uncertain'; expect(await resume(x)).toEqual([]); x.job.boardUpdates!.at(-1)!.status = 'verified';
        x.f.state.cards[0].status = 'ready';
        expect(await resume(x)).toEqual([x.job.key]);
        expect(await resume(x)).toEqual([]);
        expect(x.job.automaticStatus).toBe('Backlog');
        await x.perform();
        expect(x.run).toHaveBeenCalledTimes(2);
        expect(x.job.steps.map(step => step.workerId)).toEqual(['writer-1', 'writer-2']);
    } finally { x.upstream.close(); }
});

test.each(['missing checkout', 'replaced checkout', 'backlog', 'review', 'authenticated input'])('owner-directed pickup stops before any new mutation on %s', async mode => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen();
        x.closed(x.proposed); x.f.state.cards[0].status = 'ready';
        if (mode === 'authenticated input') { humanInput(x); expect(await resume(x)).toEqual([]); return; }
        expect(await resume(x)).toEqual([x.job.key]);
        const retained = { head: x.job.head, branch: x.job.branch, worktree: x.job.worktree, candidateBase: x.job.candidateBase };
        const mutations = x.f.state.mutations.length, calls = x.f.state.calls.length;
        if (mode === 'missing checkout') rmSync(x.job.worktree, { recursive: true });
        else if (mode === 'replaced checkout') {
            renameSync(x.job.worktree, x.job.worktree + '-old');
            mkdirSync(x.job.worktree + '/.git', { recursive: true });
        } else {
            let reads = 0;
            const execute = x.delivery.execute;
            x.delivery.execute = async (program, args, options) => {
                if (args[1] === 'graphql' && options?.input?.includes('updatedAt optionId') && ++reads === 2)
                    x.f.state.cards[0].status = mode;
                return execute(program, args, options);
            };
        }
        await x.perform();
        expect(x.job.status).toBe('blocked');
        expect(x.job).toMatchObject(retained);
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.f.state.calls.slice(calls)).not.toEqual(expect.arrayContaining([expect.stringMatching(/worktree add|pnpm install|git fetch/)]));
        expect(x.run).toHaveBeenCalledTimes(1);
    } finally { x.upstream.close(); }
});

test('a human move to Backlog during refusal preflight preserves the comment and blocks the Status write', async () => {
    const x = refusalFixture();
    try {
        let readMovable = false, moved = false;
        const execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            const output = await execute(program, args, options);
            if (x.f.state.comments.length && args[1] === 'graphql' && options?.input?.includes('fieldValues(first'))
                readMovable = true;
            if (readMovable && args[1] === 'graphql' && options?.input?.includes('items(first')) {
                x.f.state.cards[0].status = 'backlog';
                moved = true;
            }
            return output;
        };
        await x.perform();
        x.reopen();
        expect(moved).toBe(true);
        expect(x.f.state.cards[0].status).toBe('backlog');
        expect(x.f.state.mutations.filter(write => write.target === 'project')).toHaveLength(1);
        expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('verified');
        expect(x.job.parked?.published).toBe(false);
    } finally { x.upstream.close(); }
});

test('release and sign-in watchers cannot return a refused park', async () => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen();
        x.job.parked!.release = { registry: 'npm', package: 'fixture', minimum: '1.0.0' };
        const mutations = x.f.state.mutations.length;
        expect(await unparkReleasedWaits(x.store, x.delivery.execute, [x.job], pickup, x.store.clock.now())).toEqual([]);
        expect(await unparkSignedIn(x.store, x.delivery.execute, [x.job], pickup)).toEqual([]);
        await expect(returnCardToPickup(x.store, x.delivery.execute, x.job, 'Ready', { slug: 'release', label: 'release', body: () => 'Move' })).rejects.toThrow('park');
        expect(x.f.state.mutations).toHaveLength(mutations);
    } finally { x.upstream.close(); }
});

test('a lost refusal Block response retains the original typed intent and replay credits only its board update', async () => {
    const x = refusalFixture(), classify = vi.spyOn(stopReasons, 'stopReason');
    try {
        x.f.state.loseResponse = (_program, args) => args[1] === 'graphql' && x.f.state.comments.length === 1;
        await x.perform(); x.reopen();
        expect(x.job.parked!.published).toBe(false);
        const update = x.job.boardUpdates!.at(-1)!, intent = update.uncertainEffect!;
        expect(update.status).toBe('uncertain');
        expect(intent).toContain('park:' + x.job.id + ':1:lane:issue-card');
        expect(classify.mock.calls.some(([error]) => error instanceof EffectUncertainError && error.intentId === intent)).toBe(true);
        expect(x.store.getEffect(intent)?.status).toBe('uncertain');
        const unrelated = { ...update, uncertainEffect: intent + '-other' };
        x.job.boardUpdates!.push(unrelated); x.store.save();
        const step = x.job.steps[0], refusal = step.implementRefusal!, mutations = x.f.state.mutations.length;
        const origin = { claim: refusal.claim, workers: refusal.workers, writer: step.workerId };
        await repeatRefusal(x.delivery, x.job, origin, step.result);
        expect(x.store.getEffect(intent)?.status).toBe('verified');
        expect(update.status).toBe('verified'); expect(unrelated.status).toBe('uncertain');
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.job.parked!.published).toBe(false);
    } finally { classify.mockRestore(); x.upstream.close(); }
});

test.each(['before comment', 'after comment'])('a change to a legacy recovery route withdraws refusal authority %s', async mode => {
    const x = refusalFixture();
    try {
        const execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            const result = await execute(program, args, options);
            if (x.run.mock.calls.length && args.some(arg => arg.includes('/comments?')) &&
                x.f.state.comments.length === Number(mode === 'after comment'))
                x.job.savedPrerequisiteHandoff = { originalWorkId: 'other', stage: 'implement', head: x.job.candidateBase!,
                    fromHead: x.job.candidateBase!, proofPath: '/fixture', proofSha256: 'b'.repeat(64), findingIds: [], at: x.store.clock.now().toISOString() };
            return result;
        };
        await x.perform();
        expect(x.job.parked?.published).toBe(false);
        expect(x.f.state.comments).toHaveLength(Number(mode === 'after comment'));
        expect(x.f.state.cards[0].status).toBe('progress');
        if (mode === 'after comment') expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('verified');
    } finally { x.upstream.close(); }
});

test('a local delivery prerequisite retains its exact original job across alias retargeting', async () => {
    const x = refusalFixture();
    try {
        const original = { ...structuredClone(x.job), id: 'upstream-original', key: 'GH-376', prerequisites: [], status: 'blocked' as const };
        x.upstream.state.coordination!.jobs = [original];
        x.raw.prerequisites = [{ ...x.proposed, target: { projectId: 'brain', kind: 'delivery', id: original.key }, condition: 'job-completed' }];
        await x.perform(); x.reopen();
        expect(x.job.parked?.published).toBe(true);
        const replacement = { ...structuredClone(original), id: 'replacement', status: 'completed' as const };
        original.key = 'GH-77';
        x.upstream.state.coordination!.jobs.push(replacement);
        x.f.state.cards[0].status = 'ready';
        expect(await resume(x)).toEqual([]);
        expect(x.job.parked?.published).toBe(true);
        x.upstream.state.coordination!.jobs = [{ ...original, key: 'GH-376', status: 'completed' }];
        expect(await resume(x)).toEqual([x.job.key]);
    } finally { x.upstream.close(); }
});

test.each(['PR moved to Done', 'issue moved after Block', 'PR default lane'])('a linked refusal park respects a current card decision (%s)', async mode => {
    const x = refusalFixture();
    try {
        x.job.existingPR = true; x.job.pr = 42; x.job.automaticStatus = '';
        const issue = x.f.state.cards[0];
        issue.status = 'progress';
        const pr = { id: 'pr-card', kind: 'PullRequest', number: 42, status: 'progress' };
        x.f.state.cards.push(pr);
        x.delivery.mergedOutside = async () => false;
        const execute = x.delivery.execute;
        let moved = false;
        x.delivery.execute = async (program, args, options) => {
            const reply = await execute(program, args, options);
            if (moved || args[1] !== 'graphql' || !x.f.state.comments.length || issue.status !== 'block') return reply;
            const request = JSON.parse(options?.input || '{}');
            if (mode === 'issue moved after Block' && pr.status === 'block') {
                issue.status = 'review'; moved = true;
            } else if (mode !== 'issue moved after Block' && request.variables?.item === pr.id && options?.readOnly) {
                pr.status = mode === 'PR moved to Done' ? 'done' : 'backlog'; moved = true;
            }
            return reply;
        };
        await x.perform(); x.reopen();
        expect(moved).toBe(true);
        expect(x.f.state.comments).toHaveLength(1);
        expect(x.job.parked?.published).toBe(mode === 'PR default lane');
        expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('verified');
        expect(x.store.getEffect('harness:' + x.job.id + ':park:' + x.job.id + ':1:lane:' + issue.id)?.status).toBe('verified');
        expect([issue.status, pr.status]).toEqual([mode === 'issue moved after Block' ? 'review' : 'block',
            mode === 'PR moved to Done' ? 'done' : 'block']);
        expect(x.f.state.mutations).toHaveLength(mode === 'PR moved to Done' ? 2 : 3);
    } finally { x.upstream.close(); }
});
