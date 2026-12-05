import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { Agents } from '../../../../server/workers/agents';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { HOLDS, LOCAL_BINDINGS } from '../../../../server/office/config';
import { QuotaRouting, QuotaWait } from '../../../../server/workers/quota/routing';
import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { CommandFailure } from '../../../../server/workers/process';
import { ensureReviewCards } from '../../../../server/delivery/intake/dependabot/tracking-issue';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { refusalFixture } from '../support/refusal-fixture';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { repeatRefusal } from '../../../../server/delivery/pipeline/blocked-implement-refusal';
import { originalRefusalResult } from '../../../../server/delivery/pipeline/refusal-worker';
import type { WorkClaim } from '../../../../src/shared';

afterEach(cleanupFakes);

test.each(['original missing', 'replacement project', 'replacement field', 'replacement card', 'replacement option',
    'missing revision', 'missing option', 'ambiguous card', 'ambiguous field', 'different repository'])(
    'the ordinary assignment poll leaves the published decision intact with %s', async mode => {
        const x = refusalFixture();
        try {
            await x.perform(); x.reopen(); x.closed(x.proposed);
            x.f.state.cards[0].status = 'ready';
            if (mode === 'original missing') delete x.job.steps[0].implementRefusal!.card;
            const parked = structuredClone(x.job.parked), steps = structuredClone(x.job.steps), mutations = x.f.state.mutations.length;
            const listener = await x.poll(page => {
                const card = page.items.nodes[0], value = card.fieldValues.nodes[0], field = page.fields.nodes[0];
                if (mode === 'replacement project') page.id = 'new-project';
                if (mode === 'replacement field') value.field.id = field.id = 'new-field';
                if (mode === 'replacement card') card.id = 'new-card';
                if (mode === 'replacement option') value.optionId = field.options.find(o => o.name === 'Ready')!.id = 'new-ready';
                if (mode === 'missing revision') value.updatedAt = '';
                if (mode === 'missing option') value.optionId = '';
                if (mode === 'ambiguous card') page.items.nodes.push(structuredClone(card));
                if (mode === 'ambiguous field') page.fields.nodes.push(structuredClone(field));
                if (mode === 'different repository') card.content.repository.nameWithOwner = 'other/repo';
            });
            expect(listener.error).toBe('');
            expect(x.job.parked).toEqual(parked);
            expect(x.job.steps).toEqual(steps);
            expect(x.job.status).toBe('blocked');
            expect(x.f.state.mutations).toHaveLength(mutations);
            expect(x.run).toHaveBeenCalledTimes(1);
        } finally { x.upstream.close(); }
    });

test.each(['same revision', 'returned again', 'owner removed', 'owner removed after move'])(
    'a pickup grant from the normal assignment poll rechecks the owner and Status revision (%s)', async mode => {
        const x = refusalFixture();
        try {
            await x.perform(); x.reopen(); x.closed(x.proposed);
            const card = x.f.state.cards[0];
            card.status = 'ready'; card.editedAt = '2026-11-01T12:00:00Z';
            const listener = await x.poll();
            expect(listener.error).toBe('');
            expect(x.job.status).toBe('queued');
            expect(x.job.refusalPickup?.observed).toEqual(listener.assigned[0].pickupBoard);
            x.reopen();
            const mutations = x.f.state.mutations.length;
            if (mode === 'returned again') {
                card.status = 'review'; card.editedAt = '2026-11-01T12:01:00Z';
                card.status = 'ready'; card.editedAt = '2026-11-01T12:02:00Z';
            }
            if (mode === 'owner removed') { x.job.existingPR = true; delete x.job.admittedAssignees; x.f.state.issue.assignees = []; }
            if (mode === 'owner removed after move') {
                const execute = x.delivery.execute;
                x.delivery.execute = async (program, args, options) => {
                    const output = await execute(program, args, options);
                    if (card.status === 'progress') x.f.state.issue.assignees = [];
                    return output;
                };
            }
            await x.perform();
            if (mode === 'same revision') { expect(x.run).toHaveBeenCalledTimes(2); return; }
            expect(x.job.status).toBe('blocked');
            expect(x.run).toHaveBeenCalledTimes(1);
            expect(x.f.state.mutations).toHaveLength(mutations + Number(mode === 'owner removed after move'));
            const after = x.f.state.mutations.length;
            scheduleStoppedCards(x.store);
            expect(x.job.stoppedCard).toBeUndefined();
            await x.poll();
            expect(x.f.state.mutations).toHaveLength(after);
            expect(x.run).toHaveBeenCalledTimes(1);
        } finally { x.upstream.close(); }
    });

