import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, REPOSITORY } from '../../support/fake-github';
import { alertWriterFixture } from '../../support/alert-writer';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import * as holds from '../../../../../server/office/project-holds';
import { retireInactiveDeliveries } from '../../../../../server/delivery/recovery/retire-unstarted-delivery';
import { GitHubMonitor } from '../../../../../server/github/github';
import { noteGitHubFailure } from '../../../../../server/github/refusal-capture';
import type { command } from '../../../../../server/workers/process';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['2026-11-25T00:00:00Z', null])('fixed observation with fixed_at %s survives service recovery and equivalent reads', async fixedAt => {
    const o = alertWriterFixture(fixedAt);
    const jobId = o.job.id;
    await o.pump(false);
    expect(o.controls.reads).toBe(1);
    expect(o.job.dependabotWriterObservation).toEqual({ state:'fixed', projectId:o.store.project.id, repository:REPOSITORY,
        issue:5, alert:57, trackingId:o.record.id, jobId, observedAt:o.store.clock.now().toISOString(), fixedAt });
    const saved = structuredClone(o.job.dependabotWriterObservation);
    expect(o.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    expect(o.worker).not.toHaveBeenCalled();
    const r = o.reopen();
    expect(r.store.activeClaims()).toHaveLength(0);
    expect(r.job.status).toBe('queued');
    expect(r.project().eligibility.state).toBe('waiting');
    expect(r.project().claimEligible?.()).toBe(false);
    await r.pump();
    expect(o.controls.reads).toBe(1);
    o.advance();
    o.controls.alert.fixed_at = '2026-12-01T12:00:00Z';
    await r.pump();
    expect(o.controls.reads).toBe(2);
    o.f.state.issue.state = 'closed';
    await retireInactiveDeliveries(r.delivery);
    expect(r.job).toMatchObject({id:jobId,status:'queued',head:'',worktree:'',steps:[],dependabotWriterObservation:saved});
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test('an exact open alert starts the ordinary worker, including after a verified reopen', async () => {
    const o = alertWriterFixture();
    await o.pump();
    const hint = structuredClone(o.job.dependabotWriterObservation);
    o.advance(); o.open();
    o.controls.alert.security_advisory.withdrawn_at = '2026-12-01T00:00:00Z';
    await o.pump();
    expect(o.job.dependabotWriterWait).toMatchObject({fixedHandoff:true,reason:expect.stringMatching(/withdrawn/i)});
    expect(o.worker).not.toHaveBeenCalled();
    o.advance();
    o.controls.alert.security_advisory.withdrawn_at = null;
    await o.pump();
    expect(o.controls.reads).toBe(3);
    expect(o.worker).toHaveBeenCalledTimes(1);
    expect(o.job.dependabotWriterWait).toBeUndefined();
    expect(o.job.dependabotWriterObservation).toEqual(hint);
});

test.each(['mismatched URL','wrong number','missing URL','dismissed','provider failure'] as const)('%s stays pending and then an exact open response starts one writer', async kind => {
    const o = alertWriterFixture(); o.open();
    const valid = structuredClone(o.controls.alert);
    if (kind === 'mismatched URL') o.controls.alert.url = 'https://api.github.com/repos/other/repo/dependabot/alerts/57';
    if (kind === 'wrong number') o.controls.alert.number = 58;
    if (kind === 'missing URL') delete o.controls.alert.html_url;
    if (kind === 'dismissed') o.controls.alert.state = 'dismissed';
    if (kind === 'provider failure') o.controls.fail = 'HTTP 404';
    await o.pump();
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.job.dependabotWriterWait).toMatchObject({fixedHandoff:false,reason:expect.any(String)});
    expect(o.job.dependabotWriterObservation).toBeUndefined();
    o.controls.alert = valid; o.controls.fail = ''; o.advance();
    await o.pump();
    expect(o.worker).toHaveBeenCalledTimes(1);
});

test.each(['open','fixed'])('a Ready card that closed during the board read displaces %s', async state => {
    const o = alertWriterFixture();
    if (state === 'open') o.open();
    o.job.automaticStatus = 'Ready';
    const board = (await o.engine.github.board())!;
    board.items[0].state = 'CLOSED';
    vi.spyOn(o.engine.github,'board').mockResolvedValue(board);
    await o.pump();
    expect(o.controls.reads).toBe(1);
    expect(o.job).toMatchObject({status:'queued',steps:[],branch:''});
    expect(o.job.dependabotWriterObservation).toBeUndefined();
    expect(o.job.featureBinding).toBeUndefined();
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['fixed', 'reopened'])('reassignment during the board read preserves the disposition of a %s alert', async state => {
    const o = alertWriterFixture();
    o.job.automaticStatus = 'Ready';
    if (state === 'reopened') {
        await o.pump();
        expect(o.job.dependabotWriterWait?.fixedHandoff).toBe(true);
        o.advance();
        o.open();
    }
    const saved = structuredClone(o.job.dependabotWriterObservation);
    const board = (await o.engine.github.board())!;
    vi.spyOn(o.engine.github, 'board').mockImplementation(async () => {
        o.f.state.issue.assignees = [{ login: 'someone-else' }];
        return board;
    });
    await o.pump();
    expect(o.job.dependabotWriterWait).toMatchObject({
        fixedHandoff: state === 'reopened',
        reason: expect.stringContaining('admitted owner'),
    });
    expect(o.job.dependabotWriterObservation).toEqual(saved);
    expect(o.job).toMatchObject({ status: 'queued', steps: [] });
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['settled','revoked claim','hold','owner','marker','covered','candidate'] as const)('displacement during alert read preserves %s', async change => {
    const o = alertWriterFixture();
    o.controls.beforeRead = () => {
        if (change === 'settled') o.job.status = 'completed';
        if (change === 'revoked claim') o.store.finishClaim(currentAssignment()!.claim.id,'interrupted');
        if (change === 'hold') vi.spyOn(holds, 'holdReason').mockReturnValue('Held in fixture');
        if (change === 'owner') o.f.state.issue.assignees = [{login:'someone-else'}];
        if (change === 'marker') o.f.state.issue.body = 'Changed';
        if (change === 'covered') Object.assign(o.record,{covered:{job:o.job.id,project:o.store.project.id,repository:REPOSITORY,issue:5,alert:57}});
        if (change === 'candidate') o.job.branch = 'retained';
    };
    await o.pump();
    expect(o.job.dependabotWriterObservation).toBeUndefined();
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
    expect(o.job.status).toBe(change === 'settled' ? 'completed' : 'queued');
    if (change === 'candidate') expect(o.job.branch).toBe('retained');
    if (change === 'covered') expect(o.project().claimEligible?.()).toBe(false);
});

test('provider refusal keeps the later attributable reset after restart', async () => {
    const o = alertWriterFixture(), now = o.store.clock.now();
    const deadline = new Date(+now + 30 * 60000).toISOString();
    o.controls.fail = 'HTTP 429: fixture';
    o.controls.beforeRead = () => noteGitHubFailure({args:'gh api',at:now.toISOString(),text:o.controls.fail,readOnly:true,
        refusal:{principal:'operator',resource:'core',readOnly:true,secondary:false,text:o.controls.fail,at:now.toISOString(),
            deadline:new Date(+now + 600000).toISOString(),late:Promise.resolve(deadline)}});
    await o.pump();
    expect(o.job.dependabotWriterWait?.nextCheckAt).toBe(deadline);
    const r = o.reopen();
    o.advance(11 * 60000);
    expect(r.project().claimEligible?.()).toBe(false);
    await r.pump();
    expect(o.controls.reads).toBe(1);
});

test('a returned board-page refusal defers both reads until the later reset across restart', async () => {
    const o = alertWriterFixture(), now = o.store.clock.now();
    const deadline = new Date(+now + 30 * 60000).toISOString();
    const refusalText = 'HTTP 429: fixture board page rate limit';
    o.job.automaticStatus = 'Ready';
    const page = vi.fn<typeof command>(async (_program, args, options) => {
        noteGitHubFailure({ args: args.join(' '), at: now.toISOString(), text: 'Board page request failed', readOnly: true,
            refusal: { principal: 'operator', resource: 'graphql', readOnly: true, secondary: false, text: refusalText,
                at: now.toISOString(), deadline: new Date(+now + 10 * 60000).toISOString(), late: Promise.resolve(deadline) } });
        options?.onGitHubRefusal?.(refusalText);
        throw new Error('Board page request failed');
    });
    const monitor = new GitHubMonitor(o.store, page);
    vi.spyOn(o.engine.github, 'board').mockImplementation(() => monitor.board());
    await o.pump();
    expect(o.job.dependabotWriterWait).toMatchObject({
        reason: expect.stringContaining(refusalText), nextCheckAt: deadline, fixedHandoff: false,
    });
    expect(page).toHaveBeenCalledTimes(1);
    o.advance(6 * 60000);
    await o.pump();
    expect(o.controls.reads).toBe(1);
    expect(page).toHaveBeenCalledTimes(1);

    const r = o.reopen();
    const board = vi.spyOn(r.engine.github, 'board');
    o.advance(23 * 60000);
    expect(r.project().eligibility).toMatchObject({ state: 'waiting', nextCheckAt: deadline });
    expect(r.project().claimEligible?.()).toBe(false);
    await r.pump();
    expect(o.controls.reads).toBe(1);
    expect(board).not.toHaveBeenCalled();

    o.advance(2 * 60000);
    await r.pump();
    expect(o.controls.reads).toBe(2);
    expect(board).toHaveBeenCalledTimes(1);
    expect(r.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    expect(r.worker).not.toHaveBeenCalled();
});

test('a future fix time waits for a fresh read before recording the first fixed observation', async () => {
    const fixedAt = '2026-12-02T16:00:01.000Z';
    const o = alertWriterFixture(fixedAt);
    await o.tick();
    expect(o.job.dependabotWriterObservation).toBeUndefined();
    expect(o.job.dependabotWriterWait).toMatchObject({ fixedHandoff: false, reason: expect.stringContaining('later') });
    expect(o.store.db.prepare("SELECT json_extract(body,'$.dependabotAdmissionOnly.disposition') AS disposition FROM work_claims").get())
        .toMatchObject({disposition:'pending'});
    const r = o.reopen();
    await r.tick();
    expect(o.controls.reads).toBe(1);
    o.advance();
    await r.tick();
    expect(o.controls.reads).toBe(2);
    expect(r.job.dependabotWriterObservation).toMatchObject({ state: 'fixed', fixedAt });
    expect(r.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    expect(o.worker).not.toHaveBeenCalled();
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});
