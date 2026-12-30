import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../support/fake-github';
import { dependency, refusalFixture } from '../support/refusal-fixture';
import { APPROACH_GUARD_REJECTION, nextJobStage } from '../../../../server/delivery/pipeline/approach';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync } from 'node:fs';
import * as ownedArtifact from '../../../../server/store/owned-artifact';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { checkoutIdentity } from '../../../../server/delivery/pipeline/technical-review/checkout';
import type { StageContext } from '../../../../server/delivery/pipeline/accept-stage-result';
import { activeImplementRefusal } from '../../../../src/work/implement-refusal';
import { stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
import { observedRefusal, repeatRefusal, retainBlockedRefusal } from '../../../../server/delivery/pipeline/blocked-implement-refusal';
import { readablePreview } from '../../../../src/work/readable-blocker';
import { pmQueueItems } from '../../../../src/work/pm-queue';
import { writerOutbox } from '../../../../server/conversations/writer-outbox';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import type { OfficeSnapshot } from '../../../../src/shared';
afterEach(cleanupFakes);

const reviewNotice = 'The Office kept the required checks. Before reducing review or verification, check what failed, address the findings and confirm which changes went through';

function views(x: ReturnType<typeof refusalFixture>, writer = false, progression?: OfficeSnapshot['progression']) {
    const job = x.job;
    const teamQueue: NonNullable<OfficeSnapshot['teamQueue']> = [{ project: x.store.project.id, projectName: 'Fixture', job,
        ...(writer && { writerRecovery: { phase: 'Read back the writer', detail: 'Inspect the saved attempt', next: 'Read the writer evidence',
            owner: 'Morgan' as const } }) }];
    const pm = pmQueueItems({ ...x.store.state, teamQueue, progression }).find(row => row.id === 'delivery:' + job.id)!;
    const outbox = writerOutbox(x.store, x.store.state, teamQueue).filter(row => row.id === 'ticket-job:' + job.id);
    return { pm, outbox };
}

test('the ordinary pump parks a refused blocked writer once with all of its evidence and shows the team-owned wait after reopen', async () => {
    const x = refusalFixture();
    try {
        const effective = structuredClone(x.job.approach);
        await x.perform(true);
        expect(x.job.detail).toContain(x.raw.blocker);
        expect(x.job.parked).toMatchObject({ published: true, stage: 'implement', refusalStep: 0 });
        expect(x.f.state.mutations.filter(m => m.target === 'project' || m.target.endsWith('/comments')).map(m => m.target)).toEqual(['project', expect.stringMatching(/comments$/), 'project']);
        x.reopen();
        const step = x.job.steps[0], decision = step.implementRefusal!;
        expect(step.result).toEqual(x.raw);
        expect(x.job.approach).toEqual(effective);
        expect(x.job.decisions).toBeUndefined();
        expect(nextJobStage({ ...x.job })).toBe('review');
        expect(x.job.prerequisites).toEqual([x.previous, x.proposed]);
        expect(x.job.head).toBe('');
        expect(step.workerId).toBe('writer-1');
        expect(decision.reason).toBe(APPROACH_GUARD_REJECTION);
        const { pm, outbox } = views(x);
        for (const words of [x.raw.blocker, 'brain issue 376']) {
            expect(pm.detail).toContain(words); expect(outbox[0].detail).toContain(words);
        }
        expect(outbox[0].detail).toContain(APPROACH_GUARD_REJECTION);
        expect(pm.detail).toContain(reviewNotice);
        expect(readablePreview(outbox[0].detail)).toContain('The Office kept the required checks.');
        expect(outbox).toHaveLength(1);
        expect(outbox[0]).toMatchObject({ status: 'watching', role: 'pm', nextAction: expect.stringContaining('pickup') });
        expect(currentOutbox(x.store).some(a => a.id === outbox[0].id && a.status === 'open')).toBe(false);
        const origin = { claim: decision.claim, workers: ['writer-1'], writer: 'writer-1' };
        const before = JSON.stringify(x.job), mutations = x.f.state.mutations.length;
        await expect(repeatRefusal(x.delivery, x.job, origin, structuredClone(x.raw))).resolves.toBe(true);
        expect(JSON.stringify(x.job)).toBe(before);
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(() => observedRefusal(x.job, origin, { ...x.raw, summary: 'different' })).toThrow('different evidence');
        expect(observedRefusal(x.job, { ...origin, workers: ['another-writer'] }, x.raw)).toBe(false);
    } finally { x.upstream.close(); }
});

test.each(['nonqualifying', 'missing project', 'bad issue number', 'alias self-reference', 'cycle', 'overflow', 'ambiguous writer', 'Jira PR'])(
    '%s retains its blocker without publishing or scheduling a stopped-card write', async mode => {
        const x = refusalFixture();
        try {
            if (mode === 'nonqualifying') x.raw.resolution = null;
            if (mode === 'missing project') x.raw.prerequisites![0].target.projectId = 'unavailable';
            if (mode === 'bad issue number') x.raw.prerequisites![0].target.id = 'issue:pr:bad';
            if (mode === 'overflow') x.raw.prerequisites = Array.from({ length: 20 }, (_, i) => dependency('brain', String(i + 1)));
            if (mode === 'ambiguous writer') x.workers(2);
            if (mode === 'alias self-reference') x.raw.prerequisites = [{ ...x.proposed, condition: 'job-completed', target: { projectId: x.store.project.id, kind: 'delivery', id: x.job.key } }];
            if (mode === 'cycle') x.upstream.state.coordination!.jobs = [{ ...structuredClone(x.job), key: 'GH-376', id: 'other',
                prerequisites: [{ ...x.proposed, condition: 'job-completed', target: { projectId: x.store.project.id, kind: 'delivery', id: x.job.key } }] }];
            if (mode === 'Jira PR') x.raw.prerequisites = [{ ...x.proposed, target: { projectId: 'cec', kind: 'pr', id: '1' }, condition: 'pr-merged' }];
            await x.perform();
            x.reopen();
            expect(x.job).toMatchObject({ status: 'blocked', stop: { kind: 'unclassified' }, prerequisites: [x.previous] });
            expect(x.job.steps[0].result).toEqual(x.raw);
            expect(x.job.parked).toBeUndefined();
            scheduleStoppedCards(x.store);
            expect(x.job.stoppedCard).toBeUndefined();
            const { pm, outbox } = views(x, true);
            expect(outbox[0].detail).toContain(APPROACH_GUARD_REJECTION);
            expect(pm.detail).toContain(x.raw.blocker);
            expect(pm.detail).toContain(reviewNotice);
            expect(readablePreview(outbox[0].detail)).toContain(x.raw.blocker);
            expect(readablePreview(outbox[0].detail)).toContain('The Office kept the required checks.');
            if (mode === 'nonqualifying')
                expect(readablePreview(outbox[0].detail)).toContain('No eligible new board decision');
            expect(outbox[0].detail).toContain('Inspect the saved attempt');
            expect(x.f.state.comments).toHaveLength(0);
            expect(x.f.state.cards[0].status).toBe('progress');
        } finally { x.upstream.close(); }
    });

test('a changed returned prerequisite lacks the completed writer’s proof and is retained as a local stop', async () => {
    const x = refusalFixture();
    try {
        const write = x.run.getMockImplementation()!;
        x.run.mockImplementation(async () => ({ ...await write(), prerequisites: [dependency('brain', '99')] }));
        await x.perform();
        x.reopen();
        const step = x.job.steps[0];
        const original = JSON.parse(readFileSync(resolve(x.store.dataRoot, 'sessions', 'writer-1', 'result.json'), 'utf8'));
        expect(original.result.prerequisites).toEqual([x.proposed]);
        expect(step.result.prerequisites).toEqual([dependency('brain', '99')]);
        expect(step.nativeResultSha256).toBeUndefined();
        expect(step.implementRefusal!.diagnostic).toMatch(/originating developer/);
        expect(x.job.parked).toBeUndefined();
        expect(x.f.state.comments).toHaveLength(0);
        expect(x.f.state.cards[0].status).toBe('progress');
    } finally { x.upstream.close(); }
});

test.each(['sealed', 'substituted'])('only the %s worker result is checked against the original completion', async mode => {
    const x = refusalFixture(), read = ownedArtifact.readBoundedBytesNoFollowSync;
    const dir = resolve(x.store.dataRoot, 'sessions', 'writer-1');
    const resultPath = resolve(dir, 'result.json'), completionPath = resolve(dir, 'execution-completion.json');
    const replacement = { ...x.raw, prerequisites: [dependency('brain', '99')] };
    let substituted = false;
    const spy = vi.spyOn(ownedArtifact, 'readBoundedBytesNoFollowSync').mockImplementation((path, ...options) => {
        const value = read(path, ...options);
        if (path === completionPath && 'bytes' in value) {
            const output = JSON.parse(readFileSync(resultPath, 'utf8'));
            writeFileSync(resultPath, JSON.stringify({ ...output, result: replacement }));
            substituted = true;
        }
        return value;
    });
    try {
        const run = x.run.getMockImplementation()!;
        x.run.mockImplementation(async () => {
            const result = await run();
            return mode === 'sealed' ? result : replacement;
        });
        await x.perform();
        expect(substituted).toBe(true);
        expect(x.f.state.comments).toHaveLength(Number(mode === 'sealed'));
        expect(x.job.steps[0].result.prerequisites).toEqual(mode === 'sealed' ? [x.proposed] : replacement.prerequisites);
        expect(x.job.parked?.published ?? false).toBe(mode === 'sealed');
    } finally { spy.mockRestore(); x.upstream.close(); }
});

test('a later implement stop supersedes a locally retained refusal without another worker step', async () => {
    const x = refusalFixture();
    try {
        x.raw.resolution = null;
        let firstCommitted: typeof x.job | undefined;
        const transaction = x.store.transaction.bind(x.store);
        x.store.transaction = operation => {
            const result = transaction(operation);
            if (!x.store.db.isTransaction && !firstCommitted && x.job.steps[0]?.implementRefusal)
                firstCommitted = structuredClone(x.job);
            return result;
        };
        await x.perform();
        expect(firstCommitted).toMatchObject({ status: 'blocked', stop: { kind: 'unclassified', implementRefusalStep: 0 },
            prerequisites: [x.previous], steps: [{ stage: 'implement', result: x.raw }] });
        expect(firstCommitted?.parked).toBeUndefined();
        x.reopen();
        const projection = () => views(x, true, [{ work: { projectId: x.store.project.id, kind: 'delivery', id: x.job.id },
            stage: 'implement', rank: 0, enqueuedAt: '', eligibility: { state: 'blocked', reason: 'Read back the upstream issue',
                owner: 'Morgan', cause: 'dependency', nextCheckAt: null } }]);
        for (const detail of [x.raw.blocker, reviewNotice, 'Inspect the saved attempt',
            'Check the upstream issue']) expect(projection().pm.detail).toContain(detail);
        expect(projection().pm.next).toBe('Read the writer evidence');
        expect(stoppedCardEligible(x.store, x.job)).toBe(false);
        x.job.status = 'queued';
        x.f.state.issue.assignees = [];
        await x.perform();
        expect(x.job.steps).toHaveLength(1);
        expect(activeImplementRefusal(x.job)).toBeUndefined();
        expect(projection().pm.detail).not.toContain(x.raw.blocker);
        expect(stoppedCardEligible(x.store, x.job)).toBe(true);
    } finally { x.upstream.close(); }
});

test.each(['reducing', 'non-reducing'])('a blocked writer without prerequisites parks with its own reason after a %s approach proposal', async proposal => {
    const x = refusalFixture();
    try {
        const effective = structuredClone(x.job.approach);
        x.raw.prerequisites = null;
        if (proposal === 'non-reducing') {
            x.raw.approach = { ...effective!, plan: 'brief', checks: ['pnpm test', 'pnpm build'], reason: 'Expand planning and checks' };
        }
        await x.perform(); x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', detail: 'Decision needed: ' + x.raw.blocker, prerequisites: [x.previous],
            parked: { stage: 'implement', reason: x.raw.blocker, published: true } });
        expect(x.job.parked!.refusalStep).toBeUndefined();
        expect(x.job.steps).toHaveLength(1);
        expect(x.job.steps[0].result).toEqual(x.raw);
        expect(x.job.steps[0].implementRefusal).toBeUndefined();
        expect(x.job.stop?.implementRefusalStep).toBeUndefined();
        expect(x.job.approach).toEqual(effective);
        expect(x.job.decisions).toBeUndefined();
        expect(x.f.state.comments).toHaveLength(1);
        expect(JSON.stringify(x.f.state.comments[0])).toContain(x.raw.blocker);
        expect(x.f.state.cards[0].status).toBe('block');
        expect(JSON.stringify(x.job)).not.toContain(APPROACH_GUARD_REJECTION);
    } finally { x.upstream.close(); }
});