test.each(['lane revision', 'admitted owner'])('a changed %s during the poll cannot consume the published park', async change => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready'; card.editedAt = '2026-11-01T12:00:00Z';
        const parked = structuredClone(x.job.parked), mutations = x.f.state.mutations.length;
        const listener = await x.poll(undefined, () => {
            if (change === 'admitted owner') x.f.state.issue.assignees = [];
            else {
                card.status = 'review'; card.editedAt = '2026-11-01T12:01:00Z';
                card.status = 'ready'; card.editedAt = '2026-11-01T12:02:00Z';
            }
        });
        expect(listener.error).toBe('');
        x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', parked });
        expect(x.job.refusalPickup).toBeUndefined();
        expect(x.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(0);
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.run).toHaveBeenCalledTimes(1);
        x.f.state.issue.assignees = [{ login: 'JFusco' }];
        await x.poll();
        await x.poll();
        expect(x.job.status).toBe('queued');
        expect(x.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(1);
        await x.perform();
        expect(x.run).toHaveBeenCalledTimes(2);
    } finally { x.upstream.close(); }
});

test('a switch to legacy recovery during the final Status read leaves the published refusal unconsumed', async () => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready'; card.editedAt = '2026-11-01T12:00:00Z';
        const original = structuredClone(x.job), mutations = x.f.state.mutations.length, execute = x.delivery.execute;
        expect(original.parked).toMatchObject({ published: true, refusalStep: 0 });
        const recovery = { originalWorkId: 'other', stage: 'implement' as const, head: x.job.candidateBase!,
            fromHead: x.job.candidateBase!, proofPath: '/fixture', proofSha256: 'b'.repeat(64), findingIds: [],
            at: x.store.clock.now().toISOString() };
        let reads = 0;
        x.delivery.execute = async (program, args, options) => {
            const reply = await execute(program, args, options);
            if (options?.input?.includes('assignees(first:100)') && options.input.includes('updatedAt optionId')) {
                reads++;
                x.job.savedPrerequisiteHandoff = recovery;
                x.store.save();
            }
            return reply;
        };
        expect((await x.poll()).error).toBe('');
        expect(reads).toBe(1);
        x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', detail: original.detail, parked: original.parked, savedPrerequisiteHandoff: recovery });
        expect(x.job.stop).toEqual(original.stop);
        expect(x.job.steps).toEqual(original.steps);
        expect(x.job.steps[0].implementRefusal?.resumed).toBeUndefined();
        expect(x.job.refusalPickup).toBeUndefined();
        expect(x.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(0);
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.run).toHaveBeenCalledTimes(1);
    } finally { x.upstream.close(); }
});

test.each(['HEAD during lane preflight', 'dirty during lane preflight', 'HEAD during receipt read',
    'dirty during receipt read', 'owner during receipt read', 'owner during lane preflight'])('pickup with %s stops before dispatch', async mode => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready';
        const listener = await x.poll();
        expect(listener.error).toBe('');
        expect(x.job.status).toBe('queued');
        x.reopen();
        if (mode.startsWith('owner')) {
            x.job.existingPR = true;
            delete x.job.admittedAssignees;
        }
        const atReceipt = mode.endsWith('receipt read'), before = x.f.state.mutations.length;
        let reads = 0, changed = false;
        const execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            if (args[1] === 'graphql' && options?.readOnly && options.input?.includes('updatedAt optionId')) {
                if ((atReceipt && card.status === 'progress' && options.input.includes('assignees(first:100)')) || (!atReceipt && ++reads === 2)) {
                    if (mode.startsWith('owner')) x.f.state.issue.assignees = [];
                    if (mode.startsWith('HEAD')) x.f.state.local.head = '1'.repeat(40);
                    if (mode.startsWith('dirty')) x.f.state.local.dirty = true;
                    changed = true;
                }
            }
            return execute(program, args, options);
        };
        await x.perform();
        x.reopen();
        expect(changed).toBe(true);
        expect(x.job.status).toBe('blocked');
        expect(x.job.refusalPickup?.dispatched).toBeFalsy();
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(before + Number(atReceipt));
        const effect = x.store.getEffect('harness:' + x.job.id + ':refusal-pickup:0:lane:' + card.id);
        if (atReceipt) {
            expect(card.status).toBe('progress');
            expect(effect).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
        } else {
            expect(card.status).toBe('ready');
            expect(effect?.dispatchedAt).toBeFalsy();
        }
    } finally { x.upstream.close(); }
});

