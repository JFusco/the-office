import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import type { IncidentEvent } from '../../../src/contracts/incidents';
import { withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import { followOffice } from '../../../server/overlord/follow-office';
import { operations } from '../../../server/overlord/follow-operations';
import type { FollowPolicy } from '../../../server/overlord/follow-policy';
import { digest, repairCase, startEvent } from '../../../server/overlord/repair-case';
import type { readActiveRelease } from '../../../server/release/active-release';
import { APP } from '../github/identity/support/route-fixture';
import { ENABLED, PAUSED, reviewRoute } from '../incidents/repair/resume-fixture';
import { checkpointFixture } from './follow-checkpoint-fixture';
import { factsFor, fixture } from './fixture';
import { progression } from './follow-fixture';
import { recordedRoutes } from './follow-routes-fixture';
import { admission, fixing } from './repair-fixture';

function fakeOffice(started = false, data?: string) {
    const { dir, info, active } = fixture();
    const a = admission({ projectId: 'alpha' });
    const incident = (started ? fixing(a) : a).incident;
    const item = { ...incident, actionFacts: factsFor(incident) };
    const health = { ...info, busy: false, repairResumes: ENABLED };
    const receipt = vi.fn<typeof readActiveRelease>(() => active);
    const base = '/api/incidents/' + item.id;
    const request = vi.fn<typeof fetch>(async (url, options) => {
        const endpoint = new URL(String(url));
        expect(endpoint.origin).toBe('http://127.0.0.1:4318');
        expect(options?.redirect).toBe('error');
        switch (endpoint.pathname + endpoint.search) {
            case '/api/health': return Response.json(health);
            case '/api/incidents?open=1': return Response.json({ incidents: [item] });
            case base: return Response.json({ incident: item, events: [] });
            case base + '/evidence': return Response.json({ packet: { digest: 'fixture' } });
            default: throw Error('Unexpected route');
        }
    });
    const office = followOffice(data ?? dir, 4318, request, receipt);
    const original = { source: active.commit, instance: health.serviceInstanceId, issue: a.search.issue?.number };
    return { dir, office, request, item, health, receipt, original, active, assessment: a };
}

test('a matching prior repair still requires the same service, fresh owner, current facts and an idle release', async () => {
    const { office, original, item, health } = fakeOffice(true);
    const read = () => office.active(item.id, original, true);
    expect(await read()).toMatchObject({ incident: { id: item.id, state: 'fixing', repair: { issue: { number: 38 } } } });
    expect(await office.active(item.id, { ...original, issue: 39 })).toBeNull();
    expect(await office.active(item.id, { ...original, source: 'b'.repeat(40) })).toBeNull();
    expect(await office.active(item.id, { ...original, instance: 'restarted' })).toBeNull();
    health.busy = true;
    expect(await read()).toBeNull();
    health.busy = false;
    health.readiness[0].ownershipFresh = false;
    expect(await read()).toBeNull();
    health.readiness[0].ownershipFresh = true;
    item.subjects[0].expected = 'hold';
    expect(await read()).toBeNull();
    item.subjects[0].expected = null;
    item.revision++;
    expect(await read()).toBeNull();
});

test.each(['fresh', 'stale', 'assigned', 'malformed', 'unreadable'])(
    'a bound repair rechecks ownership after waiting for polling (%s)', async owner => {
        const { dir, office, original, item, health, receipt, active } = fakeOffice(true);
        health.busy = true;
        receipt.mockImplementationOnce(() => {
            health.busy = false;
            health.readiness[0].ownershipFresh = owner !== 'stale';
            return active;
        });
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
        try {
            const bound = { ...original, fixEvent: 'bind-' + 'a'.repeat(64), merge: 'a'.repeat(40) };
            const result = office.active(item.id, bound, true, undefined, () => true);
            await vi.advanceTimersByTimeAsync(2500);
            const owners = join(dir, 'overlord', 'owners.json');
            if (owner === 'assigned' || owner === 'malformed' || owner === 'unreadable') {
                mkdirSync(join(dir, 'overlord'));
                if (owner === 'unreadable') mkdirSync(owners);
                else writeFileSync(owners, owner === 'assigned' ? JSON.stringify({ [item.id]: 'operator' }) : '{');
            }
            await vi.advanceTimersByTimeAsync(2500);
            expect(!!await result).toBe(owner === 'fresh');
            expect(receipt).toHaveBeenCalledTimes(3);
        } finally { vi.useRealTimers(); }
    });

test.each(['unchanged', 'changed revision', 'expired'] as const)(
    'idle handoff uses the inspected revision and ends at the deadline (%s)', async outcome => {
        const { data, dir, row } = await checkpointFixture();
        const { office, item, original, assessment, health, receipt, active, request } = fakeOffice(true, data);
        item.state = 'shipped';
        item.cause.kind = 'display-regression';
        item.revision = 8;
        item.actionFacts = factsFor(item);
        const { key, subjects } = repairCase(item);
        const merge = 'f'.repeat(40), fixEvent = 'bind-' + digest('fixture');
        const bindings = subjects.map(subject => ({ ...subject, disposition: 'route' as const, route: reviewRoute('1'),
            boundary: { kind: 'stage-left' as const, stage: 'review' } }));
        item.fixes = [{ event: fixEvent, commit: merge, bindings, pullRequest: null, boundAt: assessment.now.toISOString(), onMain: true }];
        const reply = request.getMockImplementation()!;
        if (outcome === 'expired') request.mockImplementation((url, options) =>
            performance.now() === 115000 && String(url).endsWith('/api/health')
                ? new Promise(resolve => setTimeout(() => resolve(Response.json({ ...health, busy: false })), 6000))
                : reply(url, options));
        const unexpected = async () => { throw Error('Unexpected operation'); };
        await withFollowCheckpoint(data, true, async session => {
            const policy: FollowPolicy = { ...session.policy, repositoryId: APP.repositoryId, mode: 'deliver',
                grant: { claim: key, source: original.source, files: ['src/health/status.ts'], test: 'tests/unit/ui/row.test.ts', bindings } };
            const { token, all } = recordedRoutes(session.store, data, policy.hook);
            all();
            const run = operations({ data, dir, office, row: { ...row, ...original, id: item.id, key, merge, fixEvent },
                session: { ...session, policy }, current: session.current }, {
                approvedBot: () => APP, followWorker: () => ({ diagnose: unexpected, prepare: unexpected }), publishApproved: unexpected,
                inspectRepair: async input => {
                    const incident = await input.incident();
                    if (!incident) return null;
                    health.busy = true;
                    receipt.mockImplementationOnce(() => {
                        if (outcome === 'changed revision') {
                            item.revision = 9;
                            item.actionFacts = factsFor(item);
                        }
                        health.busy = outcome === 'expired';
                        return active;
                    });
                    return { ...assessment, claim: key, incident, revision: incident.revision,
                        search: { ...assessment.search, claim: key, main: merge }, bindings,
                        merge: { pr: 12, commit: merge, base: original.source, head: 'b'.repeat(40), tree: 'c'.repeat(40), onMain: true } };
                },
            });
            vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
            try {
                const finished = vi.fn();
                const result = run.idle().then(finished);
                if (outcome === 'expired') {
                    await vi.advanceTimersByTimeAsync(115000);
                    const count = request.mock.calls.length;
                    await vi.advanceTimersByTimeAsync(5000);
                    expect(finished).toHaveBeenCalledExactlyOnceWith(false);
                    await vi.advanceTimersByTimeAsync(1000);
                    expect(request).toHaveBeenCalledTimes(count);
                } else await vi.advanceTimersByTimeAsync(5000);
                expect(finished).toHaveBeenCalledExactlyOnceWith(outcome === 'unchanged');
                await result;
                expect(token).not.toHaveBeenCalled();
            } finally { vi.useRealTimers(); }
        });
    });

test.each(['first', 'second'])('a resumed repair rejects duplicate ownership in the %s health snapshot', async snapshot => {
    const { office, item, receipt, active, health, original } = fakeOffice(true);
    const read = () => office.active(item.id, original, true);
    const single = health.readiness;
    expect(await read()).toMatchObject({ incident: { id: item.id } });
    for (const flags of [[true, false], [false, true], [true, true]]) {
        const duplicate = flags.map(ownershipFresh => ({ ...single[0], ownershipFresh }));
        health.readiness = snapshot === 'first' ? duplicate : single;
        receipt.mockImplementationOnce(() => {
            health.readiness = snapshot === 'second' ? duplicate : single;
            return active;
        });
        expect(await read()).toBeNull();
    }
});

test('a paused Office still reports release standing without granting work', async () => {
    const { office, item, health, request } = fakeOffice();
    expect(await office.active(item.id)).toMatchObject({ incident: { id: item.id } });
    health.repairResumes = PAUSED;
    expect(await office.active(item.id)).toBeNull();
    expect(await office.inspectRelease(item.id)).toMatchObject({ control: PAUSED, incident: { id: item.id } });
    expect(await office.evidence(item.id)).toEqual({ packet: { digest: 'fixture' } });
    request.mockClear();
    await expect(office.active('../other')).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
});

test('pinned Office reads report confirmed source drift independently of incident eligibility', async () => {
    const { office, item, health, request, original } = fakeOffice(true);
    const changed = vi.fn();
    health.serviceInstanceId = 'restarted';
    health.readiness[0].ownershipFresh = false;
    expect(await office.active(item.id, original, false, changed)).toBeNull();
    expect(changed).toHaveBeenCalledExactlyOnceWith('Office instance changed.');
    expect(request).toHaveBeenCalledTimes(2);
});

test.each(['active', 'inspectRelease'] as const)('release drop or replacement across the %s read rejects its result', async method => {
    const { office, item, receipt, active } = fakeOffice();
    for (const changed of [null, { ...active, manifestDigest: '1'.repeat(64) }]) {
        receipt.mockReturnValueOnce(active).mockReturnValueOnce(changed);
        await expect(office[method](item.id)).rejects.toThrow();
    }
});

test.each(['instance', 'owner', 'busy', 'paused'])('a mid-read change in %s prevents active admission', async change => {
    const { office, item, receipt, active, health, original } = fakeOffice();
    receipt.mockImplementationOnce(() => {
        if (change === 'instance') health.serviceInstanceId = 'another';
        if (change === 'owner') health.readiness[0].ownershipFresh = false;
        if (change === 'busy') health.busy = true;
        if (change === 'paused') health.repairResumes = PAUSED;
        return active;
    });
    expect(await office.active(item.id, original, true)).toBeNull();
    expect(receipt).toHaveBeenCalledTimes(2);
});

test('lost POST replies are confirmed by the exact original start and bind events after the incident advanced', async () => {
    const { w, bind, event } = progression();
    await bind();
    const events = w.ledger.events(w.id).reverse();
    const request = vi.fn<typeof fetch>(async (_, options) => {
        if (options?.method === 'POST') throw Error('Response lost');
        return Response.json({ incident: w.ledger.get(w.id), events });
    });
    const office = followOffice('/synthetic', 4321, request, () => null);
    const endpoint = 'http://127.0.0.1:4321/api/incidents/' + w.id;
    expect(event.mock.calls).toHaveLength(2);
    for (const [command] of event.mock.calls) {
        request.mockClear();
        await office.event(w.id, command);
        expect(request).toHaveBeenCalledTimes(2);
        expect(request).toHaveBeenNthCalledWith(1, endpoint + '/events', expect.objectContaining({
            method: 'POST', body: JSON.stringify(command), redirect: 'error' }));
        expect(request).toHaveBeenNthCalledWith(2, endpoint, expect.objectContaining({ redirect: 'error' }));
    }
});

test('a mismatched command identity or missing original revision never reaches the Office', async () => {
    const { office, request, item } = fakeOffice();
    const start = startEvent(item, 38);
    await expect(office.event(item.id, { ...start, eventId: start.eventId.replace('start-', 'bind-') })).rejects.toThrow();
    await expect(office.event(item.id, { ...start, expectedRevision: undefined })).rejects.toThrow();
    expect(request).not.toHaveBeenCalled();
});

test.each(['missing', 'duplicate', 'id', 'incident', 'kind', 'revision', 'issue'])('HTTP success cannot replace %s evidence in the event log', async fault => {
    const { incident } = admission();
    const command = startEvent(incident, 38), { eventId, ...body } = command;
    const event: IncidentEvent = { id: eventId, incident: incident.id, kind: body.kind, body: { request: body }, at: 'fixture' };
    if (fault === 'id') event.id = 'another';
    if (fault === 'incident') event.incident = 'another';
    if (fault === 'kind') event.kind = 'fix-bound';
    if (fault === 'revision') body.expectedRevision++;
    if (fault === 'issue') body.issue++;
    const events = fault === 'missing' ? [] : fault === 'duplicate' ? [event, event] : [event];
    const request = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ ok: true }))
        .mockResolvedValueOnce(Response.json({ incident, events }));
    await expect(followOffice('/synthetic', 4318, request, () => null).event(incident.id, command)).rejects.toThrow();
    expect(request).toHaveBeenCalledTimes(2);
});