test.each(['a named prerequisite', 'no prerequisite'])('a project without hands-off stops on the worker\u2019s own blocker with %s, with no refusal and no park', async mode => {
    const x = refusalFixture();
    try {
        // A distinct synthetic project uses the default manual policy.
        x.store.project.id = 'manual-project';
        x.job.automaticStatus = '';
        if (mode === 'no prerequisite') x.raw.prerequisites = null;
        const effective = structuredClone(x.job.approach);
        await x.perform(); x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', detail: 'Error: ' + x.raw.blocker, prerequisites: [x.previous] });
        expect(x.job.steps).toHaveLength(1);
        expect(x.job.steps[0].result).toEqual(x.raw);
        expect(x.job.steps[0].implementRefusal).toBeUndefined();
        expect(x.job.stop?.implementRefusalStep).toBeUndefined();
        expect(x.job.approach).toEqual(effective);
        expect(x.job.decisions).toBeUndefined();
        expect(JSON.stringify(x.job)).not.toContain(APPROACH_GUARD_REJECTION);
        expect(views(x, true).pm.detail).toContain(x.raw.blocker);
        expect(x.job.parked).toBeUndefined();
        expect(x.f.state.comments).toHaveLength(0);
        expect(x.f.state.mutations).toHaveLength(0);
    } finally { x.upstream.close(); }
});