test('a later ordinary implement park gets its own pickup after a refusal pickup was spent', async () => {
    const x = refusalFixture();
    try {
        const card = x.f.state.cards[0];
        x.job.automaticStatus = 'Ready'; card.status = 'ready';
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const first = x.job.steps[0], refusal = first.implementRefusal!;
        const origin = { claim: refusal.claim, workers: refusal.workers, writer: first.workerId };
        const original = structuredClone(first.result);
        card.status = 'ready';
        await x.poll();
        expect(x.job.status).toBe('queued');

        x.raw.approach = structuredClone(x.job.approach);
        x.raw.blocker = 'A later ordinary decision needs the owner.';
        await x.perform();
        x.reopen();
        expect(x.job.parked).toMatchObject({ stage: 'implement', published: true, reason: x.raw.blocker });
        expect(x.job.parked?.refusalStep).toBeUndefined();
        expect(x.job.refusalPickup).toBeUndefined();
        await expect(repeatRefusal(x.delivery, x.job, origin, original)).resolves.toBe(true);
        expect(x.run).toHaveBeenCalledTimes(2);
        expect(x.job.steps).toHaveLength(2);

        card.status = 'ready';
        await x.poll();
        expect(x.job.status).toBe('queued');
        await x.perform();
        expect(x.run).toHaveBeenCalledTimes(3);
        expect(x.job.steps[0].result).toEqual(original);
        expect(x.job.steps[0].implementRefusal?.resumed).toBe(true);
    } finally { x.upstream.close(); }
});

test.each(['current', 'displaced'])('an ordinary repark comment read failure preserves the %s claim disposition', async ownership => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready';
        expect((await x.poll()).error).toBe('');
        x.reopen();
        expect(x.job.status).toBe('queued');
        const original = structuredClone(x.job.steps[0]);
        x.raw.approach = structuredClone(x.job.approach);
        x.raw.blocker = 'A later ordinary decision needs the owner.';

        const previousUpdate = '2026-11-30T01:23:45Z';
        x.job.updatedAt = previousUpdate;
        x.store.save();
        const execute = x.delivery.execute, mutations = x.f.state.mutations.length;
        const effectId = 'harness:' + x.job.id + ':refusal-pickup:0:lane:' + card.id;
        const blockedEvents = () => x.store.state.events.filter(event => event.kind === 'github-delivery-blocked' && event.ticket === x.job.key);
        const beforeEvents = blockedEvents().length;
        const failure = new CommandFailure('GitHub could not read the ordinary decision comment', 'transient-read', false);
        let commentReads = 0, successor: typeof x.job | undefined;
        x.delivery.execute = async (program, args, options) => {
            if (options?.readOnly && args.some(arg => arg.includes('/comments?')) && x.job.parked?.reason === x.raw.blocker) {
                commentReads++;
                const { claim } = currentAssignment()!;
                expect(x.store.activeClaims()).toContainEqual(claim);
                expect(x.store.state.workLog?.find(work => work.id === 'writer-2')).toMatchObject({ claimId: claim.id, status: 'blocked' });
                expect(x.store.getEffect(effectId)).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
                if (ownership === 'displaced') {
                    x.store.finishClaim(claim.id, 'completed');
                    delete x.job.parked;
                    Object.assign(x.job, { stage: 'review', status: 'queued', detail: 'Review owns the candidate',
                        updatedAt: previousUpdate, stop: { at: previousUpdate, kind: 'hold' } });
                    x.store.save();
                    successor = structuredClone(x.job);
                }
                throw failure;
            }
            return execute(program, args, options);
        };
        await claimedDelivery(x.store, x.job, () => x.delivery.step(x.job, x.stores));
        x.reopen();
        expect(commentReads).toBe(1);
        expect(x.run).toHaveBeenCalledTimes(2);
        expect(x.job.steps[0]).toEqual(original);
        expect(x.job.refusalPickup).toBeUndefined();
        expect(x.f.state.mutations).toHaveLength(mutations + 1);
        expect(x.store.getEffect(effectId)).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
        if (ownership === 'displaced') {
            expect(x.job).toEqual(successor);
            expect(blockedEvents()).toHaveLength(beforeEvents);
            return;
        }

        expect(x.job).toMatchObject({ stage: 'implement', status: 'blocked', detail: String(failure),
            stop: { kind: 'transient', at: expect.any(String) },
            parked: { stage: 'implement', published: false, reason: x.raw.blocker } });
        expect(x.job.parked?.refusalStep).toBeUndefined();
        expect(x.job.updatedAt).not.toBe(previousUpdate);
        expect(blockedEvents()).toHaveLength(beforeEvents + 1);
        expect(blockedEvents()[0].message).toContain(failure.message);
    } finally { x.upstream.close(); }
});

