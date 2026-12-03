import { afterEach, expect, test, vi } from 'vitest';
import { alertWriterFixture } from '../../support/alert-writer';
import { cleanupFakes, REPOSITORY } from '../../support/fake-github';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { Store } from '../../../../../server/store/store';
import { projectById } from '../../../../../server/office/projects';
import * as holds from '../../../../../server/office/project-holds';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { retireInactiveDeliveries } from '../../../../../server/delivery/recovery/retire-unstarted-delivery';
import { enqueueRequest } from '../../../../../server/scheduling/requests';
import { workKey, type EffectIntent, type WorkClaim } from '../../../../../src/shared';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['alert collision','issue collision','successor','branch','tracking Effect','delivery Effect','covering owner'] as const)('%s is visible before reserving a claim', async change => {
    const o = alertWriterFixture();
    const rows = o.store.state.coordination!.alertIssues!;
    if (change === 'alert collision') rows.push({...o.record,issue:33});
    if (change === 'issue collision') rows.push({...o.record,id:'dependabot-alert-58',alert:58});
    if (change === 'successor') o.delivery.jobs.unshift({...o.job,id:'earlier',status:'cancelled'});
    if (change === 'branch') o.job.branch = 'codex/retained';
    if (change === 'covering owner') Object.assign(o.record,{covered:{project:o.store.project.id,repository:REPOSITORY,
        job:o.job.id,issue:o.record.issue,alert:o.record.alert}});
    if (change.endsWith('Effect')) {
        const own = change === 'delivery Effect' ? o.job.id : o.record.id;
        o.store.putEffect({ id:'fixture',work:{projectId:o.store.project.id,kind:'delivery',id:own},attemptId:own,status:'uncertain' } as EffectIntent);
    }
    expect(o.project().eligibility.state).toBe('waiting');
    expect(o.project().claimEligible?.()).toBe(false);
    await o.tick();
    expect(o.controls.reads).toBe(0);
    expect(o.worker).not.toHaveBeenCalled();
});

test('historical admission is proven by the original ready review', async () => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    delete o.job.admission;
    delete o.job.admittedAssignees;
    o.store.state.coordination!.listener.reviews.push({id:'original',key:'GH-5',status:'ready',
        queuedAt:o.job.requestedAt,owner:o.job.id,workRequested:'manual'} as any);
    await o.tick();
    expect(o.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    expect(o.worker).not.toHaveBeenCalled();
});

test('unclaimed entry and a model-route wait perform no GET',async () => {
    const o = alertWriterFixture();
    await o.delivery.step(o.job);
    expect(o.controls.reads).toBe(0);
    const quota = {wait:()=>({state:'waiting',reason:'account route unavailable',owner:'Alex',nextCheckAt:'2027-01-01T00:00:00Z'})};
    Object.assign(o.engine.agents,{quota});
    await o.pump();
    expect(o.controls.reads).toBe(0);
    expect(o.worker).not.toHaveBeenCalled();
});

test('one fixed job releases the scheduler for an unrelated ordinary writer', async () => {
    const o = alertWriterFixture();
    await o.tick();
    expect(o.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    o.f.state.issues[6] = {...o.f.state.issue,number:6,body:'Other issue',html_url:'https://github.com/'+REPOSITORY+'/issues/6'};
    o.delivery.enqueue('GH-6',0,undefined,{kind:'manual',reference:'fixture:6'},['JFusco']);
    o.f.state.cards.push({id:'issue-six',kind:'Issue',number:6,status:'ready'});
    const step = vi.spyOn(GitHubDelivery.prototype, 'step');
    await o.tick();
    expect(step.mock.calls).toEqual([[o.delivery.jobs.find(job => job.key === 'GH-6'), o.coordinator.dependencyStores]]);
    expect(step.mock.calls[0][1]?.().get(o.store.project.id)).toBe(o.store);
    expect(o.worker).toHaveBeenCalledTimes(1);
    expect(o.worker.mock.calls[0][3]).toMatchObject({ticket:'GH-6'});
    expect(o.controls.reads).toBe(1);
});

test.each(['removed', 'rebound'])('a tracking row %s during dependency refresh keeps the original job waiting after restart', async change => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    o.open();
    const refresh = vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockResolvedValueOnce(undefined);
    expect(o.job.dependabotWriterBinding).toBeUndefined();
    const pumping = o.pump();
    o.store.transaction(() => {
        const rows = o.store.state.coordination!.alertIssues!;
        if (change === 'removed') rows.splice(0, 1);
        else rows[0] = { ...o.record, id: 'dependabot-alert-58', alert: 58 };
    });
    await pumping;
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(o.job).toMatchObject({ status: 'queued', steps: [] });
    expect(o.worker).not.toHaveBeenCalled();

    const r = o.reopen();
    expect(r.job.dependabotWriterBinding).toEqual({ projectId: r.store.project.id, repository: REPOSITORY,
        jobId: o.job.id, issue: 5, trackingId: 'dependabot-alert-57', alert: 57 });
    expect(r.project().claimEligible?.()).toBe(false);
    await r.pump();
    expect(r.job).toMatchObject({ id: o.job.id, status: 'queued', steps: [] });
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.controls.reads).toBe(0);
    expect(o.f.state.mutations).toEqual([]);
});

