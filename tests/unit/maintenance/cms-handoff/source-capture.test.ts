import { createHash } from 'node:crypto';
import { chmodSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { verifyCmsCapture } from '../../../../server/maintenance/cms-handoff/capture';
import { cmsCaptureEntry } from '../../../../server/maintenance/cms-handoff/archive';
import { cmsWorkflowPath } from '../../../../server/maintenance/cms-handoff/producer';
import { cmsScannerBlob, verifyCmsReplay } from '../../../../server/maintenance/cms-handoff/replay';
import { projectById } from '../../../../server/office/projects';
import { command } from '../../../../server/workers/process';
import { cmsCaptureFixture } from './source-fixture';

const roots: string[] = [];
afterEach(() => roots.splice(0).forEach(path => rmSync(path, { recursive: true, force: true })));

function setup(reviewedIdentities?: string[]) {
    const dataRoot = mkdtempSync(join(tmpdir(), 'office-cms-proof-'));
    roots.push(dataRoot);
    const project = { ...projectById('cms-field-vocabulary'), repo: dataRoot };
    const now = new Date('2026-12-03T02:00:00.000Z');
    const store = { dataRoot, project, clock: { now: () => now, monotonic: () => 0 } };
    const fixture = cmsCaptureFixture(project, dataRoot, now, undefined, reviewedIdentities);
    return {
        ...fixture, store,
        read: (execute = fixture.execute) => verifyCmsCapture(store, fixture.policy, fixture.selection, execute),
    };
}
type Fixture = ReturnType<typeof setup>;
const changePayload = (f: Fixture, mutate: (payload: Fixture['payload']) => void) => {
    const copy = structuredClone(f.payload);
    mutate(copy);
    f.replaceCapture(copy);
};

test('attests the pinned second attempt, sealed pair and full reviewed lock without a vendor request', async () => {
    const f = setup();
    // Use the real ZIP reader only. All GitHub data and archive downloads remain injected.
    const readOnly: typeof command = (program, args, options) =>
        program === 'unzip' ? command(program, args, options) : f.execute(program, args, options);
    const witness = await f.read(readOnly);

    expect(witness).toEqual({
        run: 81, attempt: 2, artifactId: 444, checkRunId: 602, producerCommit: f.policy.producerCommit,
        archiveSha256: expect.stringMatching(/^[a-f0-9]{64}$/),
        registeredCapturedAt: f.payload.registered.capturedAt, comparisonCapturedAt: f.payload.comparison.capturedAt,
        registeredSha256: f.payload.registered.sha256, comparisonSha256: f.payload.comparison.sha256,
        registryBlob: f.registryBlob.sha, lockBlob: f.lockBlob.sha, expiresAt: f.time(60_000),
    });
    expect(f.calls.every(call => call.program === 'gh' && call.args.slice(0, 5).join(' ') === 'api --hostname github.com --method GET')).toBe(true);
    expect(readdirSync(f.store.dataRoot)).toEqual(['cms-source-evidence.pem']);
});

test('rejects invalid selectors before making a provider call', async () => {
    const f = setup();
    await expect(verifyCmsCapture(f.store, f.policy, {run: 81.5, attempt: 2}, f.execute)).rejects.toMatchObject({reason: 'producer-unverified'});
    expect(f.calls).toEqual([]);
});

test('accepts the bare workflow path', async () => {
    const f = setup();
    Object.assign(f.responses.get(f.attemptPath) as object, { path: cmsWorkflowPath });
    await expect(f.read()).resolves.toMatchObject({ checkRunId: f.origin.checkRunId });
});

test('refuses a ZIP whose digest matches but whose advertised size differs, before extraction', async () => {
    const f = setup();
    const record = f.responses.get(f.recordPath) as {size_in_bytes: number};
    const listing = f.responses.get(f.listPath) as {artifacts: {size_in_bytes: number}[]};
    listing.artifacts[0].size_in_bytes = ++record.size_in_bytes;
    await expect(f.read()).rejects.toMatchObject({reason: 'artifact-unavailable'});
    expect(f.calls.some(call => call.args.some(arg => arg.endsWith('/zip')))).toBe(true);
    expect(f.calls.some(call => call.program === 'unzip')).toBe(false);
});

test.each([
    ['forked head repository', (f: Fixture) => Object.assign(f.responses.get(f.attemptPath) as object, {head_repository: {id: 92, full_name: f.store.project.repository}})],
    ['other workflow ref', (f: Fixture) => Object.assign(f.responses.get(f.attemptPath) as object, {path: '.github/workflows/vendor-doc-freshness.yml@refs/heads/elsewhere'})],
    ['short target ref', (f: Fixture) => Object.assign(f.responses.get(f.attemptPath) as object, {path: cmsWorkflowPath + '@' + f.store.project.target})],
    ['unsuccessful exact attempt', (f: Fixture) => Object.assign(f.responses.get(f.attemptPath) as object, {conclusion: 'failure'})],
    ['truncated jobs', (f: Fixture) => Object.assign(f.responses.get(f.jobsPath) as object, {total_count: 2})],
    ['other check run URL', (f: Fixture) => Object.assign((f.responses.get(f.jobsPath) as {jobs: object[]}).jobs[0],
        {check_run_url: 'https://api.github.com/repos/elsewhere/example/check-runs/602'})],
    ['duplicate capture steps', (f: Fixture) => {
        const job = (f.responses.get(f.jobsPath) as {jobs: {steps: object[]}[]}).jobs[0];
        job.steps.push(job.steps[0]);
    }],
] as const)('refuses an unverified producer with %s', async (_label, mutate) => {
    const f = setup();
    mutate(f);
    await expect(f.read()).rejects.toMatchObject({reason: 'producer-unverified'});
    expect(f.calls.some(call => call.args.some(arg => arg.includes('/artifacts')))).toBe(false);
});

test.each(['step', 'job', 'attempt'] as const)('caps the capture interval at the %s completion bound', async limiting => {
    const f = setup();
    const second = f.time(-31_000).replace('.000Z', 'Z');
    const bound = f.time(-30_800);
    const attempt = f.responses.get(f.attemptPath) as { updated_at: string };
    const job = (f.responses.get(f.jobsPath) as { jobs: { completed_at: string; steps: { completed_at: string }[] }[] }).jobs[0];
    job.steps[0].completed_at = limiting === 'step' ? bound : second;
    if (limiting === 'job') job.completed_at = bound;
    if (limiting === 'attempt') {
        job.completed_at = second;
        attempt.updated_at = bound;
    }
    const setCaptureTime = (capturedAt: string) => {
        changePayload(f, payload => { payload.comparison.capturedAt = capturedAt; });
        (f.responses.get(f.recordPath) as { created_at: string }).created_at = second;
        (f.responses.get(f.listPath) as { artifacts: { created_at: string }[] }).artifacts[0].created_at = second;
    };
    setCaptureTime(bound);
    await expect(f.read()).resolves.toMatchObject({ comparisonCapturedAt: bound });
    setCaptureTime(f.time(-30_200));
    await expect(f.read()).rejects.toMatchObject({ reason: 'capture-invalid' });
});

test('downloads the verified ZIP at the enclosing attempt cutoff and refuses later creation before download', async () => {
    const f = setup();
    const cutoff = f.time(-14_800);
    const attempt = f.responses.get(f.attemptPath) as { updated_at: string };
    const job = (f.responses.get(f.jobsPath) as { jobs: { completed_at: string }[] }).jobs[0];
    attempt.updated_at = cutoff;
    job.completed_at = f.time(-15_000).replace('.000Z', 'Z');

    const record = f.responses.get(f.recordPath) as { created_at: string };
    const list = f.responses.get(f.listPath) as { artifacts: { created_at: string }[] };
    const readOnly: typeof command = (program, args, options) =>
        program === 'unzip' ? command(program, args, options) : f.execute(program, args, options);
    const downloads = () => f.calls.filter(call => call.args.some(arg => arg.endsWith('/zip')));

    record.created_at = cutoff;
    list.artifacts[0].created_at = cutoff;
    await expect(f.read(readOnly)).resolves.toMatchObject({ artifactId: 444 });
    expect(downloads()).toHaveLength(1);

    f.calls.length = 0;
    const later = f.time(-14_200);
    record.created_at = later;
    list.artifacts[0].created_at = later;
    await expect(f.read(readOnly)).rejects.toMatchObject({ reason: 'artifact-unavailable' });
    expect(downloads()).toHaveLength(0);
});

test.each([
    ['duplicate artifact', (f: Fixture) => {
        const list = f.responses.get(f.listPath) as {total_count: number; artifacts: object[]};
        list.total_count = 2;
        list.artifacts.push(list.artifacts[0]);
    }],
    ['expiry', (f: Fixture) => {
        Object.assign(f.responses.get(f.recordPath) as object, {expires_at: f.time(-1)});
        (f.responses.get(f.listPath) as {artifacts: {expires_at: string}[]}).artifacts[0].expires_at = f.time(-1);
    }],
    ['ZIP digest mismatch', (f: Fixture) => {
        const digest = 'sha256:' + '0'.repeat(64);
        Object.assign(f.responses.get(f.recordPath) as object, {digest});
        (f.responses.get(f.listPath) as {artifacts: {digest: string}[]}).artifacts[0].digest = digest;
    }],
    ['duplicate member name', (f: Fixture) => f.setEntries(cmsCaptureEntry + '\n' + cmsCaptureEntry + '\n')],
    ['oversized member listing', (f: Fixture) => f.setEntries('x'.repeat(1_025))],
    ['unexpected member name', (f: Fixture) => f.setEntries('../' + cmsCaptureEntry + '\n')],
] as const)('refuses %s without retaining temporary files', async (_label, mutate) => {
    const f = setup();
    mutate(f);
    await expect(f.read()).rejects.toMatchObject({reason: 'artifact-unavailable'});
    expect(readdirSync(f.store.dataRoot)).toEqual(['cms-source-evidence.pem']);
});

test.each([
    ['prior attempt on the same run and commit', (f: Fixture) => changePayload(f, value => { value.origin.attempt = 1; value.origin.checkRunId = 601; })],
    ['successful redirect', (f: Fixture) => changePayload(f, value => { value.registered.redirects = [value.registered.requestedUrl]; })],
    ['changed URL', (f: Fixture) => changePayload(f, value => { value.comparison.effectiveUrl += '?variant=1'; })],
    ['out-of-step capture', (f: Fixture) => changePayload(f, value => { value.registered.capturedAt = f.time(-50); })],
    ['wrong body digest', (f: Fixture) => changePayload(f, value => { value.comparison.sha256 = '0'.repeat(64); })],
    ['failed source response', (f: Fixture) => changePayload(f, value => { value.comparison.status = 503; })],
    ['insecure recipient permissions', (f: Fixture) => chmodSync(f.recipientPath, 0o644)],
] as const)('refuses a sealed capture with %s', async (_label, mutate) => {
    const f = setup();
    mutate(f);
    await expect(f.read()).rejects.toMatchObject({reason: 'capture-invalid'});
    expect(f.calls.some(call => call.args.some(arg => arg.includes('/git/')))).toBe(false);
});

test.each([
    ['truncated tree', (f: Fixture) => Object.assign(f.responses.get('git/trees/' + f.rootTree) as object, {truncated: true})],
    ['symlinked registry leaf', (f: Fixture) => Object.assign((f.responses.get('git/trees/' + f.sourcesTree) as {tree: object[]}).tree[0], {mode: '120000'})],
    ['submodule instead of scripts tree', (f: Fixture) => {
        const root = f.responses.get('git/trees/' + f.rootTree) as {tree: {path: string}[]};
        Object.assign(root.tree.find(entry => entry.path === 'scripts')!, {mode: '160000', type: 'commit'});
    }],
    ['changed scanner blob', (f: Fixture) => {
        const row = (f.responses.get('git/trees/' + f.scriptsTree) as {tree: {sha: string}[]}).tree[0];
        expect(row.sha).toBe(cmsScannerBlob);
        row.sha = '0'.repeat(40);
    }],
    ['mismatched Git blob bytes', (f: Fixture) => Object.assign(f.responses.get('git/blobs/' + f.registryBlob.sha) as object,
        {content: Buffer.alloc(f.registryBlob.size, 120).toString('base64')})],
    ['arbitrary 200 page', (f: Fixture) => changePayload(f, value => {
        value.registered.html = '<h1>Unavailable</h1>';
        value.registered.sha256 = createHash('sha256').update(value.registered.html).digest('hex');
    })],
    ['escaped heading example without an H1', (f: Fixture) => changePayload(f, value => {
        value.registered.html = '<pre>&lt;h1&gt;CMS version support policy&lt;/h1&gt;</pre>';
        value.registered.sha256 = createHash('sha256').update(value.registered.html).digest('hex');
    })],
    ['multiple real H1 elements', (f: Fixture) => changePayload(f, value => {
        value.registered.html += '<h1>Another document title</h1>';
        value.registered.sha256 = createHash('sha256').update(value.registered.html).digest('hex');
    })],
] as const)('refuses comparison evidence with %s', async (_label, mutate) => {
    const f = setup();
    mutate(f);
    await expect(f.read()).rejects.toMatchObject({reason: 'comparison-unverified'});
});

test('the replay distinguishes ignored markup, an actual registered identity, and case-sensitive complete baseline', () => {
    const policyPage = '<h1>CMS version support policy</h1>';
    const ignored = '<!-- <h3 id="november-fake"> --><script><h2 id="november-demo"></script><style><h3 id="november-style"></style>';
    const heading = '<h1>2026 Optimizely CMS 12 release notes</h1>';
    const current = heading + '<h2 id="November-Known"><H3 ID="november-example"><h2 id="November-Known">';
    expect(() => verifyCmsReplay(policyPage + ignored, current, ['November-Known', 'november-example'])).not.toThrow();
    expect(() => verifyCmsReplay(policyPage + '<h2 id="november-registered">', current, ['November-Known'])).toThrow();
    expect(() => verifyCmsReplay(policyPage, current, ['november-known'])).toThrow();
    expect(() => verifyCmsReplay(policyPage, current, ['November-Known', 'november-missing'])).toThrow();
});

test('replays a 257-character identity from the authenticated reviewed lock', async () => {
    const identity = 'november-' + 'x'.repeat(248);
    const f = setup(['November-Known', identity]);
    await expect(f.read()).rejects.toMatchObject({ reason: 'comparison-unverified' });
    changePayload(f, payload => {
        payload.comparison.html += `<h2 id="${identity}">Release</h2>`;
        payload.comparison.sha256 = createHash('sha256').update(payload.comparison.html).digest('hex');
    });
    await expect(f.read()).resolves.toMatchObject({ lockBlob: f.lockBlob.sha });
});

test('the pinned scanner accepts 1,999 distinct identities and refuses the 2,000th', () => {
    const policy = '<h1>CMS version support policy</h1>';
    const heading = '<h1>2026 Optimizely CMS 12 release notes</h1>';
    const accepted = Array.from({length: 1999}, (_, index) => `<h2 id="november-${index}">Release</h2>`).join('');
    expect(() => verifyCmsReplay(policy, heading + accepted, ['november-1998'])).not.toThrow();
    expect(() => verifyCmsReplay(policy, heading + accepted + '<h2 id="november-1999">Release</h2>', ['november-1998']))
        .toThrow('CMS source has too many identities');
});