test.each(['before move', 'after move'])('a displaced linked implementation pickup preserves its queued successor %s', async boundary => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready';
        await x.poll(); x.reopen();
        expect(x.job.status).toBe('queued');
        x.job.existingPR = true; x.job.pr = 42;
        let successor: typeof x.job | undefined;
        const mutations = x.f.state.mutations.length, execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            const response = await execute(program, args, options);
            if (!successor && args[1] === 'graphql' && options?.input?.includes('assignees(first:100)') &&
                card.status === (boundary === 'before move' ? 'ready' : 'progress')) {
                x.store.finishClaim(currentAssignment()!.claim.id, 'completed');
                const updatedAt = '2026-11-30T01:23:45Z';
                Object.assign(x.job, { stage: 'review', status: 'queued', detail: 'Review owns this candidate',
                    updatedAt, stop: { at: updatedAt, kind: 'hold' } });
                x.store.save();
                successor = structuredClone(x.job);
            }
            return response;
        };
        await claimedDelivery(x.store, x.job, () => x.delivery.step(x.job, x.stores));
        expect(successor).toBeDefined();
        expect(x.job).toEqual(successor);
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(mutations + Number(boundary === 'after move'));
    } finally { x.upstream.close(); }
});

test.each(['result', 'error'])('a late linked pickup worker %s preserves the queued successor and worker evidence', async outcome => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready';
        expect((await x.poll()).error).toBe('');
        x.reopen();
        expect(x.job.status).toBe('queued');
        x.job.existingPR = true; x.job.pr = 42;

        const worker = 'late-pickup-worker', provider = 'claude', failure = new Error('Late worker error');
        const result = { ...structuredClone(x.raw), blocker: 'Late worker result' };
        const dir = resolve(x.store.dataRoot, 'sessions', worker), mutations = x.f.state.mutations.length;
        const effectId = 'harness:' + x.job.id + ':refusal-pickup:0:lane:' + card.id;
        let releaseWorker!: () => void, workerStarted!: (claim: WorkClaim) => void;
        const released = new Promise<void>(ready => { releaseWorker = ready; });
        const started = new Promise<WorkClaim>(ready => { workerStarted = ready; });
        x.run.mockImplementationOnce(async () => {
            const { claim } = currentAssignment()!, at = x.store.clock.now().toISOString();
            const assignment = { id: worker, claimId: claim.id, work: claim.work, role: 'developer' as const,
                lane: 'delivery' as const, stage: 'github-implement', scope: { worktree: x.job.worktree } };
            mkdirSync(dir, { recursive: true });
            writeFileSync(resolve(dir, 'assignment.json'), JSON.stringify(assignment));
            x.store.beginWork({ id: worker, role: assignment.role, stage: assignment.stage, claimId: claim.id, lane: assignment.lane,
                task: 'Complete the admitted pickup', ticket: x.job.key, requestId: x.job.id, sessionId: worker, provider, model: 'fixture',
                effort: 'high', status: 'running', startedAt: at, lastHeartbeatAt: at, endedAt: '', reportedAt: '', elapsedMs: 0,
                queuedMs: 0, inputTokens: 0, outputTokens: 0, durationUncertain: false });
            workerStarted(claim);
            await released;
            if (outcome === 'error') {
                writeFileSync(resolve(dir, 'error.json'), JSON.stringify({ session: worker, provider, error: String(failure) }));
                x.store.finishWork(worker, 'failed', 1);
                throw failure;
            }
            const bytes = JSON.stringify({ session: worker, provider, result });
            writeFileSync(resolve(dir, 'result.json'), bytes);
            writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: worker, session: worker,
                provider, resultSha256: createHash('sha256').update(bytes).digest('hex') }));
            x.store.state.workLog!.find(work => work.id === worker)!.executionStatus = 'completed';
            x.store.finishWork(worker, 'blocked', 1);
            return result;
        });

        const stepping = claimedDelivery(x.store, x.job, () => x.delivery.step(x.job, x.stores));
        let successor: typeof x.job, effect: ReturnType<typeof x.store.getEffect>, claim: WorkClaim;
        try {
            claim = await Promise.race([started, stepping.then(() => { throw new Error('Pickup worker did not launch'); })]);
            expect(x.job.refusalPickup).toMatchObject({ step: 0, claim: claim.id, dispatched: true });
            effect = x.store.getEffect(effectId);
            expect(effect).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
            expect(x.store.state.workLog?.find(work => work.id === worker)).toMatchObject({ claimId: claim.id, status: 'running' });
            x.store.finishClaim(claim.id, 'completed');
            const updatedAt = '2026-11-30T01:23:45Z';
            Object.assign(x.job, { stage: 'review', status: 'queued', detail: 'Review owns this candidate',
                updatedAt, stop: { at: updatedAt, kind: 'hold' } });
            x.store.save();
            successor = structuredClone(x.job);
        } finally { releaseWorker(); await stepping; }

        x.reopen();
        expect(x.job).toEqual(successor);
        expect(x.store.getEffect(effectId)).toEqual(effect);
        expect(x.store.state.workLog?.find(work => work.id === worker)).toMatchObject({ claimId: claim.id,
            requestId: x.job.id, status: outcome === 'result' ? 'blocked' : 'failed' });
        expect(JSON.parse(readFileSync(resolve(dir, 'assignment.json'), 'utf8'))).toMatchObject({ claimId: claim.id, work: claim.work });
        if (outcome === 'result') expect(originalRefusalResult(x.store, x.job, worker, result)).toBe(true);
        else expect(JSON.parse(readFileSync(resolve(dir, 'error.json'), 'utf8'))).toEqual({ session: worker, provider, error: String(failure) });
        expect(x.run).toHaveBeenCalledTimes(2);
        expect(x.f.state.mutations).toHaveLength(mutations + 1);
    } finally { x.upstream.close(); }
});

