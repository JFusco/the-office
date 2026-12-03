import { afterEach, describe, expect, test, vi } from 'vitest';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import * as gitHubWrite from '../../../../../server/github/identity/write-boundary';
import { freshFixture } from './fixture';
import { admitFreshTarget } from '../../../../../server/delivery/recovery/fresh-target/admit';
import { cleanupFakes } from '../../support/fake-github';
import { conflictRefreshesUsed } from '../../../../../server/delivery/repairs/conflict-refresh-budget';
import { HOLDS, LOCAL_BINDINGS } from '../../../../../server/office/config';
import { freshTargetRunnable } from '../../../../../server/delivery/recovery/fresh-target/stage';
import { resumingDraft } from '../../../../../server/delivery/recovery/unsent-draft/resume';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../../../server/scheduling/scheduler';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import { readFileSync } from 'node:fs';
import { pushBinding } from '../../../../../server/delivery/recovery/fresh-target/push';
import { runFreshTargetStage } from '../../../../../server/delivery/recovery/fresh-target/run';
import * as draftStage from '../../../../../server/delivery/publication/draft-stage';
import type { TicketJob } from '../../../../../src/shared';
import { stoppedWriterRun } from '../../../../../server/delivery/attempts/restart-writer';

vi.mock(import('../../../../../server/delivery/recovery/attributed-writer/original'),async load=>{
    const actual=await load();
    return {...actual,original:{...actual.original}};
});
vi.mock(import('../../../../../server/workers/worker-completion'),async load=>{
    const actual=await load();
    return {...actual,offlineNativeEvidence:(...[store,worker,cwd,,output]:Parameters<typeof actual.offlineNativeEvidence>)=>
        actual.offlineNativeEvidence(store,worker,cwd,{codex:resolve(store.dataRoot,'codex-rollouts'),claude:resolve(store.dataRoot,'claude-rollouts')},output)};
});
afterEach(()=>{delete LOCAL_BINDINGS.delivery;vi.restoreAllMocks();vi.unstubAllEnvs();cleanupFakes();});

const { freshReviewMoveId } = draftStage;
type Fixture=Awaited<ReturnType<typeof freshFixture>>;
function stoppedSelectors(f:Fixture) {
    const job=f.job,grant=job.freshTarget!;
    const project=()=>scheduledWork({store:f.store,engine:f.engine,coordinator:f.f.coordinator,conversations:{}} as never,new Map([[f.store.project.id,f.store]]))
        .find(item=>item.work.kind==='delivery' && item.work.id===job.id);
    f.store.transaction(()=>{
        delete job.freshTarget;
        // An older reader ignores the grant field. Its delivery and stopped-card selectors see this same row.
        expect(job.status==='queued' || resumingDraft(job)).toBe(false);
        expect(project()?.eligibility.state).not.toBe('runnable');
        scheduleStoppedCards(f.store);
        expect(job.stoppedCard?.phase).toBe('commented');
        expect(f.store.state.coordination?.requests?.filter(r=>r.status==='queued')).toHaveLength(0);
        job.freshTarget=grant;
    });
    expect(freshTargetRunnable(job)).toBe(true);
    const row=project();
    expect(row?.eligibility.state,row?.eligibility.reason).toBe('runnable');
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination?.requests?.filter(r=>r.status==='queued')).toHaveLength(0);
}
async function reviewed(f:Fixture) {
    await f.admit(); await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('review');
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('publish');
}
async function cardRequest(f:Fixture) {
    scheduleStoppedCards(f.store);
    const request=f.store.state.coordination!.requests!.find(r=>r.action==='reconcile-stopped-card')!;
    const claim=f.store.claimWork({projectId:f.store.project.id,kind:'reconciliation',id:request.id},'fixture',request.action,'delivery')!;
    request.status='working';
    try {await withAssignment(claim,'delivery',()=>runStoppedCardRequest(f.delivery,request)); request.status='completed';}
    catch (error) { request.status = 'blocked'; throw error; }
    finally {f.store.finishClaim(claim.id,'completed');f.store.save();}
}

async function deliveryPoll(f: Fixture, afterClaim?: () => void, execute = f.execute) {
    const { store, engine } = f;
    const coordinator = new Coordinator(store, engine, execute);
    coordinator.sessionBridge = f.delivery.sessionBridge as Coordinator['sessionBridge'];
    const items = scheduledWork({ store, engine, coordinator, conversations: {} as never }, coordinator.dependencyStores());
    if (afterClaim) {
        const item = items.find(item => item.work.kind === 'delivery' && item.work.id === f.job.id)!;
        const execute = item.execute;
        item.execute = () => { afterClaim(); return execute(); };
    }
    await new Scheduler(engine.capacity, store.clock).pump([{ store, items }]);
}

const isStatusRevisionRead = (program: string, args: string[], options?: Parameters<Fixture['execute']>[2]) =>
    program === 'gh' && args[1] === 'graphql' && options?.readOnly && options.input?.includes('updatedAt optionId');

const finalIntents = (f: Fixture, id: string) =>
    f.store.db.prepare('SELECT id FROM effects WHERE id = ? OR instr(id, ?) = 1').all(id, id + ':retry-');