test('a historical retained branch keeps its alert identity when the pump loses the tracking row', async () => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    o.job.branch = 'codex/retained';
    o.open();
    const refresh = vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        o.store.transaction(() => { o.store.state.coordination!.alertIssues!.splice(0, 1); });
    });
    const original = { id: o.job.id, branch: 'codex/retained', status: 'queued', steps: [],
        dependabotWriterBinding: { jobId: o.job.id, issue: 5, trackingId: o.record.id, alert: 57 } };
    const stageStart = expect.objectContaining({ kind: 'github-delivery-stage', ticket: 'GH-5' });

    await o.pump();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(o.job).toMatchObject(original);
    expect(o.store.state.events).not.toContainEqual(stageStart);
    expect(o.worker).not.toHaveBeenCalled();

    const r = o.reopen();
    await r.pump();
    expect(r.job).toMatchObject(original);
    expect(r.store.state.events).not.toContainEqual(stageStart);
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.controls.reads).toBe(0);
    expect(o.f.state.mutations).toEqual([]);
});

test('enqueue saves the alert identity before the first delivery pass', async () => {
    const o = alertWriterFixture();
    o.open();
    const binding = { projectId: o.store.project.id, repository: REPOSITORY,
        jobId: o.job.id, issue: 5, trackingId: o.record.id, alert: 57 };
    expect(o.job.dependabotWriterBinding).toEqual(binding);
    o.store.transaction(() => { o.store.state.coordination!.alertIssues!.splice(0, 1); });

    const r = o.reopen();
    expect(r.job.dependabotWriterBinding).toEqual(binding);
    await r.pump();
    expect(r.job).toMatchObject({ id: binding.jobId, status: 'queued', steps: [], dependabotWriterBinding: binding });
    expect(r.store.state.events).not.toContainEqual(expect.objectContaining({ kind: 'github-delivery-stage', ticket: 'GH-5' }));
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.controls.reads).toBe(0);
    expect(o.f.state.mutations).toEqual([]);
});

test('a delivery claim revoked during dependency refresh cannot enter the writer', async () => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    const step = vi.spyOn(GitHubDelivery.prototype, 'step');
    vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        await Promise.resolve();
        o.store.finishClaim(currentAssignment()!.claim.id, 'interrupted');
    });
    await o.pump(false);
    expect(step).not.toHaveBeenCalled();
    expect(o.controls.reads).toBe(0);
    expect(o.worker).not.toHaveBeenCalled();
    const r = o.reopen();
    expect(r.job.dependabotWriterBinding).toMatchObject({ jobId: o.job.id, trackingId: o.record.id });
    await r.pump();
    expect(o.controls.reads).toBe(1);
    expect(r.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    expect(r.worker).not.toHaveBeenCalled();
});

