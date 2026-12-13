import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { displayBinding, displaySpec, DISPLAY_PROBE, DISPLAY_REVERSED } from '../../../server/incidents/display-check';
import { incidentsRoute, type IncidentsRouteContext } from '../../../server/incidents/routes';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { displayProposalPrompt } from '../../../server/overlord/display-proposal';
import { check, displayOffice, installation, loaded, merge, source } from './display-fixture';
import { displaySources } from './display-sources';
import { commitCall, compareCall, fakeGitHub, issueCall, REPO } from './github-fake';

// The stored failure remains reproducible here after the live selector has been corrected.
vi.mock('../../../src/health/blocked-summary', () => ({ blockedSummary: () => DISPLAY_REVERSED }));
vi.mock('../../../src/health/service-health-view', () => ({ currentServices:
    (report: { services: unknown[] }, _it: unknown, now: number) => now < 86400000 ? report.services : displaySpec('slack-activity-expiry-v2')!.observed }));
vi.mock('../../../src/timing/live-timing', () => ({ liveBuildTiming:
    (_build: unknown, _server: number, delta: number) => displaySpec('build-observation-skew-v1')![delta ? 'observed' : 'expected'] }));

test('listing and first repair start independently reproduce the failure, including after the provider read', async () => {
    const { data, dir } = installation(), { ledger, sync } = displayOffice();
    const [i] = sync(check()).incidents;
    const github = fakeGitHub({ [issueCall(7)]: { number: 7, url: 'https://github.com/' + REPO + '/issues/7' } });
    const context: IncidentsRouteContext = { offices: { incidents: ledger, stores: () => new Map() },
        dataRoot: data, loadedRevision: loaded(), release: () => check().release, execute: github.execute };
    const url = new URL('http://127.0.0.1/api/incidents?open=1');
    const read = async () => (await incidentsRoute(new Request(url), url, context))!.json();
    const basis = (basis: string) => ({ incidents: [{ actionFacts: [{ basis }] }] });
    await expect(read()).resolves.toMatchObject(basis('current'));
    context.offices.fenced = () => true;
    await expect(read()).resolves.toMatchObject(basis('unknown'));
    context.offices.fenced = () => false;
    context.release = () => check(merge).release;
    await expect(read()).resolves.toMatchObject(basis('unknown'));
    const endpoint = new URL('/api/incidents/' + i.id + '/events', url);
    const body = JSON.stringify({ kind: 'repair-started', eventId: 'probe-start', expectedRevision: i.revision, issue: 7 });
    const start = () => incidentsRoute(new Request(endpoint, { method: 'POST', body, headers: { 'content-length': String(body.length) } }), endpoint, context);
    await expect(start()).rejects.toThrow(/no longer confirmed/);
    expect(github.calls).toEqual([]);
    let count = 0;
    context.release = () => ++count === 1 ? check().release : check(merge).release;
    await expect(start()).rejects.toThrow(/no longer confirmed/);
    expect(ledger.get(i.id)?.state).toBe('observed');
    context.release = () => check().release;
    expect((await start())?.status).toBe(200);
    writeFileSync(join(dir, 'PAUSE'), '');
    await expect(read()).resolves.toMatchObject(basis('unknown'));
    expect(await (await start())!.json()).toMatchObject({ replayed: true });
    expect(github.calls).toEqual([issueCall(7), issueCall(7)]);
});