test('reserves the original job once, retains the commented card and completes its ordered publication and return',async()=>{
    const f=await freshFixture(),history=structuredClone(f.job.steps),old=structuredClone(f.job.repairRelease);
    expect(conflictRefreshesUsed(f.job)).toBe(0);
    await f.admit(); f.reopen(); stoppedSelectors(f);
    expect(conflictRefreshesUsed(f.job)).toBe(1);
    const receipt=await f.admit(); expect(receipt?.id).toBe(f.job.freshTarget?.id);
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('review');
    f.reopen();stoppedSelectors(f);await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('publish');
    f.reopen();stoppedSelectors(f);
    expect(f.live.model).toBe(2);
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('return-card');
    expect(f.live.push).toBe(1);expect(f.live.moves).toBe(0);
    f.reopen();await cardRequest(f);
    expect(f.job.freshTarget?.phase).toBe('finish-draft');expect(f.live.card).toBe('progress');
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('complete');
    expect(f.live.card).toBe('review');expect(f.live.moves).toBe(2);expect(f.job.stage).toBe('prepare-pr');
    expect(f.job.steps.slice(0,history.length)).toEqual(history);
    expect(f.job.repairRelease).toEqual(old);expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test.each(['unchanged', 'moved HEAD'] as const)('reserves only the retained checkout after the last admission ownership refresh: %s', async drift => {
    const f = await freshFixture();
    let refreshes = 0;
    vi.spyOn(f.f.bridge, 'refresh').mockImplementation(async () => {
        await Promise.resolve();
        if (++refreshes === 2 && drift === 'moved HEAD') f.live.head = '8'.repeat(40);
        expect(f.f.bridge.forProject().ownership.status).toBe('clear');
    });
    const unchanged = drift === 'unchanged';
    if (unchanged) await f.admit();
    else await expect(f.admit()).rejects.toThrow(/retained checkout|candidate changed/i);
    const originalGrant = f.job.freshTarget?.id;
    f.reopen();
    expect(refreshes).toBe(2);
    if (unchanged) {
        expect(originalGrant).toBeTruthy();
        expect((await f.admit())?.id).toBe(originalGrant);
        expect(refreshes).toBe(2);
    } else {
        expect(f.job.freshTarget).toBeUndefined();
        expect(f.job.freshTargetHold?.reasons.join(' ')).toMatch(/retained checkout|candidate changed/i);
    }
    expect(conflictRefreshesUsed(f.job)).toBe(Number(unchanged));
    expect(f.live).toMatchObject({model: 0, moves: 0, push: 0});
});

test.each(['route','check','review head','card drift'])('holds %s after one ordinary admission',async fault=>{
    const f=await freshFixture();await f.admit();
    if(fault==='route')delete LOCAL_BINDINGS.delivery;
    if(fault==='check')f.live.omitLast=true;
    if(fault==='card drift')f.live.revision=new Date().toISOString();
    await f.run();
    if(fault==='review head'){f.live.reviewHead=f.input.retained;await f.run();}
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('held');
    expect(f.live.push).toBe(0);expect(f.live.moves).toBe(0);
    if(fault==='route' || fault==='card drift')expect(f.live.model).toBe(0);
    expect(f.job.stoppedCard?.phase).toBe('commented');expect(conflictRefreshesUsed(f.job)).toBe(1);
    expect(stoppedWriterRun(f.store,f.job)).toBeUndefined();
});

function pushIntents(f: Fixture) {
    return f.store.db.prepare(`SELECT id FROM effects WHERE json_extract(body,'$.operation')='git-push'
        AND json_extract(body,'$.target')=? AND json_extract(body,'$.payload.head')=?`)
        .all(f.store.project.repository + ':' + f.job.branch, f.integrated);
}

test.each(['before admission', 'during admission'])('refuses a withdrawn writer route %s without reserving an ordinary refresh', async when => {
    const f = await freshFixture();
    if (when === 'before admission') delete LOCAL_BINDINGS.delivery;
    let releaseReads = 0;
    await expect(f.admit(() => {
        if (++releaseReads === 2) delete LOCAL_BINDINGS.delivery;
        return f.serving;
    })).rejects.toThrow(/configured original writer route/);
    expect(releaseReads).toBe(when === 'before admission' ? 1 : 2);
    f.reopen();
    expect(f.job.freshTargetHold?.reasons.join(' ')).toMatch(/configured original writer route/);
    expect(f.job.freshTarget).toBeUndefined();
    expect(conflictRefreshesUsed(f.job)).toBe(0);
    expect(f.live.model).toBe(0);
    expect(f.live.push).toBe(0);
});

test.each(['passed', 'text', 'omitted chars', 'different session', 'nonzero', 'still running', 'input'] as const)(
    'checks accept only an exact successful empty-input session poll (%s)', async variant => {
        const f = await freshFixture();
        f.live.checkPoll = variant;
        await f.admit();
        await f.run();
        const passing = variant === 'passed' || variant === 'text' || variant === 'omitted chars';
        const episode = f.job.freshTarget!;
        expect(episode.phase, episode.failure?.reason).toBe(passing ? 'review' : 'held');
        if (passing) expect(episode.writer?.native).toBeTruthy();
        else {
            expect(episode.failure?.reason).toMatch(/Missing native exact-head command execution/);
            expect(episode.writer).toBeUndefined();
        }
        expect(f.live.model).toBe(1);
        expect(f.live.push).toBe(0);
    },
);

test.each(['cancelled writer', 'superseded review'] as const)('preserves the newer disposition for a %s', async displaced => {
    const f = await freshFixture();
    await f.admit();
    if (displaced === 'superseded review') await f.run();
    const disposition = {
        status: displaced === 'cancelled writer' ? 'cancelled' : 'interrupted',
        stage: 'prepare-pr', detail: 'New operator disposition',
        stop: { kind: 'unclassified', at: '2099-01-01T00:00:00Z' },
    } as const;
    let worker: string | undefined, successor: string | undefined;
    f.live.finished = () => {
        const claim = currentAssignment()!.claim;
        worker = f.store.state.workLog!.find(work => work.claimId === claim.id)?.id;
        f.store.transaction(() => {
            Object.assign(f.job, disposition);
            if (displaced === 'superseded review') {
                f.store.finishClaim(claim.id, 'interrupted');
                successor = f.store.claimWork(claim.work, 'successor fixture', disposition.stage, 'delivery')!.id;
                f.job.freshTarget!.currentClaim = successor;
            }
        });
    };
    await f.run();
    f.reopen();
    expect(f.job).toMatchObject(disposition);
    if (displaced === 'superseded review') {
        expect(successor).toBeDefined();
        expect(f.job.freshTarget?.currentClaim).toBe(successor);
        expect(f.store.activeClaims().some(claim => claim.id === successor)).toBe(true);
    } else expect(f.job.freshTarget?.writer).toBeUndefined();
    expect(worker).toBeDefined();
    expect(f.store.state.workLog?.find(work => work.id === worker)).toMatchObject({ status: 'completed', executionStatus: 'completed' });
    const result = JSON.parse(readFileSync(resolve(f.store.dataRoot, 'sessions', worker!, 'result.json'), 'utf8'));
    expect(result.result.commit).toBe(f.integrated);
    expect(f.live.push).toBe(0);
    expect(f.live.moves).toBe(0);
});

test.each(['unchanged', 'owner', 'writer'])('reopens the original prepared Effect for first dispatch with %s authority', async drift => {
    const f = await freshFixture();
    await reviewed(f);
    const id = 'harness:' + f.job.id + ':push:' + f.job.head;
    const checkpoint = resolve(f.f.root, 'before-first-push.sqlite');
    let captured = false;
    f.live.before = () => {
        if (!captured && f.store.getEffect(id)?.status === 'prepared') {
            f.store.db.prepare('VACUUM INTO ?').run(checkpoint);
            captured = true;
            throw new Error('interrupted before first dispatch');
        }
    };
    await f.run();
    expect(captured).toBe(true);
    expect(f.live.push).toBe(0);
    f.reopen(checkpoint);
    f.live.before = () => {};
    const effect = f.store.getEffect(id)!;
    expect(effect).toMatchObject({ id, status: 'prepared', dispatchedAt: '' });
    expect(f.job.freshTarget?.push).toEqual({ id, claim: f.job.freshTarget?.publicationClaim, prepared: pushBinding(effect) });
    expect(pushIntents(f)).toEqual([{ id }]);
    if (drift === 'owner') f.live.owner = 'Other';
    if (drift === 'writer') f.store.putEffect({ ...effect, writer: { ...effect.writer!, login: 'ChangedWriter' } });
    await f.run();
    expect(f.live.push).toBe(drift === 'unchanged' ? 1 : 0);
    await f.run();
    expect(f.live.push).toBe(drift === 'unchanged' ? 1 : 0);
    expect(pushIntents(f)).toEqual([{ id }]);
    expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(drift === 'unchanged' ? 'return-card' : 'held');
    if (drift === 'unchanged') expect(f.store.getEffect(id)?.status).toBe('verified');
});

test('settles the original push after target drift and holds further delivery', async () => {
    const f = await freshFixture();
    await reviewed(f);
    f.live.readback = false;
    await f.run();
    const id = f.job.freshTarget!.push!.id;
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    expect(f.job.freshTarget?.forwardResult?.effect).toBe(id);
    f.live.target = '9'.repeat(40);
    f.live.readback = true;
    f.reopen();
    await f.run();
    await f.run();
    expect(f.store.getEffect(id)).toMatchObject({ id, status: 'verified', receipt: { head: f.integrated } });
    expect(f.job.freshTarget).toMatchObject({ phase: 'held', failure: { reason: expect.stringMatching(/target moved/i) } });
    expect(f.job.stoppedCard?.phase).toBe('commented');
    expect(f.live.push).toBe(1);
    expect(pushIntents(f)).toEqual([{ id }]);
    expect(f.live.moves).toBe(0);
});

test('retains a dispatched uncertain push and requires a mutation revision for an uncertain card return',async()=>{
    const f=await freshFixture();await reviewed(f);f.live.readback=false;
    await f.run();expect(f.live.push).toBe(1);expect(f.store.getEffect(f.job.freshTarget!.push!.id)?.status).toBe('uncertain');
    f.reopen();f.live.readback=true;await f.run();
    expect(f.live.push).toBe(1); expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('return-card');
    f.live.before=(p,args)=>{
        if(p==='gh' && args[1]==='graphql' && f.live.moves===1)throw new Error('cannot read returned revision');
    };
    await expect(cardRequest(f)).rejects.toThrow();
    const e=f.job.freshTarget!,id='harness:'+f.job.id+':stopped-card:'+e.card.id+':return';
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    f.live.before=()=>{};f.live.card='progress';f.live.revision='2099-01-01T00:00:00Z';
    await expect(cardRequest(f)).rejects.toThrow();
    expect(f.store.getEffect(id)?.status).toBe('uncertain');expect(f.live.moves).toBe(1);
    expect(f.job.stoppedCard?.phase).toBe('commented');expect(f.live.push).toBe(1);
});

test.each(['clear', 'competing'] as const)('checks %s cached ownership at the original stopped-card return claim', async owner => {
    const f = await freshFixture();
    await reviewed(f);
    await f.run();
    const episode = f.job.freshTarget!, id = 'harness:' + f.job.id + ':stopped-card:' + episode.card.id + ':return';
    const revision = f.live.revision;
    let finalReads = 0;
    f.live.before = (program, args, options) => {
        if (f.store.getEffect(id)?.status !== 'prepared' || !isStatusRevisionRead(program, args, options)) return;
        finalReads++;
        f.f.live.owner = owner;
    };
    const clear = owner === 'clear';
    if (clear) await cardRequest(f);
    else await expect(cardRequest(f)).rejects.toThrow(/clear ownership/);
    expect(finalReads).toBeGreaterThan(0);
    f.reopen();
    expect(f.job.freshTarget?.phase).toBe(clear ? 'finish-draft' : 'held');
    expect(f.job.stoppedCard?.phase).toBe(clear ? 'released' : 'commented');
    expect(f.store.getEffect(id)?.status).toBe(clear ? 'verified' : 'rejected');
    expect(!!f.store.getEffect(id)?.dispatchedAt).toBe(clear);
    expect(finalIntents(f, id)).toEqual([{ id }]);
    expect(f.live).toMatchObject({ moves: Number(clear), push: 1, card: clear ? 'progress' : 'block' });
    if (!clear) expect(f.live.revision).toBe(revision);
});

test.each(['different lane', 'same Block lane again', 'after return'] as const)(
    'preserves a human Status edit during card return (%s)', async edit => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        const push = f.job.freshTarget!.verifiedPush!;
        let sawField = false, humanMoved = false;
        f.live.before = (program, args, options) => {
            if (program === 'gh' && args[1] === 'graphql' && options?.readOnly && options.input?.includes('updatedAt optionId'))
                sawField = true;
            if (program !== 'git' || args[0] !== 'ls-remote' || !sawField || humanMoved ||
                f.live.moves !== (edit === 'after return' ? 1 : 0)) return;
            humanMoved = true;
            if (edit === 'different lane') f.live.card = 'ready';
            f.live.revision = '2099-01-01T00:00:00Z';
        };
        await expect(cardRequest(f)).rejects.toThrow(/card changed|revision changed/i);
        f.reopen();
        expect(humanMoved).toBe(true);
        expect(f.store.getEffect(push)?.status).toBe('verified');
        expect(f.job.freshTarget?.phase).toBe('held');
        expect(f.job.stoppedCard?.phase).toBe('commented');
        expect(f.live.moves).toBe(edit === 'after return' ? 1 : 0);
        expect(f.live.push).toBe(1);
    },
);

test.each(['matching receipt', 'wrong mutation', 'changed revision'] as const)(
    'reads an outstanding return after target drift with %s', async proof => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        const episode = f.job.freshTarget!;
        const id = 'harness:' + f.job.id + ':stopped-card:' + episode.card.id + ':return';
        if (proof === 'wrong mutation') f.live.mutationId = () => 'unexpected mutation';
        f.live.before = (program, args, options) => {
            if (f.live.moves === 1 && program === 'gh' && args[1] === 'graphql' && options?.readOnly)
                throw new Error('return read-back unavailable');
        };
        await expect(cardRequest(f)).rejects.toThrow();
        expect(f.store.getEffect(id)?.status).toBe('uncertain');
        if (proof !== 'wrong mutation') expect(f.store.getEffect(id)?.receipt).toMatchObject({ mutation: id });
        if (proof === 'changed revision') f.live.revision = '2099-01-01T00:00:00Z';
        f.live.target = '9'.repeat(40);
        f.live.before = () => {};
        f.reopen();
        await expect(cardRequest(f)).rejects.toThrow(proof === 'matching receipt' ? /target moved/i : /unverified/i);
        await f.run();
        expect(f.store.getEffect(id)?.status).toBe(proof === 'matching receipt' ? 'verified' : 'uncertain');
        expect(f.job.freshTarget?.phase).toBe(proof === 'matching receipt' ? 'held' : 'return-card');
        if (proof === 'matching receipt') expect(f.job.freshTarget?.failure?.reason).toMatch(/target moved/i);
        expect(f.job.stoppedCard?.phase).toBe('commented');
        expect(f.live.moves).toBe(1);
        expect(f.store.getEffect(freshReviewMoveId(f.job))).toBeFalsy();
    },
);