test.each(['accepted', 'rejected'])('an %s implement reroute changes only its matching spent pickup', async outcome => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0], worktree = x.job.worktree, branch = x.job.branch;
        card.status = 'ready';
        expect((await x.poll()).error).toBe('');
        x.reopen();
        expect(x.job.status).toBe('queued');
        const original = structuredClone(x.job.steps[0]), refusal = original.implementRefusal!;
        const origin = { claim: refusal.claim, workers: refusal.workers, writer: original.workerId };
        const mutations = x.f.state.mutations.length, effectId = 'harness:' + x.job.id + ':refusal-pickup:0:lane:' + card.id;
        expect(refusal.resumed).toBe(true);
        Object.assign(x.raw, { outcome: 'reroute', summary: 'Inspected the approach before changing source.', blocker: '',
            approach: { ...x.job.approach, reason: 'Document the changed implementation boundary.' },
            receipts: outcome === 'rejected' ? [{ id: 'receipt', action: 'update', target: 'fixture', verified: true, uncertain: false, detail: '' }] : [],
            findings: [], evidence: [], resolution: null, prerequisites: null });
        await x.perform();
        x.reopen();
        expect(x.job.steps[0]).toEqual(original);
        expect(x.job.approach).toMatchObject({ review: 'full', validation: 'browser' });
        const effect = x.store.getEffect(effectId);
        expect(effect).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
        expect(card.status).toBe('progress');
        if (outcome === 'rejected') {
            expect(x.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('no effects to replay'),
                refusalPickup: { step: 0, dispatched: true, claim: x.store.state.workLog?.find(work => work.id === 'writer-2')?.claimId } });
            expect(x.job.steps).toHaveLength(1);
            expect(x.run).toHaveBeenCalledTimes(2);
            return;
        }

        expect(x.job).toMatchObject({ status: 'queued', stage: 'implement', detail: x.raw.approach!.reason, worktree, branch });
        expect(x.job.refusalPickup).toBeUndefined();
        expect(x.job.steps).toHaveLength(2);
        expect(x.job.steps[1]).toMatchObject({ stage: 'implement', result: { outcome: 'reroute', receipts: [], paidRuns: 0 } });
        Object.assign(x.raw, { outcome: 'blocked', blocker: 'The next worker reached a separate issue.', approach: null });
        await x.perform();
        x.reopen();
        expect(x.run).toHaveBeenCalledTimes(3);
        expect(x.job).toMatchObject({ status: 'blocked', stage: 'implement', worktree, branch });
        const assignment = JSON.parse(readFileSync(resolve(x.store.dataRoot, 'sessions', 'writer-3', 'assignment.json'), 'utf8'));
        expect(assignment).toMatchObject({ scope: { worktree } });
        expect(assignment.claimId).not.toBe(x.store.state.workLog?.find(work => work.id === 'writer-2')?.claimId);
        expect(x.store.getEffect(effectId)).toEqual(effect);
        expect(x.f.state.mutations).toHaveLength(mutations + 1);
        const successor = structuredClone(x.job);
        await expect(repeatRefusal(x.delivery, x.job, origin, original.result)).resolves.toBe(true);
        expect(x.job).toEqual(successor);
        expect(x.run).toHaveBeenCalledTimes(3);
        expect(x.f.state.mutations).toHaveLength(mutations + 1);
    } finally { x.upstream.close(); }
});

