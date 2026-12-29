import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, readFileSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setImmediate } from 'node:timers/promises';
import { cleanupDeliveryScratch, scratchInstructions } from '../../../../server/delivery/candidate/delivery-scratch';
import * as removal from '../../../../server/delivery/candidate/remove-scratch';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { apiRoute } from '../../../../server/office/http/api-routes';
import { officeCapacity } from '../../../../server/office/projects';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function fixture(onDisk = false) {
    const f = fakeGitHub(5, { onDisk }), job = f.candidate({ status: 'completed' }), root = f.artifactRoot(job);
    f.store.state.coordination!.enabled = true;
    const scratch = resolve(root, '.office-scratch');
    mkdirSync(scratch);
    for (const file of ['test.png', 'notes.txt']) writeFileSync(resolve(scratch, file), 'temporary');
    writeFileSync(resolve(root, 'report.png'), 'retained');
    return { f, job, root, scratch, clean: (remove?: typeof removal.removeScratch) => cleanupDeliveryScratch(f.store, f.delivery.jobs, remove) };
}

function gate() {
    let release!: () => void;
    const wait = new Promise<void>(resolve => { release = resolve; });
    return { wait, release };
}

test('only the reserved folder goes, including temporary screenshots, once', async () => {
    const { f, root, scratch, clean } = fixture();
    expect(scratchInstructions(root)).toContain(scratch);
    await clean(); await clean();
    expect(existsSync(scratch)).toBe(false);
    expect(existsSync(resolve(root, 'report.png'))).toBe(true);
    expect(f.store.state.events.filter(e => e.kind === 'delivery-scratch-removed')).toHaveLength(1);
});

test.each(['claim', 'worker', 'stopping', 'pending cleanup', 'reference', 'active', 'head', 'identity', 'paused', 'draining', 'disabled'] as const)(
    'a %s arriving during assessment protects the files', async change => {
        const { f, job, scratch, clean } = fixture();
        const remove = vi.fn(async () => {});
        const assessment = clean(remove);
        switch (change) {
            case 'claim': f.store.claimWork({ kind: 'delivery', projectId: f.store.project.id, id: job.id }, 'test', 'validate'); break;
            case 'worker': case 'stopping':
                f.store.state.workLog = [{ requestId: job.id, status: change === 'worker' ? 'running' : 'stopping' } as any]; break;
            case 'pending cleanup': job.candidateCleanup = { status: 'pending', detail: '', at: '' }; break;
            case 'reference': job.detail = resolve(scratch, 'test.png'); break;
            case 'active': job.status = 'blocked'; break;
            case 'head': job.head = 'd'.repeat(40); break;
            case 'identity': f.store.state.coordination!.jobs = [structuredClone(job)]; break;
            case 'disabled': f.store.state.coordination!.enabled = false; break;
            default: f.store.state[change] = true;
        }
        await assessment;
        expect(remove).not.toHaveBeenCalled();
        expect(readFileSync(resolve(scratch, 'test.png'), 'utf8')).toBe('temporary');
    });

test.each(['running', 'stopping'] as const)('a %s reconciliation claim protects its delivery until released', async status => {
    const { f: { store }, job, scratch, clean } = fixture();
    job.stoppedCard = { id: 'card-episode', stage: job.stage, stop: '', reason: '', repository: store.project.repository, phase: 'moved' };
    scheduleStoppedCards(store);
    const request = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card')!;
    expect(request).toMatchObject({ key: job.key, head: job.stoppedCard.id });
    expect(request.id).not.toBe(job.id);
    const poll = enqueueRequest(store, 'poll');
    const pollClaim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: poll.id }, 'test', 'poll');
    expect(pollClaim).toBeTruthy();

    const remove = vi.fn(removal.removeScratch);
    const assessment = clean(remove);
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'test', request.action)!;
    if (status === 'stopping') store.finishClaim(claim.id, status);
    await assessment;
    expect(remove).not.toHaveBeenCalled();
    expect(readFileSync(resolve(scratch, 'test.png'), 'utf8')).toBe('temporary');
    expect(store.state.events.filter(e => e.kind === 'delivery-scratch-removed')).toHaveLength(0);

    store.finishClaim(claim.id, 'completed');
    await clean(remove);
    expect(remove).toHaveBeenCalledTimes(1);
    expect(existsSync(scratch)).toBe(false);
    expect(store.state.events.filter(e => e.kind === 'delivery-scratch-removed')).toHaveLength(1);
});

test.each(['scratch', 'parent', 'replacement', 'disposal'] as const)('a changed path is preserved (%s)', async change => {
    const { f, root, scratch, clean } = fixture();
    const assessment = clean();
    if (change === 'disposal') symlinkSync(root, resolve(f.store.dataRoot, '.office-scratch-removals'), 'dir');
    else {
        const path = change === 'parent' ? root : scratch;
        renameSync(path, path + '-away');
        if (change === 'replacement') mkdirSync(scratch);
        else symlinkSync(path + '-away', path, 'dir');
    }
    writeFileSync(resolve(scratch, 'new'), 'new');
    await assessment;
    expect(readFileSync(resolve(scratch, 'new'), 'utf8')).toBe('new');
    expect(existsSync(resolve(root, 'report.png'))).toBe(true);
});