test('concurrent observations across the linked PR read preserve the later disposition and publish both cards once', async () => {
    const x = refusalFixture();
    try {
        x.job.existingPR = true; x.job.pr = 42; x.job.automaticStatus = '';
        x.f.state.cards[0].status = 'progress';
        x.f.state.cards.push({ id: 'pr-card', kind: 'PullRequest', number: 42, status: 'progress' });
        let observations = 0, later: string | undefined;
        x.delivery.mergedOutside = async () => {
            if (++observations > 1) return false;
            const { id, stage, head, branch, worktree, candidateBase } = x.job;
            const context: StageContext = { job: x.job, result: structuredClone(x.raw), beforeWorkers: new Set<string>(),
                candidateAtStart: JSON.stringify({ id, stage, head, branch, worktree }), candidateBaseAtStart: candidateBase,
                refusalCheckout: checkoutIdentity(worktree), inputSha256: deliveryInputSha256(x.store, x.job.key),
                dependencyStores: x.stores, project: x.store.project, root: x.f.root, issue: x.f.state.issue,
                role: 'developer', continuation: undefined, reviewStart: undefined, technicalPhase: false };
            expect(await retainBlockedRefusal(x.delivery, context, new Error(APPROACH_GUARD_REJECTION), {})).toBe('retained');
            x.job.detail = 'Current disposition after publication';
            x.job.updatedAt = '2026-11-30T01:23:45Z';
            x.job.stop = { at: x.job.updatedAt, kind: 'hold' };
            later = JSON.stringify(x.job);
            return false;
        };
        await x.perform();
        expect(observations).toBe(2);
        expect(JSON.stringify(x.job)).toBe(later);
        expect(x.job.steps).toHaveLength(1);
        expect(x.job.parked?.published).toBe(true);
        expect(x.f.state.cards.map(card => card.status)).toEqual(['block', 'block']);
        expect(x.f.state.comments).toHaveLength(1);
        expect(x.f.state.mutations.map(write => write.target)).toEqual([expect.stringMatching(/comments$/), 'project', 'project']);
    } finally { x.upstream.close(); }
});