test.each(['matching revision', 'changed revision', 'matching revision after target drift', 'changed revision after target drift', 'wrong item', 'renamed lane'] as const)(
    'reopens an uncertain final In review Effect with a %s', async proof => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        await cardRequest(f);
        const id = freshReviewMoveId(f.job), draftCount = f.job.steps.filter(step => step.stage === 'draft').length;
        let failed = false;
        f.live.before = (program, args, options) => {
            if (!failed && f.live.moves === 2 && program === 'gh' && args[1] === 'graphql' && options?.readOnly) {
                failed = true;
                throw new Error('final read-back unavailable');
            }
        };
        await f.run();
        expect(failed).toBe(true);
        expect(f.store.getEffect(id)).toMatchObject({ status: 'uncertain', receipt: { mutation: id } });
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe('finish-draft');
        if (proof.startsWith('changed revision')) f.live.revision = '2099-01-01T00:00:00Z';
        if (proof.endsWith('after target drift')) f.live.target = '9'.repeat(40);
        if (proof === 'wrong item') f.live.statusItem = 'different-issue-card';
        if (proof === 'renamed lane') f.f.state.lanes.find(option => option.id === 'review')!.name = 'Peer review';
        f.reopen();
        expect(freshTargetRunnable(f.job)).toBe(true);
        await f.run();
        const completed = proof === 'matching revision';
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(completed ? 'complete' : 'held');
        expect(f.store.getEffect(id)?.status).toBe(proof.startsWith('changed revision') || proof === 'wrong item' ? 'uncertain' : 'verified');
        if (proof === 'matching revision after target drift') expect(f.job.freshTarget?.failure?.reason).toMatch(/target moved/i);
        if (proof === 'renamed lane') expect(f.job.freshTarget?.failure?.reason).toMatch(/exactly one "In review"/);
        expect(finalIntents(f, id)).toEqual([{ id }]);
        expect(conflictRefreshesUsed(f.job)).toBe(1);
        expect(await runFreshTargetStage(f.delivery, f.job)).toBe(!completed);
        expect(f.job.steps.filter(step => step.stage === 'draft')).toHaveLength(draftCount + Number(completed));
        expect(f.live.moves).toBe(2);
        expect(f.live.push).toBe(1);
    },
);