test.each(['lane move', 'worker launch'])('checkout branch advancing during the final Git read holds %s', async boundary => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready'; await x.poll(); x.reopen();
        const mutations = x.f.state.mutations.length, execute = x.delivery.execute;
        let revisions = 0, armed = false, changed = false;
        x.delivery.execute = async (program, args, options) => {
            if (args[1] === 'graphql' && options?.readOnly && options.input?.includes('updatedAt optionId')) {
                if (boundary === 'lane move' && ++revisions === 2 || boundary === 'worker launch' &&
                    card.status === 'progress' && options.input.includes('assignees(first:100)')) armed = true;
            }
            if (armed && !changed && program === 'git') {
                if (args[0] === 'rev-parse' && args[1] === 'HEAD') {
                    const stale = await execute(program, args, options);
                    x.f.state.local.head = '1'.repeat(40); changed = true;
                    return stale;
                }
                if (args.includes('--porcelain=v2')) { x.f.state.local.head = '1'.repeat(40); changed = true; }
            }
            return execute(program, args, options);
        };
        await x.perform(); x.reopen();
        expect(changed).toBe(true);
        expect(x.job.status).toBe('blocked');
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(mutations + Number(boundary === 'worker launch'));
    } finally { x.upstream.close(); }
});

test.each(['pending prerequisite', 'owner withdrawn during discovery'])('declined Backlog pickup keeps the candidate until an eligible poll (%s)', async mode => {
    const x = refusalFixture();
    try {
        x.store.state.coordination!.pickup!.status = 'Backlog';
        await x.perform(); x.reopen();
        const parked = structuredClone(x.job.parked), step = structuredClone(x.job.steps[0]), worktree = x.job.worktree;
        expect(step.implementRefusal?.card?.pickup).toBe('Backlog');
        const card = x.f.state.cards[0];
        card.status = 'backlog'; card.editedAt = '2026-11-01T12:00:00Z';
        if (mode.startsWith('owner')) x.closed(x.proposed);
        const before = x.f.state.mutations.length, calls = x.f.state.calls.length;
        expect((await x.poll(undefined, () => { if (mode.startsWith('owner')) x.f.state.issue.assignees = []; })).error).toBe('');
        x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', parked, steps: [step], worktree });
        expect(x.job.backlogRetired).toBeFalsy();
        expect(x.job.candidateCleanup).toBeUndefined();
        expect(existsSync(worktree)).toBe(true);
        expect(x.f.state.calls.slice(calls).filter(line => /worktree remove|branch -D/.test(line))).toEqual([]);
        expect(x.f.state.mutations).toHaveLength(before);
        expect(x.store.state.events.filter(e => e.kind === 'delivery-resumed')).toHaveLength(0);
        if (mode.startsWith('owner')) x.f.state.issue.assignees = [{ login: 'JFusco' }];
        else x.closed(x.proposed);
        expect((await x.poll()).error).toBe('');
        expect((await x.poll()).error).toBe('');
        expect(x.job.status).toBe('queued');
        expect(x.store.state.events.filter(e => e.kind === 'delivery-resumed')).toHaveLength(1);
        expect(x.job.worktree).toBe(worktree);
        await x.perform();
        expect(x.run).toHaveBeenCalledTimes(2);
    } finally { x.upstream.close(); }
});