test.each(['linked PR read', 'board read', 'after comment'])('displacing the implement claim during the %s leaves the successor untouched', async boundary => {
    const x = refusalFixture();
    try {
        x.job.existingPR = true; x.job.pr = 42; x.job.automaticStatus = '';
        x.f.state.cards[0].status = 'progress';
        let successor: typeof x.job | undefined;
        const displace = () => {
            x.store.finishClaim(currentAssignment()!.claim.id, 'completed');
            const updatedAt = '2026-11-30T01:23:45Z';
            Object.assign(x.job, { stage: 'review', status: 'queued', detail: 'Successor review',
                updatedAt, stop: { at: updatedAt, kind: 'hold' } });
            x.store.save();
            successor = structuredClone(x.job);
        };
        x.delivery.mergedOutside = async () => { if (boundary === 'linked PR read') displace(); return false; };
        const execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            const response = await execute(program, args, options);
            if (!successor && x.job.parked?.refusalStep === 0 && args[1] === 'graphql' &&
                (boundary === 'board read' || boundary === 'after comment' && x.f.state.comments.length === 1)) displace();
            return response;
        };
        await claimedDelivery(x.store, x.job, () => x.delivery.step(x.job, x.stores));
        expect(successor).toBeDefined();
        expect(x.job).toEqual(successor);
        expect(x.job.steps).toHaveLength(Number(boundary !== 'linked PR read'));
        expect(x.f.state.comments).toHaveLength(Number(boundary === 'after comment'));
        expect(x.f.state.mutations).toHaveLength(Number(boundary === 'after comment'));
        if (boundary === 'after comment') expect(x.store.getEffect('harness:' + x.job.id + ':park-comment:1')?.status).toBe('verified');
    } finally { x.upstream.close(); }
});