describe.each(['issue', 'PR'] as const)('explicit %s hold on the final card move', subject => {
    test.each(['after claim', 'during reconciliation', 'during first verification'] as const)('%s', async timing => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        await cardRequest(f);
        const id = freshReviewMoveId(f.job), key = subject === 'issue' ? f.job.key : 'GH-' + f.job.pr;
        let mixedMutationReplies = 0;
        if (timing === 'during first verification') f.live.mutationNodes = values => {
            mixedMutationReplies++;
            return [null, ...values];
        };
        const baseline = () => ({
            claims: f.store.db.prepare('SELECT id FROM work_claims ORDER BY id').all(),
            workers: f.store.state.workLog,
            steps: f.job.steps,
            disposition: [f.job.status, f.job.stop, f.job.detail],
            pushes: f.live.push, moves: f.live.moves, revision: f.live.revision,
        });
        const hold = () => { HOLDS[key] = 'Fixture human hold'; };
        const priorHold = HOLDS[key];
        let receiptAtHold: ReturnType<typeof f.store.getEffect>;
        let reads = 0;
        const capture = () => {
            receiptAtHold = f.store.getEffect(id);
            hold();
        };
        try {
            f.live.before = (program, args, options) => {
                if (f.live.moves !== 2 || !isStatusRevisionRead(program, args, options)) return;
                reads++;
                if (timing === 'during first verification') capture();
                else throw new Error('First final revision read unavailable');
            };
            await deliveryPoll(f);
            expect(reads).toBe(1);
            expect(mixedMutationReplies).toBe(timing === 'during first verification' ? 1 : 0);
            const pending = f.store.getEffect(id)!;
            expect(pending).toMatchObject({ id, status: 'uncertain', receipt: { mutation: id, option: 'review', revision: JSON.stringify(['field-value', f.live.revision]) } });
            expect(pending.dispatchedAt).toBeTruthy();
            if (timing !== 'during first verification') {
                f.live.before = (program, args, options) => {
                    if (!isStatusRevisionRead(program, args, options)) return;
                    reads++;
                    capture();
                };
                await deliveryPoll(f, timing === 'after claim' ? () => {
                    expect(currentAssignment()!.claim.work.id).toBe(f.job.id);
                    capture();
                } : undefined);
            }
            expect(reads).toBe(timing === 'during reconciliation' ? 2 : 1);
            expect(receiptAtHold!).toMatchObject({ id, dispatchedAt: pending.dispatchedAt, receipt: pending.receipt,
                status: timing === 'during first verification' ? 'dispatching' : 'uncertain' });
            expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe('finish-draft');
            expect(f.job.freshTarget?.failure?.reason).toMatch(/explicit human hold/i);
            const held = structuredClone(baseline());
            const pendingWhileHeld = f.store.getEffect(id);
            await deliveryPoll(f);
            f.reopen();
            await deliveryPoll(f);
            expect(reads).toBe(timing === 'during reconciliation' ? 2 : 1);
            expect(baseline()).toEqual(held);
            expect(f.job.freshTarget?.phase).toBe('finish-draft');
            expect(f.store.getEffect(id)).toEqual(pendingWhileHeld);
            expect(finalIntents(f, id)).toEqual([{ id }]);

            delete HOLDS[key];
            const firstReads: { id: string; item: string }[] = [];
            const truncated = subject === 'issue' && timing === 'during reconciliation';
            const distinctJob = subject === 'PR' && timing === 'during reconciliation';
            const missingOption = subject === 'issue' && timing === 'during first verification';
            let unavailable = timing === 'after claim' || truncated || missingOption;
            f.live.missingStatusOption = missingOption;
            f.live.unreadableStatus = truncated;
            const providerCalls: string[] = [];
            const addQueuedJob = () => {
                const other = { ...structuredClone(f.job), id: crypto.randomUUID(), key: 'GH-82', pr: 83,
                    status: 'queued' as const, branch: 'another-job', worktree: f.job.worktree + '-other' };
                delete other.freshTarget;
                delete other.stoppedCard;
                delete other.boardUpdates;
                f.store.state.coordination!.jobs!.push(other);
            };
            f.live.moreFieldValues = subject === 'PR' && unavailable;
            f.live.before = (program, args, options) => {
                if (program === 'gh' && args.some(arg => arg.endsWith('/pulls/83'))) throw new Error('Unrelated PR GET');
                if (f.store.getEffect(id)?.status !== 'uncertain') return;
                if (distinctJob) providerCalls.push(isStatusRevisionRead(program, args, options) ? 'original Status read' : program + ' ' + args.join(' '));
                if (!isStatusRevisionRead(program, args, options)) return;
                const { variables } = JSON.parse(options!.input!);
                firstReads.push({ id: f.store.getEffect(id)!.id, item: variables.item });
                if (subject === 'issue' && unavailable && !truncated && !missingOption) throw new Error('Final revision still unavailable');
            };
            await deliveryPoll(f, distinctJob ? addQueuedJob : undefined);
            if (distinctJob) expect(providerCalls).toEqual(['original Status read']);
            expect(firstReads).toEqual([{ id, item: 'card' }]);
            if (unavailable) {
                expect(f.store.getEffect(id)).toEqual(pendingWhileHeld);
                expect(f.job.freshTarget?.phase).toBe('finish-draft');
                if (f.live.moreFieldValues) expect(f.job.freshTarget?.failure?.reason).toMatch(/coverage is incomplete/);
                expect(f.job.steps).toEqual(held.steps);
                expect(f.store.state.workLog).toEqual(held.workers);
                expect(f.live).toMatchObject({ moves: 2, push: 1 });
                f.reopen();
                expect(f.store.getEffect(id)).toEqual(pendingWhileHeld);
                expect(f.job.freshTarget?.phase).toBe('finish-draft');
                unavailable = false;
                f.live.moreFieldValues = false;
                f.live.unreadableStatus = false;
                f.live.missingStatusOption = false;
                await deliveryPoll(f);
                expect(firstReads).toEqual([{ id, item: 'card' }, { id, item: 'card' }]);
            }
            expect(f.store.getEffect(id)).toMatchObject({ id, status: 'verified', dispatchedAt: pending.dispatchedAt, receipt: pending.receipt });
            expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe('complete');
            expect(f.job.steps.slice(held.steps.length).map(step => step.stage)).toEqual(['draft']);
            expect(f.store.state.workLog).toEqual(held.workers);
            expect(f.live.push).toBe(1);
            expect(f.live.moves).toBe(2);
            expect(finalIntents(f, id)).toEqual([{ id }]);
        } finally {
            if (priorHold === undefined) delete HOLDS[key];
            else HOLDS[key] = priorHold;
        }
    });
});

test.each(['changed', 'matching', 'legacy unmarked conflict'] as const)(
    'handles a %s Status revision with a null sibling on the first final verification across a crash', async revision => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        await cardRequest(f);
        const id = freshReviewMoveId(f.job), originalSteps = structuredClone(f.job.steps);
        const changed = revision !== 'matching';
        const checkpoint = resolve(f.f.root, 'first-verification-committed.sqlite');
        let firstRead: ReturnType<typeof f.store.getEffect>;
        f.live.before = (program, args, options) => {
            if (firstRead || f.live.moves !== 2 || !isStatusRevisionRead(program, args, options)) return;
            firstRead = f.store.getEffect(id);
            f.live.statusValueNodes = [null, { field: { id: 'status' }, id: 'field-value', optionId: 'review',
                updatedAt: changed ? '2099-01-01T00:00:00Z' : f.live.revision }];
        };
        let interruptedClaim: string | undefined;
        const capture = (event: { kind: string }) => {
            if (event.kind !== 'effect-uncertain' || f.store.getEffect(id)?.status !== 'uncertain') return;
            // Store listeners run after COMMIT, before Effects.execute returns control to the draft stage.
            f.store.db.prepare('VACUUM INTO ?').run(checkpoint);
            interruptedClaim = f.job.freshTarget?.currentClaim;
        };
        f.store.listeners.add(capture);
        try { await deliveryPoll(f); }
        finally { f.store.listeners.delete(capture); }
        expect(interruptedClaim).toBeTruthy();
        expect(firstRead).toMatchObject({ id, status: 'dispatching', receipt: { mutation: id, item: 'card', field: 'status',
            option: 'review', revision: JSON.stringify(['field-value', f.live.revision]) } });
        expect(firstRead?.dispatchedAt).toBeTruthy();
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(changed ? 'held' : 'finish-draft');

        f.reopen(checkpoint);
        const pending = f.store.getEffect(id)!;
        expect(pending).toMatchObject({ id, status: 'uncertain', receipt: firstRead!.receipt, dispatchedAt: firstRead!.dispatchedAt });
        expect(pending.firstVerification).toBe(changed ? 'returned-false' : undefined);
        expect(f.job.freshTarget).toMatchObject({ phase: 'finish-draft', currentClaim: interruptedClaim });
        expect(f.store.db.prepare('SELECT status FROM work_claims WHERE id=?').get(interruptedClaim!)).toEqual({ status: 'interrupted' });
        expect(f.job.steps).toEqual(originalSteps);
        if (revision === 'legacy unmarked conflict') {
            // Prior versions persisted the same native error text without an explicit verifier outcome.
            const legacy = { ...pending };
            delete legacy.firstVerification;
            f.store.putEffect(legacy);
            const oldStore = resolve(f.f.root, 'old-final-verification.sqlite');
            f.store.db.prepare('VACUUM INTO ?').run(oldStore);
            f.reopen(oldStore);
            expect(f.store.getEffect(id)).toEqual(legacy);
        }
        f.live.statusValueNodes = undefined; // The provider now reports the complete, matching original revision.
        let statusReads = 0, scheduled = false;
        f.live.before = (program, args, options) => {
            if (f.store.getEffect(id)?.status === 'uncertain' && isStatusRevisionRead(program, args, options)) statusReads++;
        };
        await deliveryPoll(f, () => { scheduled = true; });
        expect(scheduled).toBe(true);
        const held = revision === 'changed';
        expect(statusReads).toBe(held ? 0 : 1);
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(held ? 'held' : 'complete');
        if (held) {
            expect(f.store.getEffect(id)).toEqual(pending);
            expect(f.job.steps).toEqual(originalSteps);
        } else {
            expect(f.store.getEffect(id)).toMatchObject({ id, status: 'verified', receipt: pending.receipt, dispatchedAt: pending.dispatchedAt });
            expect(f.job.steps.slice(originalSteps.length).map(step => step.stage)).toEqual(['draft']);
        }
        expect(finalIntents(f, id)).toEqual([{ id }]);
        expect(f.live).toMatchObject({ moves: 2, push: 1, model: 2 });
        expect(conflictRefreshesUsed(f.job)).toBe(1);
    },
);