test.each(['at entry', 'during Status read'])('a linked PR hold %s keeps its park until one later pickup', async timing => {
    const x = refusalFixture(), held = 'GH-4242', previous = HOLDS[held];
    try {
        x.job.existingPR = true; x.job.pr = 4242; x.job.automaticStatus = '';
        const repo = { full_name: x.store.project.repository };
        x.job.prUrl = 'https://github.com/' + repo.full_name + '/pull/4242';
        x.f.state.prs.push({ number: 4242, html_url: x.job.prUrl, state: 'open', draft: true, title: 'Synthetic linked pull request',
            body: 'Closes #5', head: { ref: x.job.branch, sha: x.job.candidateBase, repo },
            base: { ref: x.store.project.target, sha: x.job.candidateBase, repo }, merged_at: null, updated_at: x.store.clock.now().toISOString() });
        x.f.state.cards[0].status = 'progress'; x.delivery.mergedOutside = async () => false;
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const parked = structuredClone(x.job.parked), mutations = x.f.state.mutations.length;
        x.f.state.cards[0].status = 'ready';
        const execute = x.delivery.execute;
        let read = false;
        if (timing === 'at entry') HOLDS[held] = 'Await owner decision';
        x.delivery.execute = async (program, args, options) => {
            const reply = await execute(program, args, options);
            if (options?.input?.includes('assignees(first:100)') && options.input.includes('updatedAt optionId')) {
                read = true;
                if (timing === 'during Status read') HOLDS[held] = 'Await owner decision';
            }
            return reply;
        };
        expect((await x.poll()).error).toBe('');
        expect(read).toBe(timing === 'during Status read');
        x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', parked });
        expect(x.job.refusalPickup).toBeUndefined();
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.store.state.events.filter(e => e.kind === 'delivery-resumed')).toHaveLength(0);
        expect(x.job.steps[parked!.refusalStep!].implementRefusal?.resumed).toBeUndefined();
        delete HOLDS[held];
        expect((await x.poll()).error).toBe('');
        const grant = structuredClone(x.job.refusalPickup);
        expect(grant).toMatchObject({ step: parked!.refusalStep, lane: 'Ready' });
        expect((await x.poll()).error).toBe('');
        x.reopen();
        expect(x.job).toMatchObject({ status: 'queued', refusalPickup: grant });
        expect(x.job.parked).toBeUndefined();
        expect(x.store.state.events.filter(e => e.kind === 'delivery-resumed')).toHaveLength(1);
        expect(x.run).toHaveBeenCalledTimes(1);
    } finally {
        if (previous === undefined) delete HOLDS[held]; else HOLDS[held] = previous;
        x.upstream.close();
    }
});