test('In progress as the pickup lane leaves an actionable local refusal before publication', async () => {
    const x = refusalFixture();
    try {
        x.store.state.coordination!.pickup!.status = 'In progress';
        await x.perform(); x.reopen();
        expect(x.job.status).toBe('blocked');
        expect(views(x).pm.detail).toContain('Configure a pickup lane other than In progress');
        expect(x.job.parked).toBeUndefined();
        expect(x.job.prerequisites).toEqual([x.previous]);
        expect(x.f.state.comments).toHaveLength(0);
        const writes = x.f.state.mutations.length;
        await x.poll();
        expect(x.f.state.mutations).toHaveLength(writes);
        expect(x.run).toHaveBeenCalledTimes(1);
    } finally { x.upstream.close(); }
});

test('a published provider wait names the configured pickup lane across reopen', async () => {
    const x = refusalFixture();
    try {
        x.store.state.coordination!.pickup!.status = 'Selected for development';
        x.f.state.lanes.push({ id: 'selected', name: 'Selected for development' });
        await x.perform(); x.reopen();
        const { pm, outbox } = views(x);
        for (const detail of [x.job.parked!.instruction, x.f.state.comments[0].body, pm.next, outbox[0].nextAction]) {
            expect(detail).toContain('Selected for development');
            expect(detail).toContain('Morgan rechecks');
        }
    } finally { x.upstream.close(); }
});