test.each([DISPLAY_PROBE, 'build-observation-skew-v1', 'slack-activity-expiry-v2'])('the %s fix must be the exact on-main merge of the two approved files', async probe => {
    const { data, file: flag } = installation(), { ledger, sync } = displayOffice();
    const spec = displaySpec(probe)!, otherCheck = displaySpec(probe === DISPLAY_PROBE ? 'build-observation-skew-v1' : DISPLAY_PROBE)!;
    const select = (key: string) => writeFileSync(flag, JSON.stringify({ version: 1, probe: key }));
    const [observed] = sync({ ...check(), probe, selector: spec.before }).incidents;
    const loadedRevision = { hash: check().release.hash, manifest: [spec, otherCheck].map(s => ({ path: s.file, hash: s.before })) };
    const endpoint = new URL('http://127.0.0.1/api/incidents/' + observed.id + '/events');
    const current = () => ledger.get(observed.id)!;
    const issue = { [issueCall(7)]: { number: 7, url: 'https://github.com/' + REPO + '/issues/7' } };
    const context: IncidentsRouteContext = { offices: { incidents: ledger, stores: () => new Map() },
        dataRoot: data, loadedRevision, release: () => check().release };
    const post = (write: object) => {
        const body = JSON.stringify(write);
        return incidentsRoute(new Request(endpoint, { method: 'POST', body, headers: { 'content-length': String(Buffer.byteLength(body)) } }), endpoint, context);
    };
    const start = () => post({ kind: 'repair-started', issue: 7, eventId: 'probe-start', expectedRevision: observed.revision });
    const provider = fakeGitHub(issue);
    select(otherCheck.probe);
    context.execute = provider.execute;
    await expect(start()).rejects.toThrow(/no longer confirmed/);
    expect(provider.calls).toEqual([]);
    select(probe);
    context.execute = async (...args) => {
        const response = await provider.execute(...args);
        select(otherCheck.probe);
        return response;
    };
    await expect(start()).rejects.toThrow(/no longer confirmed/);
    expect(current()).toEqual(observed);
    select(probe);
    context.execute = provider.execute;
    expect((await start())?.status).toBe(200);
    const fixing = current(), originalEvents = ledger.events(observed.id);
    const bind = (reference = merge) => post({ kind: 'fix-bound', eventId: 'probe-fix', expectedRevision: fixing.revision,
        reference, bindings: [displayBinding(repairSubject(fixing.subjects[0]))] });

    const { before, after } = displaySources(spec);
    const { regression } = JSON.parse(displayProposalPrompt(probe).trimEnd().split('\n').at(-1)!);
    const selectorBlob = '1'.repeat(40), testBlob = '2'.repeat(40), other = 'c'.repeat(40);
    const contents = (path: string, commit: string) => `api repos/${REPO}/contents/${path}?ref=${commit}`;
    const file = (path: string, sha: string, text: string) =>
        ({ path, sha, type: 'file', encoding: 'base64', content: Buffer.from(text).toString('base64') });
    const parents = [{ sha: source }, { sha: 'e'.repeat(40) }];
    const files = [{ filename: spec.file, status: 'modified', sha: selectorBlob }, { filename: spec.test, status: 'added', sha: testBlob }];
    const evidence = {
        [compareCall(merge)]: { status: 'identical' },
        [commitCall(merge)]: { sha: merge, parents, files },
        [contents(spec.file, source)]: file(spec.file, '3'.repeat(40), before),
        [contents(spec.file, merge)]: file(spec.file, selectorBlob, after),
        [contents(spec.test, merge)]: file(spec.test, testBlob, regression.text),
    };
    for (const [reference, answers] of [
        [other, { [compareCall(other)]: { status: 'ahead' }, [commitCall(other)]: { sha: other, parents, files: [] } }],
        [merge, { ...evidence, [commitCall(merge)]: { sha: merge, parents: [{ sha: other }, parents[1]], files } }],
        [merge, { ...evidence, [commitCall(merge)]: { sha: merge, parents, files: [...files, { filename: 'src/health/extra.ts', status: 'added', sha: '4'.repeat(40) }] } }],
        [merge, { ...evidence, [commitCall(merge)]: { sha: merge, parents } }],
        [merge, { ...evidence, [contents(spec.test, merge)]: file(spec.test, testBlob, 'an unrelated test') }],
    ] as const) {
        context.execute = fakeGitHub(answers).execute;
        await expect(bind(reference)).rejects.toThrow(/display merge/i);
        expect(current()).toEqual(fixing);
        expect(ledger.events(observed.id)).toEqual(originalEvents);
    }
    const github = fakeGitHub(evidence);
    context.execute = async (...args) => {
        const response = await github.execute(...args);
        select(otherCheck.probe);
        return response;
    };
    await expect(bind()).rejects.toThrow(/no longer confirmed/);
    expect(ledger.events(observed.id)).toEqual(originalEvents);
    select(probe);
    context.execute = github.execute;
    expect((await bind())?.status).toBe(200);
    expect(current().state).toBe('shipped');
    expect(ledger.events(observed.id)).toHaveLength(originalEvents.length + 1);
    const calls = [...github.calls];
    expect(await (await bind())!.json()).toMatchObject({ replayed: true });
    expect(github.calls).toEqual(calls);
});

test('switching selection cannot start a second repair, even when the first starts during a provider read', async () => {
    const { data, file } = installation(), { ledger, sync } = displayOffice();
    const build = displaySpec('build-observation-skew-v1')!;
    const [summary] = sync(check()).incidents;
    const [timing] = sync({ ...check(), probe: build.probe, selector: build.before }).incidents;
    const github = fakeGitHub({ [issueCall(7)]: { number: 7, url: 'https://github.com/' + REPO + '/issues/7' } });
    const context: IncidentsRouteContext = { offices: { incidents: ledger, stores: () => new Map() },
        dataRoot: data, release: () => check().release, execute: github.execute,
        loadedRevision: { ...loaded(), manifest: [...loaded().manifest, { path: build.file, hash: build.before }] } };
    const select = (probe: string) => writeFileSync(file, JSON.stringify({ version: 1, probe }));
    const start = (id: string) => {
        const url = new URL('http://127.0.0.1/api/incidents/' + id + '/events');
        const body = JSON.stringify({ kind: 'repair-started', eventId: 'start-' + id, expectedRevision: 1, issue: 7 });
        return incidentsRoute(new Request(url, { method: 'POST', body, headers: { 'content-length': String(body.length) } }), url, context);
    };
    select(build.probe);
    context.execute = async (...args) => {
        context.execute = github.execute;
        select(DISPLAY_PROBE);
        expect((await start(summary.id))?.status).toBe(200);
        select(build.probe);
        return github.execute(...args);
    };
    await expect(start(timing.id)).rejects.toThrow(/already in progress/);
    await expect(start(timing.id)).rejects.toThrow(/already in progress/);
    expect(github.calls).toHaveLength(2);
    expect(ledger.get(summary.id)?.state).toBe('fixing');
    expect(ledger.get(timing.id)).toEqual(timing);
    const url = new URL('http://127.0.0.1/api/incidents?open=1');
    const list = await (await incidentsRoute(new Request(url), url, context))!.json();
    expect(list.incidents).toContainEqual(expect.objectContaining({
        id: timing.id, actionFacts: [expect.objectContaining({ basis: 'unknown' })],
    }));
});
