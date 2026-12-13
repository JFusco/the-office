import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { displayBinding, DISPLAY_FILE, DISPLAY_REVERSED } from '../../../server/incidents/display-check';
import { incidentsRoute, type IncidentsRouteContext } from '../../../server/incidents/routes';
import { repairSubject } from '../../../server/incidents/subject-digest';
import { displayProposalPrompt, DISPLAY_TEST } from '../../../server/overlord/display-proposal';
import { check, displayOffice, installation, loaded, merge, source } from './display-fixture';
import { commitCall, compareCall, fakeGitHub, issueCall, REPO } from './github-fake';

// The stored failure remains reproducible here after the live selector has been corrected.
vi.mock('../../../src/health/blocked-summary', () => ({ blockedSummary: () => DISPLAY_REVERSED }));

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

test('the display fix must be the exact on-main merge of the two approved files', async () => {
    const { data } = installation(), { ledger, sync } = displayOffice();
    const [observed] = sync(check()).incidents;
    const endpoint = new URL('http://127.0.0.1/api/incidents/' + observed.id + '/events');
    const current = () => ledger.get(observed.id)!;
    const issue = { [issueCall(7)]: { number: 7, url: 'https://github.com/' + REPO + '/issues/7' } };
    const context: IncidentsRouteContext = { offices: { incidents: ledger, stores: () => new Map() },
        dataRoot: data, loadedRevision: loaded(), release: () => check().release };
    const post = (write: object) => {
        const body = JSON.stringify(write);
        return incidentsRoute(new Request(endpoint, { method: 'POST', body, headers: { 'content-length': String(Buffer.byteLength(body)) } }), endpoint, context);
    };
    context.execute = fakeGitHub(issue).execute;
    expect((await post({ kind: 'repair-started', issue: 7, eventId: 'probe-start', expectedRevision: observed.revision }))?.status).toBe(200);
    const fixing = current(), originalEvents = ledger.events(observed.id);
    const bind = (reference = merge) => post({ kind: 'fix-bound', eventId: 'probe-fix', expectedRevision: fixing.revision,
        reference, bindings: [displayBinding(repairSubject(fixing.subjects[0]))] });

    const checkout = readFileSync(new URL('../../../' + DISPLAY_FILE, import.meta.url), 'utf8');
    const before = checkout.replace(/^(    unclassified: .*\n)(    failed: .*\n)/m, '$2$1');
    const after = before.replace(/^(    failed: .*\n)(    unclassified: .*\n)/m, '$2$1');
    const { regression } = JSON.parse(displayProposalPrompt().trimEnd().split('\n').at(-1)!);
    const selectorBlob = '1'.repeat(40), testBlob = '2'.repeat(40), other = 'c'.repeat(40);
    const contents = (path: string, commit: string) => `api repos/${REPO}/contents/${path}?ref=${commit}`;
    const file = (path: string, sha: string, text: string) =>
        ({ path, sha, type: 'file', encoding: 'base64', content: Buffer.from(text).toString('base64') });
    const parents = [{ sha: source }, { sha: 'e'.repeat(40) }];
    const files = [{ filename: DISPLAY_FILE, status: 'modified', sha: selectorBlob }, { filename: DISPLAY_TEST, status: 'added', sha: testBlob }];
    const evidence = {
        [compareCall(merge)]: { status: 'identical' },
        [commitCall(merge)]: { sha: merge, parents, files },
        [contents(DISPLAY_FILE, source)]: file(DISPLAY_FILE, '3'.repeat(40), before),
        [contents(DISPLAY_FILE, merge)]: file(DISPLAY_FILE, selectorBlob, after),
        [contents(DISPLAY_TEST, merge)]: file(DISPLAY_TEST, testBlob, regression.text),
    };
    for (const [reference, answers] of [
        [other, { [compareCall(other)]: { status: 'ahead' }, [commitCall(other)]: { sha: other, parents, files: [] } }],
        [merge, { ...evidence, [commitCall(merge)]: { sha: merge, parents: [{ sha: other }, parents[1]], files } }],
        [merge, { ...evidence, [commitCall(merge)]: { sha: merge, parents, files: [...files, { filename: 'src/health/extra.ts', status: 'added', sha: '4'.repeat(40) }] } }],
        [merge, { ...evidence, [commitCall(merge)]: { sha: merge, parents } }],
        [merge, { ...evidence, [contents(DISPLAY_TEST, merge)]: file(DISPLAY_TEST, testBlob, 'an unrelated test') }],
    ] as const) {
        context.execute = fakeGitHub(answers).execute;
        await expect(bind(reference)).rejects.toThrow(/display merge/i);
        expect(current()).toEqual(fixing);
        expect(ledger.events(observed.id)).toEqual(originalEvents);
    }
    const github = fakeGitHub(evidence);
    context.execute = github.execute;
    expect((await bind())?.status).toBe(200);
    expect(current().state).toBe('shipped');
    expect(ledger.events(observed.id)).toHaveLength(originalEvents.length + 1);
    const calls = [...github.calls];
    expect(await (await bind())!.json()).toMatchObject({ replayed: true });
    expect(github.calls).toEqual(calls);
});