test.each(['removed', 'rebound issue', 'rebound alert'])('tracking row %s during the first alert read still gates the original job after restart', async change => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    o.open();
    o.controls.beforeRead = () => {
        const rows = o.store.state.coordination!.alertIssues!;
        if (change === 'removed') rows.splice(0, 1);
        if (change === 'rebound issue') o.record.issue = 33;
        if (change === 'rebound alert') rows[0] = { ...o.record, id: 'dependabot-alert-58', alert: 58 };
    };
    await o.pump();
    expect(o.controls.reads).toBe(1);
    expect(o.worker).not.toHaveBeenCalled();

    const r = o.reopen();
    expect(r.job.dependabotWriterBinding).toMatchObject({ jobId: o.job.id, issue: 5, trackingId: 'dependabot-alert-57', alert: 57 });
    expect(r.project().eligibility).toMatchObject({ state: 'waiting', reason: expect.stringContaining('original alert tracking record') });
    expect(r.project().claimEligible?.()).toBe(false);
    await r.pump();
    await r.pump();
    expect(r.job).toMatchObject({ id: o.job.id, status: 'queued', steps: [] });
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.controls.reads).toBe(1);

    o.f.state.issues[6] = { ...o.f.state.issue, number: 6, body: 'Other issue', html_url: 'https://github.com/' + REPOSITORY + '/issues/6' };
    r.delivery.enqueue('GH-6', 0, undefined, { kind: 'manual', reference: 'fixture:6' }, ['JFusco']);
    o.f.state.cards.push({ id: 'issue-six', kind: 'Issue', number: 6, status: 'ready' });
    await r.tick();
    expect(r.worker).toHaveBeenCalledTimes(1);
    expect(r.worker.mock.calls[0][3]).toMatchObject({ ticket: 'GH-6' });
    expect(r.job).toMatchObject({ status: 'queued', steps: [] });
});

test.each([
    ['covering binding', 'before'], ['covering binding', 'during'],
    ['retained branch', 'before'], ['retained branch', 'during'],
    ['tracking Effect', 'before'], ['tracking Effect', 'during'],
    ['assignment Effect', 'before'], ['assignment Effect', 'during'],
])('%s recorded %s the issue read prevents retirement', async (owner, when) => {
    const o = alertWriterFixture();
    o.f.state.issue.state = 'closed';
    const covered = { project: o.store.project.id, repository: REPOSITORY, job: o.job.id, issue: o.record.issue, alert: o.record.alert };
    const retain = () => {
        if (owner === 'covering binding') Object.assign(o.record, { covered });
        if (owner === 'retained branch') o.job.branch = 'codex/retained';
        if (owner === 'assignment Effect') o.store.putEffect({ id: 'assignment-effect', operation: 'github-issue-assign',
            work: { projectId: o.store.project.id, kind: 'delivery', id: 'GH-5' },
            target: 'https://github.com/' + REPOSITORY + '/issues/5', payload: {},
            attemptId: 'own-assignment-attempt', status: 'uncertain',
        } as EffectIntent);
        if (owner === 'tracking Effect') o.store.putEffect({ id: 'tracking-effect',
            work: { projectId: o.store.project.id, kind: 'delivery', id: o.record.id },
            attemptId: o.record.id, status: 'uncertain',
        } as EffectIntent);
    };
    const readIssue = o.delivery.api.bind(o.delivery);
    const api = vi.spyOn(o.delivery, 'api').mockImplementation(async path => {
        if (when === 'during') retain();
        return readIssue(path);
    });
    if (when === 'before') retain();
    await retireInactiveDeliveries(o.delivery);
    expect(api).toHaveBeenCalledTimes(when === 'before' ? 0 : 1);
    expect(o.job).toMatchObject({ status: 'queued', steps: [] });
    expect(o.job.dependabotWriterObservation).toBeUndefined();
    if (owner === 'covering binding') expect(o.record).toMatchObject({ covered });
    if (owner === 'retained branch') expect(o.job.branch).toBe('codex/retained');
    if (owner === 'assignment Effect') expect(o.store.getEffect('assignment-effect')).toMatchObject({ attemptId: 'own-assignment-attempt', status: 'uncertain' });
    if (owner === 'tracking Effect') expect(o.store.getEffect('tracking-effect')).toMatchObject({ attemptId: o.record.id, status: 'uncertain' });
    expect(o.f.state.mutations).toEqual([]);
});