test.each([
    ['null node', true],
    ['unidentified field', true],
    ['matching revision with null sibling', true],
    ['changed revision with null sibling', false],
    ['different option with null sibling', false],
    ['known other field', false],
    ['empty page', false],
    ['non-single-select value', false],
] as const)(
    'distinguishes incomplete from absent Status on a complete post-hold page (%s)', async (shape, incomplete) => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        await cardRequest(f);
        const id = freshReviewMoveId(f.job), key = f.job.key, prior = HOLDS[key];
        const originalSteps = structuredClone(f.job.steps);
        try {
            f.live.before = (program, args, options) => {
                if (f.live.moves === 2 && isStatusRevisionRead(program, args, options)) HOLDS[key] = 'Wait for owner';
            };
            await deliveryPoll(f);
            const saved = f.store.getEffect(id);
            expect(saved).toMatchObject({ status: 'uncertain', receipt: { mutation: id } });
            expect(saved?.dispatchedAt).toBeTruthy();
            expect(f.job.freshTarget?.phase).toBe('finish-draft');
            f.reopen();
            delete HOLDS[key];
            let reads = 0;
            f.live.before = (program, args, options) => {
                if (f.store.getEffect(id)?.status === 'uncertain' && isStatusRevisionRead(program, args, options)) reads++;
            };
            const matching = {field:{id:'status'}, id:'field-value', updatedAt:f.live.revision, optionId:'review'};
            const other = {...matching, field:{id:'priority'}};
            const pages: Record<typeof shape, unknown[]> = {
                'null node': [null],
                'unidentified field': [{...matching, field:null}],
                'matching revision with null sibling': [null, matching],
                'changed revision with null sibling': [null, {...matching, updatedAt:'2099-01-01T00:00:00Z'}],
                'different option with null sibling': [{...matching, optionId:'block'}, null],
                'known other field': [other],
                'empty page': [],
                'non-single-select value': [{}],
            };
            f.live.statusValueNodes = pages[shape];
            await deliveryPoll(f);
            expect(reads).toBe(1);
            f.reopen();
            const changed = shape === 'changed revision with null sibling';
            const option = shape === 'different option with null sibling' ? 'block' : changed ? 'review' : null;
            const conflict = { episode: f.job.freshTarget!.id, option, revision: option === null ? '' :
                JSON.stringify(['field-value', changed ? '2099-01-01T00:00:00Z' : f.live.revision]) };
            const expectedEffect = incomplete ? saved : { ...saved, freshReviewConflict: conflict };
            expect(f.store.getEffect(id)).toEqual(expectedEffect);
            expect(f.job.steps).toEqual(originalSteps);
            expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(incomplete ? 'finish-draft' : 'held');
            f.live.statusValueNodes = [{}, other, matching];
            await deliveryPoll(f);
            expect(reads).toBe(incomplete ? 2 : 1);
            if (incomplete) {
                expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: saved!.receipt, dispatchedAt: saved!.dispatchedAt });
                expect(f.job.steps.slice(originalSteps.length).map(step => step.stage)).toEqual(['draft']);
                expect(f.job.freshTarget?.phase).toBe('complete');
            } else {
                expect(f.store.getEffect(id)).toEqual(expectedEffect);
                expect(f.job.steps).toEqual(originalSteps);
            }
            expect(finalIntents(f, id)).toEqual([{ id }]);
            expect(conflictRefreshesUsed(f.job)).toBe(1);
            expect(f.live).toMatchObject({ model: 2, moves: 2, push: 1 });
        } finally {
            if (prior === undefined) delete HOLDS[key];
            else HOLDS[key] = prior;
        }
    },
);