test.each(['quota clears', 'owner withdraws', 'revision changes', 'recorded Codex inventory wait', 'generic quota wait', 'ambiguous error'])(
    'pickup reuses the original move only after a bound pre-worker runtime wait (%s)', async mode => {
        vi.stubEnv('TMPDIR', realpathSync(tmpdir()));
        const x = refusalFixture(), deliverySettings = LOCAL_BINDINGS.delivery;
        try {
            await x.perform(); x.reopen(); x.closed(x.proposed);
            const card = x.f.state.cards[0];
            card.status = 'ready'; card.editedAt = '2026-11-01T12:00:00Z';
            expect((await x.poll()).error).toBe('');
            expect(x.job.status).toBe('queued');
            x.reopen();
            const workerCount = () => x.store.state.workLog!.filter(work => work.requestId === x.job.id && work.stage === 'github-implement').length;
            const originalWorkers = workerCount(), mutations = x.f.state.mutations.length;
            const recorded = mode === 'recorded Codex inventory wait';
            const now = x.store.clock.now(), clock = vi.spyOn(x.store.clock, 'now').mockReturnValue(now);
            const until = new Date(now.getTime() + (recorded ? 60 * 60_000 : 1000)).toISOString();
            const observation = { worker: 'quota-observation', project: x.store.project.id, account: 'a'.repeat(64),
                at: now.toISOString(), until, replaySafe: true, window: 'five_hour' as const, basis: 'provider' as const };
            const commands: string[] = [];
            if (mode === 'generic quota wait' || mode === 'ambiguous error') {
                x.run.mockImplementationOnce(async () => {
                    if (mode === 'ambiguous error') throw new Error('Worker launch status unavailable');
                    throw new QuotaWait(observation, 'Generic quota limit');
                });
            } else {
                // Both quota exits go through Agents.run and its actual selection and beginWork boundaries.
                LOCAL_BINDINGS.delivery = { quotaRoutes: recorded
                    ? [{ stage: 'implement', role: 'developer', provider: 'codex', model: 'gpt-6-astra', effort: 'high' }] : [] };
                const observations = new QuotaObservations(x.store.db);
                observations.record(observation);
                const agents = new Agents(x.store, async (program, args) => {
                    commands.push(program + ' ' + args[0]);
                    if (program === 'codex' && args[0] === 'login') return 'Logged in using ChatGPT';
                    if (program === 'codex' && args[0] === 'mcp') throw new Error('Synthetic Codex inventory unavailable');
                    throw new Error('Unexpected provider command');
                });
                agents.quota = new QuotaRouting(observations, async () => ({ key: observation.account, projects: x.f.root }));
                x.delivery.engine.agents = agents;
            }
            await x.perform(); x.reopen();
            expect(commands).toEqual(recorded ? ['codex login', 'codex mcp'] : []);
            const effectId = 'harness:' + x.job.id + ':refusal-pickup:0:lane:' + card.id;
            const move = x.store.getEffect(effectId);
            expect(move).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
            expect(card.status).toBe('progress');
            expect(x.f.state.mutations).toHaveLength(mutations + 1);
            expect(workerCount()).toBe(originalWorkers + Number(recorded));
            if (mode === 'ambiguous error') {
                expect(x.job.status).toBe('blocked');
                expect(x.job.accountQuotaWait).toBeUndefined();
            } else {
                expect(x.job.status).toBe('queued');
                const detail = recorded ? 'Codex login or tool inventory unavailable.' : mode === 'generic quota wait'
                    ? 'Generic quota limit' : 'No qualified Codex route for this assignment.';
                expect(x.job.accountQuotaWait).toMatchObject({ worker: observation.worker, stage: 'implement', unavailable: recorded, detail,
                    until: recorded ? new Date(now.getTime() + 15 * 60_000).toISOString() : until });
            }
            if (recorded) expect(x.store.state.workLog?.find(work => work.quotaWriter && work.requestId === x.job.id)).toMatchObject({
                stage: 'github-implement', status: 'failed', failure: { category: 'provider-limit', dispatched: false } });
            if (recorded || mode === 'generic quota wait' || mode === 'ambiguous error') {
                expect(x.job.refusalPickup?.dispatched).toBe(true);
                expect(x.job.refusalPickup?.quotaMove).toBeUndefined();
                return;
            }
            expect(x.job.refusalPickup).toMatchObject({ quotaMove: { effect: effectId } });
            expect(x.job.refusalPickup?.dispatched).toBeFalsy();
            clock.mockReturnValue(new Date(Date.parse(until) + 1));
            // Without a structured decision the second refusal stays local, so any further write would be the pickup's.
            x.raw.resolution = null;
            if (mode === 'owner withdraws') x.f.state.issue.assignees = [];
            if (mode === 'revision changes') card.editedAt = '2026-12-01T12:34:56Z';
            await x.perform(); x.reopen();
            expect(x.store.getEffect(effectId)).toEqual(move);
            expect(x.f.state.mutations).toHaveLength(mutations + 1);
            expect(workerCount()).toBe(originalWorkers + Number(mode === 'quota clears'));
            if (mode === 'quota clears') expect(x.job.steps.at(-1)?.workerId).toBe('writer-2');
            else expect(x.job.status).toBe('blocked');
        } finally {
            if (deliverySettings === undefined) delete LOCAL_BINDINGS.delivery; else LOCAL_BINDINGS.delivery = deliverySettings;
            vi.restoreAllMocks(); vi.unstubAllEnvs(); x.upstream.close();
        }
    });

test('triage tracker keeps a human lane chosen during Status preflight', async () => {
    const f = fakeGitHub();
    f.store.state.coordination!.triage = { enabled:true, generation:1, assignee:'JFusco' };
    f.state.cards[0].status = '';
    let guards = 0;
    const issue = { number:5, nodeId:'issue-node', url:f.issueUrl };
    await expect(ensureReviewCards(f.store, f.execute, { id:'tracker' }, issue, 9, 'Ready', () => {
        if (++guards === 2) f.state.cards[0].status = 'progress';
    })).rejects.toThrow(/Status changed/);
    expect(f.state.cards[0].status).toBe('progress');
    expect(f.state.mutations).toEqual([]);
});

test('triage tracker reads back the original In review Effect after reopen', async () => {
    const f = fakeGitHub(5, {onDisk:true}), issue = { number:5, nodeId:'issue-node', url:f.issueUrl };
    const record = {id:'tracker'}, id = 'harness:tracker:card-status:issue-card';
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    await expect(ensureReviewCards(f.store, f.execute, record, issue, 9, 'Ready', () => {})).rejects.toThrow();
    expect(f.store.getEffect(id)).toMatchObject({status:'uncertain',payload:{lane:'In review'}});
    expect(f.state.cards[0].status).toBe('review');
    f.state.loseResponse = () => false;
    const { store } = f.reopen();
    store.state.coordination!.triage = { enabled:true, generation:1, assignee:'JFusco' };
    await ensureReviewCards(store, f.execute, record, issue, 9, 'Ready', () => {});
    expect(store.getEffect(id)).toMatchObject({status:'verified',payload:{lane:'In review'},receipt:{lane:'In review'}});
    expect(f.state.mutations).toHaveLength(1);
});