test('an unmarked retired claim preserves ordinary closed-issue retirement', async () => {
    const o = alertWriterFixture();
    const claim = o.store.claimWork({ projectId: o.store.project.id, kind: 'delivery', id: o.job.id }, 'fixture', 'implement')!;
    o.store.finishClaim(claim.id, 'completed');
    o.f.state.issue.state = 'closed';
    await retireInactiveDeliveries(o.delivery);
    expect(o.job).toMatchObject({ status: 'cancelled', steps: [{ stage: 'source-lifecycle-readback' }] });
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test('cross-project prerequisite lost during the read does not authorize a fixed receipt', async () => {
    const o = alertWriterFixture(), other = new Store(':memory:',projectById('brain'),o.f.root);
    try {
        other.state.coordination = structuredClone(o.store.state.coordination!);
        const parent = other.state.coordination.jobs![0];
        parent.status = 'completed';
        const now = o.store.clock.now().toISOString();
        o.job.prerequisites = [{ target:{projectId:other.project.id,kind:'delivery',id:parent.id},condition:'job-completed',observedAt:now,evidence:'fixture'}];
        o.coordinator.dependencyStores = () => new Map([[o.store.project.id,o.store],[other.project.id,other]]);
        o.controls.beforeRead = () => { parent.status = 'blocked'; };
        await o.pump();
        expect(o.controls.reads).toBe(1);
        expect(o.job.dependabotWriterObservation).toBeUndefined();
        expect(o.worker).not.toHaveBeenCalled();
    } finally { other.close(); }
});

test('a duplicate tracking record cannot hide a covering owner from closed-issue retirement', async () => {
    const o = alertWriterFixture();
    Object.assign(o.record, {covered:{project:o.store.project.id, repository:REPOSITORY, job:o.job.id, issue:5, alert:57}});
    o.store.state.coordination!.alertIssues!.push({...o.record, issue:6});
    o.f.state.issue.state = 'closed';
    await retireInactiveDeliveries(o.delivery);
    expect(o.job).toMatchObject({status:'queued',steps:[]});
});

test('losing a historical tracking row during the closed issue read prevents retirement across restart', async () => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    delete o.job.admission;
    o.f.state.issue.state = 'closed';
    o.f.state.issues[6] = { ...o.f.state.issue, number: 6, html_url: 'https://github.com/' + REPOSITORY + '/issues/6' };
    o.delivery.enqueue('GH-6', 60);
    const unrelated = o.delivery.jobs.at(-1)!;
    unrelated.branch = 'codex/unrelated';
    const api = vi.spyOn(o.delivery, 'api').mockResolvedValueOnce(o.f.state.issue);
    expect(o.job.dependabotWriterBinding).toBeUndefined();
    const retirement = retireInactiveDeliveries(o.delivery);
    o.store.transaction(() => { o.store.state.coordination!.alertIssues!.splice(0, 1); });
    await retirement;
    expect(api).toHaveBeenNthCalledWith(1, 'issues/5');
    expect(o.job).toMatchObject({ status: 'queued', steps: [] });
    expect(unrelated).toMatchObject({ status: 'cancelled', branch: 'codex/unrelated', steps: [{ stage: 'source-lifecycle-readback' }] });

    const r = o.reopen();
    expect(r.job.dependabotWriterBinding).toMatchObject({ jobId: o.job.id, issue: 5, trackingId: o.record.id, alert: 57 });
    const afterRestart = vi.spyOn(r.delivery, 'api');
    await retireInactiveDeliveries(r.delivery);
    expect(afterRestart).not.toHaveBeenCalled();
    expect(r.job).toMatchObject({ id: o.job.id, status: 'queued', steps: [] });
    expect(o.f.state.mutations).toEqual([]);
});

test('retirement preserves the binding of a retained branch before a later tracking loss', async () => {
    const o = alertWriterFixture();
    delete o.job.dependabotWriterBinding;
    o.job.branch = 'codex/retained';
    o.f.state.issue.state = 'closed';
    const api = vi.spyOn(o.delivery, 'api');
    await retireInactiveDeliveries(o.delivery);
    expect(api).not.toHaveBeenCalled();
    o.store.transaction(() => { o.store.state.coordination!.alertIssues!.splice(0, 1); });
    const r = o.reopen();
    await retireInactiveDeliveries(r.delivery);
    expect(r.job).toMatchObject({ id: o.job.id, branch: 'codex/retained', status: 'queued', steps: [],
        dependabotWriterBinding: { jobId: o.job.id, issue: 5, trackingId: o.record.id, alert: 57 } });
    expect(o.f.state.mutations).toEqual([]);
});

test.each([
    ['queued', 'before'], ['queued', 'during'], ['working', 'during'],
] as const)('a %s request recorded %s the issue read keeps the original job queued', async (status, when) => {
    const o = alertWriterFixture();
    const jobId = o.job.id;
    o.f.state.issue.state = 'closed';
    o.f.state.issues[6] = { ...o.f.state.issue, number: 6, html_url: 'https://github.com/' + REPOSITORY + '/issues/6' };
    o.delivery.enqueue('GH-6');
    const queue = () => o.store.transaction(() => {
        const request = enqueueRequest(o.store, 'reconcile-implementation', 'GH-5');
        request.status = status;
        return request;
    });
    let request = when === 'before' ? queue() : undefined;
    const readIssue = o.delivery.api.bind(o.delivery);
    const api = vi.spyOn(o.delivery, 'api').mockImplementation(async path => {
        const issue = await readIssue(path);
        if (path === 'issues/5' && when === 'during') request = queue();
        return issue;
    });

    await retireInactiveDeliveries(o.delivery);
    expect(api.mock.calls).toEqual(when === 'before' ? [['issues/6']] : [['issues/5'], ['issues/6']]);
    expect(o.job).toMatchObject({ id: jobId, status: 'queued', steps: [] });
    expect(request).toMatchObject({ id: expect.any(String), key: 'GH-5', status });
    expect(o.store.state.coordination!.requests).toEqual([request]);
    expect(o.delivery.jobs.find(job => job.key === 'GH-6')).toMatchObject({
        status: 'cancelled', steps: [{ stage: 'source-lifecycle-readback' }],
    });
    expect(o.f.state.mutations).toEqual([]);
});

test.each([
    ['running', 'GH-5', 'queued'], ['stopping', 'GH-5', 'queued'], ['stopping', 'GH-6', 'cancelled'],
] as const)('a %s worker for %s during the issue read leaves the tracked job %s', async (status, ticket, disposition) => {
    const o = alertWriterFixture();
    const jobId = o.job.id;
    o.f.state.issue.state = 'closed';
    const readIssue = o.delivery.api.bind(o.delivery);
    const api = vi.spyOn(o.delivery, 'api').mockImplementationOnce(async path => {
        const issue = await readIssue(path);
        const at = o.store.clock.now().toISOString();
        o.store.beginWork({
            id: 'fixture-worker', requestId: 'separate-request', ticket, status, stage: 'reconcile-implementation',
            role: 'pm', task: 'Reconcile the issue', sessionId: '', provider: 'fixture', model: '', effort: '',
            startedAt: at, lastHeartbeatAt: at, endedAt: '', elapsedMs: 0, queuedMs: 0, inputTokens: null,
            outputTokens: null, durationUncertain: false, reportedAt: '',
        });
        return issue;
    });

    await retireInactiveDeliveries(o.delivery);
    expect(api.mock.calls).toEqual([['issues/5']]);
    expect(o.store.state.coordination!.requests ?? []).toEqual([]);
    expect(o.store.state.workLog).toMatchObject([{ id: 'fixture-worker', requestId: 'separate-request', ticket, status }]);
    expect(o.job).toMatchObject({ id: jobId, status: disposition,
        steps: disposition === 'queued' ? [] : [{ stage: 'source-lifecycle-readback' }] });
    expect(o.f.state.mutations).toEqual([]);
});

test('startup binds a historical tracked job before a scheduler tick can skip its retained branch', async () => {
    const o = alertWriterFixture();
    o.store.transaction(() => {
        delete o.job.dependabotWriterBinding;
        o.job.branch = 'codex/retained';
    });
    const r = o.reopen();
    const step = vi.spyOn(GitHubDelivery.prototype, 'step');
    await r.tick();
    expect(r.worker).not.toHaveBeenCalled();
    r.store.transaction(() => { r.store.state.coordination!.alertIssues!.splice(0, 1); });
    const restarted = o.reopen();
    await restarted.tick();
    expect(restarted.job).toMatchObject({ id: o.job.id, status: 'queued', branch: 'codex/retained', steps: [],
        dependabotWriterBinding: { jobId: o.job.id, issue: 5, alert: 57, trackingId: o.record.id } });
    expect(step).not.toHaveBeenCalled();
    expect(restarted.worker).not.toHaveBeenCalled();
    expect(o.controls.reads).toBe(0);
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['before', 'during'] as const)('a ticket hold applied %s the closed issue read preserves the tracked original', async when => {
    const o = alertWriterFixture();
    o.f.state.issue.state = 'closed';
    o.f.state.issues[6] = { ...o.f.state.issue, number: 6, html_url: 'https://github.com/' + REPOSITORY + '/issues/6' };
    o.delivery.enqueue('GH-6', 0);
    let held = when === 'before';
    vi.spyOn(holds, 'holdReason').mockImplementation((_project, key) => held && key === 'GH-5' ? 'Fixture hold' : undefined);
    const read = o.delivery.api.bind(o.delivery);
    const api = vi.spyOn(o.delivery, 'api').mockImplementation(async path => {
        const result = await read(path);
        if (path === 'issues/5') held = true;
        return result;
    });
    await retireInactiveDeliveries(o.delivery);
    expect(api.mock.calls.flat()).toEqual(when === 'before' ? ['issues/6'] : ['issues/5','issues/6']);
    expect(o.job).toMatchObject({ status: 'queued', steps: [] });
    expect(o.delivery.jobs.find(job => job.key === 'GH-6')?.status).toBe('cancelled');
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['tracking','tracked'] as const)('retirement respects %s intake on the exact issue without a pending Effect', async status => {
    const o = alertWriterFixture();
    o.store.state.coordination!.alertIssues![0].status = status;
    o.f.state.issue.state = 'closed';
    const api = vi.spyOn(o.delivery, 'api');
    await retireInactiveDeliveries(o.delivery);
    if (status === 'tracking') {
        expect(api).not.toHaveBeenCalled();
        expect(o.job).toMatchObject({ status: 'queued', steps: [] });
    } else {
        expect(api.mock.calls).toEqual([['issues/5']]);
        expect(o.job).toMatchObject({ status: 'cancelled', steps: [{ stage: 'source-lifecycle-readback' }] });
    }
    expect(o.f.state.mutations).toEqual([]);
});

test.each([
    ['stopping observation error', 'before'], ['claim-linked Effect', 'during'],
    ['changed index', 'before'], ['null marker', 'during'], ['running body', 'before'],
] as const)('%s %s the closed issue read preserves the pending original', async (fault, when) => {
    const o = alertWriterFixture();
    o.controls.alert.state = 'dismissed';
    await o.tick();
    expect(o.job.dependabotWriterWait?.fixedHandoff).toBe(false);
    const r = o.reopen();
    const { body } = r.store.db.prepare('SELECT body FROM work_claims').get() as { body: string };
    const claim: WorkClaim = JSON.parse(body);
    expect(claim).toMatchObject({ status: 'completed', dependabotAdmissionOnly: { disposition: 'pending' } });
    expect(r.store.activeClaims()).toEqual([]);
    o.f.state.issue.state = 'closed';
    const contradict = () => {
        if (fault === 'claim-linked Effect') {
            const at = r.store.clock.now().toISOString();
            r.store.putEffect({ id: 'claim-effect', work: { ...claim.work, id: 'other-job' }, attemptId: 'other-attempt',
                operation: 'github-issue-comment', target: 'other-target', authorization: 'fixture',
                status: 'uncertain', payload: { nested: [claim.id] }, expectedState: {},
                createdAt: at, dispatchedAt: at, verifiedAt: '', receipt: null, error: '', elapsedMs: null });
            return;
        }
        if (fault === 'changed index') {
            r.store.db.prepare('UPDATE work_claims SET work_key=? WHERE id=?').run(workKey({ ...claim.work, id: 'other-job' }), claim.id);
            return;
        }
        if (fault === 'stopping observation error') claim.stoppingObservationError = 'Unconfirmed process';
        if (fault === 'null marker') Object.assign(claim, { dependabotAdmissionOnly: null });
        if (fault === 'running body') Object.assign(claim, { status: 'running', endedAt: '' });
        r.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(JSON.stringify(claim), claim.id);
    };
    if (when === 'before') contradict();
    const read = r.delivery.api.bind(r.delivery);
    const api = vi.spyOn(r.delivery, 'api').mockImplementation(async path => {
        const issue = await read(path);
        if (when === 'during') contradict();
        return issue;
    });
    const original = structuredClone(r.job);
    await retireInactiveDeliveries(r.delivery);
    expect(api.mock.calls).toEqual(when === 'before' ? [] : [['issues/5']]);
    expect(r.job).toEqual(original);
    expect(r.store.state.events).not.toContainEqual(expect.objectContaining({ kind: 'github-delivery-retired' }));
    expect(r.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});


test.each(['before', 'during'] as const)('contradictory process evidence %s a reopened alert read prevents the first writer', async when => {
    const o = alertWriterFixture();
    o.controls.alert.state = 'dismissed';
    await o.tick();
    const first = o.store.db.prepare('SELECT id FROM work_claims').get() as {id: string};
    const contradict = () => o.store.db.prepare(`UPDATE work_claims SET body=json_set(body,'$.stoppingObservationError',?) WHERE id=?`)
        .run('Unconfirmed original termination', first.id);
    o.advance();
    o.open();
    if (when === 'before') contradict();
    else o.controls.beforeRead = contradict;
    await o.tick();
    expect(o.controls.reads).toBe(when === 'before' ? 1 : 2);
    expect(o.job).toMatchObject({status:'queued', steps:[]});
    expect(o.project().claimEligible?.()).toBe(false);
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});