test('assignment polls, health and other work proceed while one removal waits, including during drain', async () => {
    const { f, job, scratch, clean } = fixture(), started = gate(), finish = gate();
    const realRemove = removal.removeScratch;
    const remove = vi.spyOn(removal, 'removeScratch').mockImplementation(async target => {
        started.release();
        await finish.wait;
        await realRemove(target);
    });
    const coordinator = new Coordinator(f.store, f.engine, f.execute);
    coordinator.readAssignments = async () => [];
    await coordinator.poll();
    expect(coordinator.state.listener.error).toBe('');
    await started.wait;
    const inFlight = clean();
    try {
        expect(existsSync(scratch)).toBe(false);
        mkdirSync(scratch);
        writeFileSync(resolve(scratch, 'new'), 'later worker');
        await coordinator.poll();
        expect(coordinator.state.listener.error).toBe('');
        expect(coordinator.polling).toBe(false);
        expect(remove).toHaveBeenCalledTimes(1);
        await setImmediate();
        const offices = { capacity: officeCapacity(), entries: new Map([[f.store.project.id, { store: f.store, engine: f.engine, coordinator }]]),
            operations: { count: 0 }, fence: { read: () => ({ status: 'open' }) }, stores: () => new Map() };
        const url = new URL('http://127.0.0.1/api/health?deployment=1');
        const response = await apiRoute(new Request(url), url, { offices, store: f.store, engine: f.engine,
            itSpecialist: { running: false }, loadedRevision: { hash: 'test' } } as any);
        expect(await response!.json()).toMatchObject({ ok: true, busy: false });
        const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: 'other' }, 'test', 'implement');
        expect(claim).toBeTruthy();
        f.store.finishClaim(claim!.id, 'completed');
        job.status = 'queued';
        f.store.state.draining = true;
        await coordinator.poll();
        expect(coordinator.polling).toBe(false);
        expect(f.store.state.events.some(e => e.kind === 'delivery-scratch-removed')).toBe(false);
    } finally { finish.release(); await inFlight; }
    expect(readFileSync(resolve(scratch, 'new'), 'utf8')).toBe('later worker');
    expect(f.store.state.events.filter(e => e.kind === 'delivery-scratch-removed')).toHaveLength(1);
});

test('a partial failure is retried after restart by identity, preserving a replacement and durable evidence', async () => {
    const { f, root, scratch, clean, job } = fixture(true);
    job.status = 'cancelled';
    f.store.save();
    const disposal = resolve(f.store.dataRoot, removal.disposalName);
    const unrelated = ['earlier.1.2.3', 'later.1.2.3'].map(entry => resolve(disposal, entry));
    mkdirSync(unrelated[0], { recursive: true });
    let path = '';
    await clean(async target => {
        path = removal.detachedPath(target);
        unlinkSync(resolve(path, 'notes.txt'));
        throw Error('Interrupted');
    });
    mkdirSync(unrelated[1]);
    expect(existsSync(resolve(path, 'test.png'))).toBe(true);
    expect(f.store.state.events.some(e => e.kind === 'delivery-scratch-removed')).toBe(false);
    mkdirSync(scratch);
    writeFileSync(resolve(scratch, 'replacement'), 'keep');
    const { store, delivery } = f.reopen();
    await cleanupDeliveryScratch(store, delivery.observableJobs());
    expect(existsSync(path)).toBe(false);
    expect(unrelated.every(entry => existsSync(entry))).toBe(true);
    expect(readFileSync(resolve(scratch, 'replacement'), 'utf8')).toBe('keep');
    expect(readFileSync(resolve(root, 'report.png'), 'utf8')).toBe('retained');
    expect(store.state.events.filter(e => e.kind === 'delivery-scratch-removed')).toHaveLength(1);
});

test('the service admits at most two walks, coalesces overlap and verifies absence before recording removal', async () => {
    const projects = [fixture(), fixture(), fixture()], finish = gate();
    const remove = vi.fn(() => finish.wait);
    const pending = projects.map(project => project.clean(remove));
    try {
        await setImmediate();
        expect(remove).toHaveBeenCalledTimes(2);
        expect(projects[0].clean(remove)).toBe(pending[0]);
        expect(existsSync(projects[2].scratch)).toBe(true);
    } finally { finish.release(); await Promise.all(pending); }
    for (const { f } of projects) expect(f.store.state.events.some(e => e.kind === 'delivery-scratch-removed')).toBe(false);
    await projects[2].clean();
    expect(existsSync(projects[2].scratch)).toBe(false);
});

test('a stopped service leaves a detached directory for a fresh poll and never writes through its old store', async () => {
    const { f, clean } = fixture(true), started = gate(), finish = gate();
    f.store.save();
    const emit = vi.spyOn(f.store, 'emit');
    let path = '';
    const inFlight = clean(async target => {
        path = removal.detachedPath(target);
        started.release();
        await finish.wait;
    });
    await started.wait;
    const { store, delivery } = f.reopen();
    finish.release();
    await inFlight;
    expect(emit).not.toHaveBeenCalled();
    expect(existsSync(path)).toBe(true);
    const job = delivery.jobs[0];
    job.detail = 'Retain .office-scratch for QA';
    await cleanupDeliveryScratch(store, delivery.jobs);
    expect(existsSync(path)).toBe(true);
    job.detail = '';
    renameSync(path, path + '-old');
    mkdirSync(path);
    writeFileSync(resolve(path, 'changed'), 'keep');
    await cleanupDeliveryScratch(store, delivery.jobs);
    expect(readFileSync(resolve(path, 'changed'), 'utf8')).toBe('keep');
    expect(store.state.events.some(e => e.kind === 'delivery-scratch-removed')).toBe(false);
});

test('a later poll visits work beyond the bounded inspection window', async () => {
    const { f, job, clean, scratch } = fixture();
    f.delivery.jobs.unshift(...Array.from({ length: 64 }, (_, i) => ({ ...job, id: 'older-' + i })));
    await clean();
    expect(existsSync(scratch)).toBe(true);
    await clean();
    expect(existsSync(scratch)).toBe(false);
});