test.each(['prepared', 'rejected'] as const)('holds an unsent %s original final move across two restarts', async status => {
    const f = await freshFixture();
    await reviewed(f);
    await f.run();
    await cardRequest(f);
    const id = freshReviewMoveId(f.job), originalSteps = structuredClone(f.job.steps);
    const checkpoint = resolve(f.f.root, 'unsent-final.sqlite');
    let captured = false;
    const capture = () => {
        const original = f.store.getEffect(id);
        if (!captured && original?.status === status && !original.dispatchedAt) {
            f.store.db.prepare('VACUUM INTO ?').run(checkpoint);
            captured = true;
        }
    };
    f.store.commitListeners.add(capture);
    f.live.before = (program, args, options) => {
        if (f.store.getEffect(id)?.status === 'prepared' && isStatusRevisionRead(program, args, options))
            f.f.live.owner = 'competing';
    };
    try { await deliveryPoll(f); }
    finally { f.store.commitListeners.delete(capture); }
    expect(captured).toBe(true);
    expect(f.live.moves).toBe(1);
    f.live.before = () => {};
    f.f.live.owner = 'clear';
    f.reopen(checkpoint);
    const original = f.store.getEffect(id)!;
    expect(original).toMatchObject({ id, status, dispatchedAt: '', receipt: null });
    expect(f.job.freshTarget?.phase).toBe('finish-draft');
    let firstClaim = false;
    await deliveryPoll(f, () => { firstClaim = true; });
    expect(firstClaim).toBe(true);
    const reason = status === 'prepared' ? /prepared but never dispatched before interruption/ : /refused before dispatch/;
    expect(f.job.freshTarget?.phase).toBe('held');
    expect(f.job.freshTarget?.failure?.reason).toMatch(reason);
    const held = resolve(f.f.root, 'unsent-final-held.sqlite');
    f.store.db.prepare('VACUUM INTO ?').run(held);
    f.reopen(held);
    let secondClaim = false;
    await deliveryPoll(f, () => { secondClaim = true; });
    expect(secondClaim).toBe(false);
    expect(f.job.freshTarget?.phase).toBe('held');
    expect(f.job.freshTarget?.failure?.reason).toMatch(reason);
    expect(f.store.getEffect(id)).toEqual(original);
    expect(finalIntents(f, id)).toEqual([{ id }]);
    expect(f.job.steps).toEqual(originalSteps);
    expect(f.live).toMatchObject({ model: 2, push: 1, moves: 1, card: 'progress' });
    expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test.each(['changed revision', 'incomplete page', 'concurrent verified match', 'concurrent saved conflict'] as const)(
    'post-hold conflict checkpoint preserves the original outcome (%s)', async observed => {
        const f = await freshFixture();
        await reviewed(f);
        await f.run();
        await cardRequest(f);
        const id = freshReviewMoveId(f.job), key = f.job.key, priorHold = HOLDS[key];
        const originalSteps = structuredClone(f.job.steps), checkpoint = resolve(f.f.root, 'after-final-comparison.sqlite');
        try {
            f.live.before = (program, args, options) => {
                if (f.live.moves === 2 && isStatusRevisionRead(program, args, options)) HOLDS[key] = 'Wait for owner';
            };
            await deliveryPoll(f);
            const pending = f.store.getEffect(id)!;
            expect(pending).toMatchObject({ id, status: 'uncertain', receipt: { mutation: id } });
            expect(pending.dispatchedAt).toBeTruthy();
            expect(pending.firstVerification).toBeUndefined();
            expect(f.job.freshTarget?.phase).toBe('finish-draft');
            delete HOLDS[key];
            f.live.before = () => {};
            const concurrent = observed === 'concurrent verified match';
            const known = { field: { id: 'status' }, id: 'field-value', optionId: 'review', updatedAt: f.live.revision };
            const changed = {...known, updatedAt: '2099-01-01T00:00:00Z'};
            const conflictFirst = observed === 'concurrent saved conflict';
            f.live.statusValueNodes = observed === 'incomplete page' ? [null, known] : conflictFirst ? [known] : [changed];
            const reconcile = draftStage.reconcileFreshReviewMove;
            let captured = false, compared = 0;
            const wrapper = vi.spyOn(draftStage, 'reconcileFreshReviewMove').mockImplementationOnce(async (delivery, job) => {
                try { await reconcile(delivery, job); }
                finally {
                    // The real reader has returned or thrown, but its stage has not received the result.
                    f.store.db.prepare('VACUUM INTO ?').run(checkpoint);
                    captured = true;
                }
            });
            const execute: typeof f.execute = async (program, args, options) => {
                const response = await f.execute(program, args, options);
                if (f.store.getEffect(id)?.status === 'uncertain' && isStatusRevisionRead(program, args, options)) {
                    compared++;
                    if (concurrent) {
                        // An independent matching GET wins after this reader received its now-stale native bytes.
                        f.live.statusValueNodes = undefined;
                        await reconcile(f.delivery, f.job);
                        expect(f.store.getEffect(id)).toMatchObject({ id, status: 'verified', receipt: pending.receipt });
                    }
                }
                return response;
            };
            // Return a matching result to the generic reconciler only after a separate conflicting GET has committed.
            const originalReconcile = gitHubWrite.reconcileGitHubWrite;
            let stalePositive = false, competingConflict = '';
            const beforeCommit = conflictFirst ? vi.spyOn(gitHubWrite, 'reconcileGitHubWrite').mockImplementationOnce(
                (store, effectId, readBack) => originalReconcile(store, effectId, async saved => {
                    const result = await readBack(saved);
                    stalePositive = result.verified;
                    f.live.statusValueNodes = [changed];
                    try { await reconcile(f.delivery, f.job); }
                    catch (error) { competingConflict = String(error); }
                    return result;
                }),
            ) : undefined;
            try { await deliveryPoll(f, undefined, execute); }
            finally { wrapper.mockRestore(); beforeCommit?.mockRestore(); }

            f.reopen(checkpoint);
            const snapshot = () => {
                const row = f.store.getEffect(id);
                return {
                    id: row?.id, status: row?.status, receipt: row?.receipt, dispatchedAt: row?.dispatchedAt,
                    conflict: row?.freshReviewConflict ?? null, phase: f.job.freshTarget?.phase,
                    originalDraftSteps: originalSteps.filter(step => step.stage === 'draft').length,
                    originalStepsIntact: isDeepStrictEqual(originalSteps, f.job.steps.slice(0, originalSteps.length)),
                    appended: f.job.steps.slice(originalSteps.length).map(step => step.stage), intents: finalIntents(f, id),
                    nativeMoves: f.live.moves, nativePushes: f.live.push, workers: f.live.model, charges: conflictRefreshesUsed(f.job),
                };
            };
            const poll = async () => {
                let claimed = false, error = '';
                try { await deliveryPoll(f, () => { claimed = true; }); }
                catch (cause) { error = String(cause); }
                return { ...snapshot(), claimed, error };
            };
            const atCheckpoint = snapshot();
            f.live.statusValueNodes = undefined;
            const firstPoll = await poll();
            const conflict = observed === 'changed revision' || conflictFirst;
            let secondPoll;
            if (conflict) {
                const again = resolve(f.f.root, 'after-first-reopened-poll.sqlite');
                f.store.db.prepare('VACUUM INTO ?').run(again);
                f.reopen(again);
                secondPoll = await poll();
            }

            const recorded = conflict ? {episode: f.job.freshTarget!.id, option: 'review', revision: JSON.stringify(['field-value', changed.updatedAt])} : null;
            const original = { id, receipt: pending.receipt, dispatchedAt: pending.dispatchedAt, conflict: recorded,
                originalDraftSteps: originalSteps.filter(step => step.stage === 'draft').length, originalStepsIntact: true,
                intents: [{ id }], nativeMoves: 2, nativePushes: 1, workers: 2, charges: 1 };
            const final = { ...original, status: conflict ? 'uncertain' : 'verified', phase: conflict ? 'held' : 'complete',
                appended: conflict ? [] : ['draft'], error: '' };
            const outcome = { captured, compared, stalePositive, competingConflict, atCheckpoint, firstPoll, secondPoll };
            expect(outcome, JSON.stringify(outcome)).toEqual({
                captured: true, compared: 1, stalePositive: conflictFirst, competingConflict: conflictFirst ? expect.stringContaining('unverified') : '',
                atCheckpoint: { ...original, status: concurrent ? 'verified' : 'uncertain', phase: 'finish-draft', appended: [] },
                firstPoll: { ...final, claimed: true }, secondPoll: conflict ? { ...final, claimed: false } : undefined,
            });
        } finally {
            if (priorHold === undefined) delete HOLDS[key];
            else HOLDS[key] = priorHold;
        }
    },
);

test.each(['clear', 'competing'])('checks %s session ownership after the last pre-send Status read', async ownership => {
    const f = await freshFixture();
    await reviewed(f);
    await f.run();
    await cardRequest(f);
    const id = freshReviewMoveId(f.job), returnedRevision = f.live.revision, stepCount = f.job.steps.length;
    let checked = false;
    f.live.before = (program, args, options) => {
        if (f.store.getEffect(id)?.status !== 'prepared' || !isStatusRevisionRead(program, args, options)) return;
        checked = true;
        f.f.live.owner = ownership;
    };
    await f.run();
    expect(checked).toBe(true);
    const clear = ownership === 'clear';
    expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(clear ? 'complete' : 'held');
    expect(f.store.getEffect(id)?.status).toBe(clear ? 'verified' : 'rejected');
    expect(!!f.store.getEffect(id)?.dispatchedAt).toBe(clear);
    expect(f.job.steps).toHaveLength(stepCount + Number(clear));
    expect(f.live.moves).toBe(clear ? 2 : 1);
    expect(f.live.card).toBe(clear ? 'review' : 'progress');
    if (!clear) {
        expect(f.live.revision).toBe(returnedRevision);
        expect(f.job.freshTarget?.failure?.reason).toMatch(/clear ownership/);
    }
    expect(finalIntents(f, id)).toEqual([{ id }]);
});

test.each(['writer','lead'])('adopts the completed %s on its retired claim after reopen without a second launch',async role=>{
    const f=await freshFixture();await f.admit();
    if(role==='lead')await f.run();
    let snapshot:TicketJob|undefined;
    f.live.finished=()=>{snapshot=structuredClone(f.job);};
    await f.run();
    expect(snapshot).toBeDefined();
    f.store.state.coordination!.jobs![0]=snapshot!;
    f.store.save();f.reopen();const launches=f.live.model;
    delete LOCAL_BINDINGS.delivery;
    await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe(role==='writer'?'review':'publish');
    expect(f.live.model).toBe(launches);expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test('the spent fresh writer cannot enter the ordinary restart or reset selectors after a dead run',async()=>{
    const f=await freshFixture();await f.admit();
    let snapshot:TicketJob|undefined;
    f.live.finished=()=>{snapshot=structuredClone(f.job);};
    await f.run();
    const fresh=f.store.state.workLog!.find(w=>w.claimId===snapshot!.freshTarget!.writerClaim)!;
    fresh.status='interrupted';delete fresh.executionStatus;
    f.store.state.coordination!.jobs![0]=snapshot!;
    f.store.save();f.reopen();
    expect(stoppedWriterRun(f.store,f.job)).toBeUndefined();
    await f.run();await f.run();
    expect(f.job.freshTarget?.phase).toBe('held');expect(f.live.model).toBe(1);
    expect(f.job.writerRestarts).toEqual(snapshot!.writerRestarts);
    expect(f.live.head).toBe(f.integrated);expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test('a release change at the admission transaction records a durable hold with zero spend',async()=>{
    const f=await freshFixture(),stop=structuredClone(f.job.stop),detail=f.job.detail;
    let reads=0;
    await expect(f.admit(()=>++reads===1 ? f.serving : {status:'unknown',reason:'changed during preflight'})).rejects.toThrow(/release/);
    f.reopen();
    expect(f.job.freshTargetHold?.reasons.join(' ')).toMatch(/release/);
    expect(f.job.stop).toEqual(stop);expect(f.job.detail).toBe(detail);
    expect(conflictRefreshesUsed(f.job)).toBe(0);expect(f.job.freshTarget).toBeUndefined();
});

test('the serving startup hash must match both release records and the reopened grant', async () => {
    const f = await freshFixture();
    const grant = await f.admit();
    const original = resolve(f.f.root, 'admitted-original.sqlite'), changed = resolve(f.f.root, 'admitted-changed.sqlite');
    f.store.db.prepare('VACUUM INTO ?').run(original);
    f.store.db.prepare('VACUUM INTO ?').run(changed);

    f.startup.hash = 'different-startup';
    f.reopen(changed);
    expect(f.job.freshTarget).toEqual(grant);
    const workers = structuredClone(f.store.state.workLog);
    await deliveryPoll(f);
    expect(f.releaseCheck).toHaveBeenLastCalledWith(expect.objectContaining({ loadedHash: 'different-startup' }));
    expect(f.job.freshTarget).toMatchObject({ phase: 'held', failure: { reason: expect.stringContaining('serving release') } });
    expect(f.store.state.workLog).toEqual(workers);
    expect(f.live).toMatchObject({ model: 0, push: 0, moves: 0, head: f.input.retained });

    f.startup.hash = f.serving.hash;
    f.reopen(original);
    expect(f.job.freshTarget).toEqual(grant);
    await deliveryPoll(f);
    expect(f.releaseCheck).toHaveBeenLastCalledWith(expect.objectContaining({ loadedHash: f.serving.hash }));
    expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe('review');
    expect(f.live).toMatchObject({ model: 1, push: 0, moves: 0 });
});

test('runs the approach-selected independent validation on the integrated head before a publication claim',async()=>{
    const f=await freshFixture(true);await f.admit();await f.run();await f.run();
    expect(f.job.freshTarget?.phase,f.job.freshTarget?.failure?.reason).toBe('validate');
    f.reopen();stoppedSelectors(f);await f.run();
    const e=f.job.freshTarget!;
    expect(e.phase,e.failure?.reason).toBe('publish');
    expect(f.job.steps[e.validation!.index]).toMatchObject({stage:'validate',result:{outcome:'passed',commit:f.integrated}});
    expect(f.live.model).toBe(2);expect(f.live.push).toBe(0);expect(f.live.moves).toBe(0);
});

test('racing requests share one grant and a different target cannot replace it after reopen', async () => {
    const f = await freshFixture(), originalSteps = structuredClone(f.job.steps);
    const [first, second] = await Promise.all([f.admit(), f.admit()]);
    expect(first?.id).toBeTruthy();
    expect(second?.id).toBe(first?.id);
    f.reopen();
    const grant = structuredClone(f.job.freshTarget);
    await expect(admitFreshTarget(f.store, f.job.key, { ...f.input, target: '9'.repeat(40) },
        f.execute, () => f.serving, f.delivery.sessionBridge)).rejects.toThrow('different grant');
    expect(f.job.freshTarget).toEqual(grant);
    expect(f.job.steps).toEqual(originalSteps);
    expect(conflictRefreshesUsed(f.job)).toBe(1);
    expect(f.live.model).toBe(0);
    expect(f.live.push).toBe(0);
});

test.each(['overlapping job', 'competing session'] as const)('a matching assignee cannot clear a %s', async conflict => {
    const f = await freshFixture();
    if (conflict === 'competing session') f.f.live.owner = 'competing';
    else f.store.state.coordination!.jobs!.push({ ...structuredClone(f.job), key: 'GH-24', id: crypto.randomUUID() });
    await expect(f.admit()).rejects.toThrow();
    f.reopen();
    expect(f.job.freshTargetHold?.reasons.join(' ')).toMatch(/competing|overlap|ownership/i);
    expect(f.job.freshTarget).toBeUndefined();
    expect(conflictRefreshesUsed(f.job)).toBe(0);
    expect(f.live.model).toBe(0);
    expect(f.live.push).toBe(0);
});

test.each(['clear', 'competing'])('checks %s session ownership after the bound writer’s final Git read', async ownership => {
    const f = await freshFixture();
    await f.admit();
    let checked = false;
    f.live.before = (program, args) => {
        if (program !== 'git' || args[0] !== 'status' || !args.includes('--porcelain=v2')) return;
        checked = true;
        expect(f.store.state.workLog?.some(worker => worker.status === 'running' &&
            worker.claimId === f.job.freshTarget?.writerClaim)).toBe(true);
        f.f.live.owner = ownership;
    };
    await deliveryPoll(f);
    expect(checked).toBe(true);
    if (ownership === 'clear') {
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe('review');
        expect(f.live).toMatchObject({ model: 1, push: 0, moves: 0 });
    } else {
        f.reopen();
        await deliveryPoll(f);
        expect(f.job.freshTarget).toMatchObject({ phase: 'held', failure: { reason: expect.stringContaining('clear ownership') } });
        expect(f.job.freshTarget?.writer).toBeUndefined();
        expect(f.live).toMatchObject({ model: 0, push: 0, moves: 0, head: f.input.retained });
    }
    expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test.each(['untracked file', 'changed head'] as const)('refuses a fresh writer after %s appears during ownership refresh', async drift => {
    const f = await freshFixture();
    await f.admit();
    let atCheckout = false, finalSnapshots = 0, changed = false;
    f.live.before = (program, args) => {
        if (program !== 'git' || !f.store.state.workLog?.some(worker => worker.status === 'running' &&
            worker.claimId === f.job.freshTarget?.writerClaim)) return;
        if (args.includes('--show-toplevel')) atCheckout = true;
        if (args.includes('--porcelain=v2')) {
            expect(changed).toBe(true);
            finalSnapshots++;
        }
    };
    vi.spyOn(f.f.bridge, 'refresh').mockImplementation(async () => {
        await Promise.resolve();
        if (!atCheckout) return;
        expect(f.f.bridge.forProject().ownership.status).toBe('clear');
        changed = true;
        if (drift === 'untracked file') f.live.dirtyCheckout = true;
        else f.live.head = '8'.repeat(40);
    });
    await deliveryPoll(f);
    expect(changed).toBe(true);
    expect(finalSnapshots).toBe(1);
    f.reopen();
    await deliveryPoll(f);
    expect(f.job.freshTarget).toMatchObject({ phase: 'held', failure: { reason: expect.stringContaining('bound delivery writer changed') } });
    expect(f.job.freshTarget?.writer).toBeUndefined();
    expect(f.live).toMatchObject({ model: 0, push: 0, moves: 0 });
    expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test.each(['target','owner','revision'])('holds a completed writer when %s changes before result acceptance',async drift=>{
    const f=await freshFixture(); await f.admit();
    f.live.finished=()=>{
        if(drift==='target')f.live.target='a'.repeat(40);
        if(drift==='owner')f.live.owner='ChangedOwner';
        if(drift==='revision')f.live.revision='2099-01-02T00:00:00Z';
    };
    await f.run();
    expect(f.job.freshTarget?.phase).toBe('held'); expect(f.job.freshTarget?.writer).toBeUndefined();
    expect(f.live.model).toBe(1); expect(f.live.head).toBe(f.integrated);
    expect(f.job.head).toBe(f.input.published); expect(f.live.push).toBe(0);
    expect(conflictRefreshesUsed(f.job)).toBe(1); expect(f.job.stoppedCard?.phase).toBe('commented');
});

test('a matching PR and branch head cannot substitute for the original native forward update',async()=>{
    const f=await freshFixture();await reviewed(f);
    f.live.source=f.integrated;
    await f.run();
    const episode=f.job.freshTarget!;
    expect(episode.phase).toBe('held');expect(episode.verifiedPush).toBeUndefined();
    expect(f.live.push).toBe(0);expect(f.live.moves).toBe(0);
    expect(f.store.getEffect(episode.push!.id)).toBeFalsy();
});

test('polls the PR again after a whole stale read window without dispatching another push', async () => {
    const f = await freshFixture();
    await reviewed(f);
    const id = 'harness:' + f.job.id + ':push:' + f.job.head;
    let lagged = false;
    f.live.before = (program, args) => {
        if (!lagged && program === 'gh' && args[1]?.endsWith('/pulls/61') && f.store.getEffect(id)?.status === 'verified') {
            f.live.prReadsBehind = 5;
            lagged = true;
        }
    };
    await f.run();
    expect(lagged).toBe(true);
    expect(f.live.prReadsBehind).toBe(0);
    expect(f.job.freshTarget).toMatchObject({ phase: 'publish', failure: { reason: expect.stringContaining('head did not update') } });
    expect(f.store.getEffect(id)?.status).toBe('verified');
    expect(f.live.push).toBe(1);
    expect(f.live.moves).toBe(0);
    f.reopen();
    stoppedSelectors(f);
    await f.run();
    expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe('return-card');
    expect(f.live.push).toBe(1);
    expect(f.job.freshTarget?.verifiedPush).toBe(id);
    expect(pushIntents(f)).toEqual([{ id }]);
    expect(conflictRefreshesUsed(f.job)).toBe(1);
});

test.each(['stale PR', 'third PR head', 'source moved', 'target moved'] as const)(
    'rechecks the verified push after a fresh publication read followed by %s', async drift => {
        const f = await freshFixture();
        await reviewed(f);
        const id = 'harness:' + f.job.id + ':push:' + f.integrated;
        let verifiedPRReads = 0, refReadsAfterFinalPR = 0;
        f.live.before = (program, args) => {
            if (program === 'git' && args[0] === 'ls-remote' && verifiedPRReads === 2) refReadsAfterFinalPR++;
            if (program !== 'gh' || !args[1]?.endsWith('/pulls/61') || f.store.getEffect(id)?.status !== 'verified') return;
            if (++verifiedPRReads !== 2) return;
            if (drift === 'third PR head') f.live.prHead = '8'.repeat(40);
            else f.live.prReadsBehind = 1;
            if (drift === 'source moved') f.live.source = '8'.repeat(40);
            if (drift === 'target moved') f.live.target = '8'.repeat(40);
        };
        await f.run();
        const originalPush = f.store.getEffect(id);
        expect(originalPush?.status).toBe('verified');
        expect(verifiedPRReads).toBe(2);
        const stale = drift === 'stale PR';
        expect(refReadsAfterFinalPR).toBe(drift === 'third PR head' ? 0 : 1);
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(stale ? 'publish' : 'held');
        expect(f.job.freshTarget?.failure?.reason).toMatch(stale ? /still reports its original head/ :
            drift === 'third PR head' ? /Original PR/ : /Live source or target moved/);
        f.reopen();
        f.live.before = () => {};
        if (stale) {
            stoppedSelectors(f);
            await f.run();
            expect(f.job.freshTarget).toMatchObject({ phase: 'return-card', verifiedPush: id });
        } else {
            await deliveryPoll(f);
            expect(f.job.freshTarget?.phase).toBe('held');
        }
        expect(f.store.getEffect(id)).toEqual(originalPush);
        expect(pushIntents(f)).toEqual([{ id }]);
        expect(f.live).toMatchObject({ push: 1, moves: 0 });
    },
);

test.each(['restored', 'restored after HTTP 500', 'restored after wrapped HTTP 503', 'different PR', 'different owner', 'advanced target', 'forbidden'] as const)(
    'keeps a verified push while its original PR read is unavailable, then observes %s', async outcome => {
        const f = await freshFixture();
        await reviewed(f);
        const id = 'harness:' + f.job.id + ':push:' + f.job.head;
        const status = outcome === 'restored after HTTP 500' ? 500 : 503;
        let failedReads = 0;
        f.live.before = (program, args) => {
            if (program === 'gh' && args[1]?.endsWith('/pulls/61') && f.store.getEffect(id)?.status === 'verified') {
                failedReads++;
                throw new Error(outcome === 'restored after HTTP 500' || outcome === 'restored after wrapped HTTP 503'
                    ? `gh exited 1: Error: HTTP ${status}: unavailable` : 'gh: HTTP 503 unavailable');
            }
        };
        await f.run();
        expect(failedReads).toBe(2);
        const originalPush = f.store.getEffect(id);
        expect(originalPush?.status).toBe('verified');
        expect(f.job.freshTarget).toMatchObject({ phase: 'publish', failure: { reason: expect.stringContaining(String(status)) } });
        f.reopen();
        stoppedSelectors(f);
        // The next poll can hit the same outage during its ownership read.
        await f.run();
        expect(failedReads).toBe(4);
        expect(f.job.freshTarget?.phase).toBe('publish');
        if (outcome === 'different PR') f.live.prNode = 'other-pr';
        if (outcome === 'different owner') f.live.owner = 'different-owner';
        if (outcome === 'advanced target') f.live.target = '8'.repeat(40);
        f.live.before = (program, args) => {
            if (outcome === 'forbidden' && program === 'gh' && args[1]?.endsWith('/pulls/61'))
                throw new Error('gh: HTTP 403 forbidden');
        };
        await f.run();
        expect(f.job.freshTarget?.phase, f.job.freshTarget?.failure?.reason).toBe(outcome.startsWith('restored') ? 'return-card' : 'held');
        if (outcome.startsWith('restored')) expect(f.job.freshTarget?.verifiedPush).toBe(id);
        else expect(f.job.freshTarget?.verifiedPush).toBeUndefined();
        expect(f.store.getEffect(id)).toEqual(originalPush);
        expect(pushIntents(f)).toEqual([{ id }]);
        expect(f.live.push).toBe(1);
        expect(f.live.moves).toBe(0);
        expect(conflictRefreshesUsed(f.job)).toBe(1);
    },
);

test('HTTP 500 holds publication before a verified push exists', async () => {
    const f = await freshFixture();
    await reviewed(f);
    let failedReads = 0;
    f.live.before = (program, args) => {
        if (program === 'gh' && args[1]?.endsWith('/pulls/61')) {
            failedReads++;
            throw new Error('gh: HTTP 500 unavailable');
        }
    };
    await f.run();
    expect(failedReads).toBe(1);
    expect(f.job.freshTarget).toMatchObject({ phase: 'held', failure: { reason: expect.stringContaining('HTTP 500') } });
    expect(pushIntents(f)).toEqual([]);
    expect(f.live).toMatchObject({ push: 0, moves: 0 });
});
