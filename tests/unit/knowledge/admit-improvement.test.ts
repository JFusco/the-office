import { test, expect } from 'vitest';
import { admitImprovement, improvementEligible } from '../../../server/knowledge/admit-improvement';
import { improvementIntakeGate } from '../../../server/knowledge/improvement-intake-gate';
import { improvementFixture } from './improvement-fixture';
import { GitHubIssuePublisher } from '../../../server/github/issue-publication';
import { JiraIssuePublisher } from '../../../server/jira-azure/issue-publication';
import { improvementManifest } from '../../../server/knowledge/improvement-publication';
import { improvementDigest } from '../../../server/knowledge/propose-improvements';
import { job, maintenanceRun } from './knowledge-fixture';
test('explicit linked repair blocks a differently worded duplicate and late source links recheck the incident threshold', async () => {
    const f = improvementFixture();
    try {
        f.item.incidents = ['maintenance:original', 'maintenance:other']; f.item.digest = improvementDigest(f.item);
        f.store.state.maintenance = { runs: [maintenanceRun({ id: 'original', blockerFollowup: { status: 'completed', issue: 88, detail: 'Existing repair' } })], lastDaily: '', lastWeekly: '', ledger: '' };
        f.provider.openItems = async () => [{ key: 'GH-88', text: 'Different wording', url: 'https://example.com/88' }];
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.status).toBe('needs-input'); expect(f.counts().creates).toBe(0); expect(f.item.detail).toContain('linked repair GH-88');
        f.item.incidents = ['maintenance:original', 'job:repair']; f.item.digest = improvementDigest(f.item);
        f.store.state.coordination!.jobs!.push(job({ id: 'repair', key: 'GH-88' }));
        expect(improvementEligible(f.store, f.item)).toBe(false);
        await admitImprovement(f.store, f.item.id, f.provider); expect(f.counts().creates).toBe(0);
    } finally { f.close(); }
});
test('an incomplete Jira description prevents creating or assigning an improvement', async () => {
    const f = improvementFixture('cec');
    try {
        const description = { type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text' }] }] };
        let reads = 0;
        const jira = new JiraIssuePublisher(f.store, { id: f.item.id, marker: () => 'fixture' }, async () =>
            JSON.stringify({ data: { issues: ++reads === 1 ? [] : [{ key: 'CEC-88', fields: { summary: 'Other work', description, labels: [] } }] } }));
        f.provider.openItems = () => jira.openItems();
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.status).toBe('needs-input');
        expect(reads).toBe(2);
        expect(f.item.detail).toContain('Jira inventory is incomplete');
        expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
    } finally { f.close(); }
});
test('an existing open repair PR prevents an improvement create', async () => {
    const f = improvementFixture();
    try {
        const github = new GitHubIssuePublisher(f.store, { id: f.item.id, marker: () => 'fixture' }, async () => JSON.stringify([[{ number: 88, title: f.item.cause, body: 'Existing repair', html_url: 'https://github.com/example/repo/pull/88', pull_request: {} }]]));
        f.provider.openItems = () => github.openItems();
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.status).toBe('needs-input'); expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
    } finally { f.close(); }
});
for (const project of ['brain', 'cec']) test(`${project}: unknown create stays fenced across retries and is reconciled without a second dispatch`, async () => {
    const f = improvementFixture(project);
    try {
        f.failCreate(); f.found(false);
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.status).toBe('uncertain'); expect(improvementIntakeGate(f.store, 'GH-999').allowed).toBe(false);
        await admitImprovement(f.store, f.item.id, f.provider); expect(f.counts().creates).toBe(1);
        f.found(true); await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.counts()).toEqual({ creates: 1, assignments: 1 }); expect(f.item.status).toBe('open');
        expect(improvementIntakeGate(f.store, f.item.providerId!).allowed).toBe(true);
        expect(f.store.getEffect(`improvement:${f.item.id}:create`)?.authorization).toBe('harper-improvement-queue-v1');
        expect(f.store.state.features).toEqual([]);
    } finally { f.close(); }
});
test('duplicate ambiguity, capacity and revoked grants stop mutation', async () => {
    const f = improvementFixture();
    try {
        f.provider.openItems = async () => [{ key: 'GH-1', text: f.item.cause, url: 'https://example.com/1' }];
        await admitImprovement(f.store, f.item.id, f.provider); expect(f.item.status).toBe('needs-input'); expect(f.counts().creates).toBe(0);
        expect(f.item.detail).toContain('may cover the requested change');
        expect(f.item.detail).toContain('https://example.com/1');
        expect(f.item.detail).not.toContain('Incomplete provider coverage');
        f.item.status = 'proposed'; f.provider.openItems = async () => [];
        f.store.state.knowledge!.improvementGrant!.enabled = false;
        expect(improvementEligible(f.store, f.item)).toBe(false);
        await admitImprovement(f.store, f.item.id, f.provider); expect(f.counts().creates).toBe(0);
    } finally { f.close(); }
});
test('authorization is rechecked after awaited preflight and before dispatch', async () => {
    const f = improvementFixture();
    try {
        f.provider.preflight = async () => { f.store.state.knowledge!.improvementGrant!.enabled = false; };
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.counts().creates).toBe(0); expect(f.item.status).toBe('needs-input');
        expect(f.store.getEffect(`improvement:${f.item.id}:create`)?.status).toBe('rejected');
    } finally { f.close(); }
});
test('revocation permits read-back of the original create but never assignment or another write', async () => {
    const f = improvementFixture();
    try {
        f.failCreate(); f.found(false); await admitImprovement(f.store, f.item.id, f.provider);
        f.store.state.knowledge!.improvementGrant!.enabled = false; f.found(true);
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.counts()).toEqual({ creates: 1, assignments: 0 });
        expect(f.item).toMatchObject({ status: 'uncertain', providerId: 'GH-123' });
    } finally { f.close(); }
});
test('three reserved or open improvements defer a fourth; only positive provider closure frees a slot', async () => {
    const f = improvementFixture();
    try {
        f.store.state.knowledge!.improvements!.push(...[1, 2, 3].map(i => ({ ...structuredClone(f.item), id: `existing-${i}`, change: `Other work ${i}`, status: 'open' as const, providerId: `GH-${i}` })));
        await admitImprovement(f.store, f.item.id, f.provider); expect(f.counts().creates).toBe(0); expect(f.item.status).toBe('proposed');
        f.provider.closed = async () => false; await admitImprovement(f.store, 'existing-1', f.provider);
        expect(f.store.state.knowledge!.improvements![1].status).toBe('open');
        f.provider.closed = async () => true; await admitImprovement(f.store, 'existing-1', f.provider);
        expect(f.store.state.knowledge!.improvements![1].status).toBe('closed');
        await admitImprovement(f.store, f.item.id, f.provider); expect(f.item.status).toBe('open');
    } finally { f.close(); }
});

test('a repair linked during create preflight blocks the reserved improvement', async () => {
    const f = improvementFixture();
    try {
        const original = maintenanceRun({ id: 'original' });
        f.store.state.maintenance = { runs: [original], lastDaily: '', lastWeekly: '', ledger: '' };
        f.item.incidents = ['maintenance:original', 'maintenance:other'];
        f.item.digest = improvementDigest(f.item);
        let reads = 0;
        f.provider.openItems = async () => ++reads === 1 ? [] : [{ key: 'GH-88', text: 'Different wording', url: 'https://example.com/88' }];
        f.provider.preflight = async () => { original.blockerFollowup = { status: 'completed', issue: 88, detail: 'Existing repair' }; };
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(reads).toBe(2);
        expect(f.item).toMatchObject({ status: 'needs-input', detail: expect.stringContaining('linked repair GH-88') });
        expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
    } finally { f.close(); }
});

test('formatted Jira descriptions are searchable before authorizing improvement writes', async () => {
    const f = improvementFixture('cec');
    try {
        const description = { type: 'doc', version: 1, content: [{ type: 'paragraph', content: [
            { type: 'text', text: 'Validate the ' }, { type: 'text', text: 'saved', marks: [{ type: 'strong' }] },
            { type: 'text', text: ' marker' },
        ] }] };
        const jira = new JiraIssuePublisher(f.store, { id: f.item.id, marker: () => 'fixture' }, async () =>
            JSON.stringify({ data: { issues: [{ key: 'CEC-88', fields: { summary: 'Other work', description, labels: [] } }] } }));
        f.provider.openItems = () => jira.openItems();
        const [existing] = await jira.openItems();
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.status).toBe('needs-input');
        expect(f.item.detail).toContain('may cover the requested change');
        expect(f.item.detail).toContain(existing.url);
        expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
    } finally { f.close(); }
});

test.each(['repository', 'provider', 'current'])('historical reservation binds its recorded destination and provider: %s', async mismatch => {
    const f = improvementFixture();
    try {
        delete f.item.repository;
        const digest = f.item.digest = improvementDigest(f.item);
        const manifest = await improvementManifest(f.store, f.item, f.provider);
        if (mismatch === 'repository') manifest.destination = 'example/other';
        if (mismatch === 'provider') manifest.provider = 'azure';
        Object.assign(f.item, { status: 'reserved', manifest, grant: 'harper-improvement-queue-v1' });
        const saved = structuredClone(manifest);
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.manifest).toEqual(saved);
        expect(f.item.digest).toBe(digest);
        if (mismatch === 'current') {
            expect(f.counts()).toEqual({ creates: 1, assignments: 1 });
            expect(f.item.status).toBe('open');
        } else {
            expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
            expect(f.item).toMatchObject({ status: 'needs-input', detail: expect.stringContaining('authorization') });
        }
    } finally { f.close(); }
});

test('a change of destination cannot settle an outstanding create against the new repository', async () => {
    const f = improvementFixture();
    try {
        f.failCreate();
        await admitImprovement(f.store, f.item.id, f.provider);
        const effectId = 'improvement:' + f.item.id + ':create', before = f.store.getEffect(effectId);
        expect(before?.status).toBe('uncertain');
        f.store.project = { ...f.store.project, repository: 'example/other' };
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.item.detail).toContain('saved destination');
        expect(f.store.getEffect(effectId)).toEqual(before);
        expect(f.item.providerId).toBeUndefined();
        expect(f.counts()).toEqual({ creates: 1, assignments: 0 });
    } finally { f.close(); }
});

test('an uncertain Jira create keeps its receipt when positive read-back picks another ticket or URL', async () => {
    const f = improvementFixture('cec');
    try {
        const original = { key: 'CEC-123', url: 'https://example.com/123' };
        f.provider.verify = async () => false;
        await admitImprovement(f.store, f.item.id, f.provider);
        const id = `improvement:${f.item.id}:create`;
        const saved = f.store.getEffect(id);
        expect(saved).toMatchObject({ status: 'uncertain', receipt: original });
        for (const receipt of [{ key: 'CEC-456', url: original.url }, { ...original, url: 'https://example.com/456' }]) {
            f.provider.readBack = async () => ({ verified: true, receipt });
            await admitImprovement(f.store, f.item.id, f.provider);
            expect(f.store.getEffect(id)).toEqual(saved);
            expect(f.item).toMatchObject({ status: 'uncertain', detail: expect.stringContaining('original publication identity') });
            expect(f.counts()).toEqual({ creates: 1, assignments: 0 });
        }
        f.provider.readBack = async () => ({ verified: true, receipt: original });
        f.provider.verify = async () => true;
        await admitImprovement(f.store, f.item.id, f.provider);
        expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: original });
        expect(f.item).toMatchObject({ status: 'open', providerId: original.key, url: original.url });
        expect(f.counts()).toEqual({ creates: 1, assignments: 1 });
    } finally { f.close(); }
});

test.each(['admission', 'preflight', 'unrelated'])('verified completed repair coverage at %s', async when => {
    const f = improvementFixture();
    try {
        const { store, item, provider } = f;
        const original = maintenanceRun({ id: 'original', blockerFollowup: { status: 'completed', issue: 88, detail: 'Linked repair' } });
        store.state.maintenance = { runs: [original], lastDaily: '', lastWeekly: '', ledger: '' };
        item.incidents = ['maintenance:original', 'maintenance:other'];
        item.digest = improvementDigest(item);
        store.state.coordination!.jobs!.push(job({ id: 'repair', key: 'GH-88', status: 'completed',
            detail: when === 'unrelated' ? 'Archive delivery logs' : item.change }));
        const link = {
            id: 'repair-link', original: { projectId: store.project.id, kind: 'maintenance' as const, id: original.id },
            repair: { projectId: store.project.id, kind: 'delivery' as const, id: 'repair' }, repairIssue: 88,
            checkpointId: 'checkpoint', originalIssue: '', nativeRunId: 'native-run', nativeAuthorId: 'native-author',
            nativeSlot: '2026-12-12', runId: 'continuation', status: 'completed' as 'waiting' | 'completed', detail: '', nextCheckAt: '',
        };
        if (when === 'preflight') link.status = 'waiting';
        store.state.coordination!.continuations = [link];
        let reads = 0;
        provider.closed = async key => {
            expect(key).toBe('GH-88');
            if (++reads === 2 && when === 'preflight') link.status = 'completed';
            return true;
        };
        await admitImprovement(store, item.id, provider);
        if (when === 'unrelated') {
            expect(item.status).toBe('open');
            expect(f.counts()).toEqual({ creates: 1, assignments: 1 });
        } else {
            expect(reads).toBe(when === 'admission' ? 1 : 2);
            expect(item).toMatchObject({ status: 'needs-input', detail: expect.stringContaining('verified completed repair GH-88') });
            expect(f.counts()).toEqual({ creates: 0, assignments: 0 });
        }
    } finally { f.close(); }
});

test.each(['repository', 'provider'])('open improvement capacity survives a changed %s', async changed => {
    const f = improvementFixture();
    try {
        const { store, item, provider } = f;
        const manifest = await improvementManifest(store, item, provider);
        const original = store.project, receipt = { providerId: 'GH-42', url: 'https://example.com/42' };
        Object.assign(item, { status: 'open', manifest, ...receipt });
        const capacity = [1, 2].map(i => ({ ...structuredClone(item), id: 'other-' + i }));
        const next = { ...structuredClone(item), id: 'next', status: 'proposed' as const, change: 'Archive daily delivery logs',
            manifest: undefined, providerId: undefined, url: undefined };
        next.digest = improvementDigest(next);
        store.state.knowledge!.improvements!.push(...capacity, next);
        let closureReads = 0;
        provider.closed = async () => { closureReads++; return true; };
        store.project = { ...original, ...(changed === 'repository' ? { repository: 'example/other' } : { provider: 'azure' as const }) };
        await admitImprovement(store, item.id, provider);
        expect(closureReads).toBe(0);
        expect(item).toMatchObject({ status: 'open', detail: expect.stringContaining('saved destination'), manifest, ...receipt });
        store.project = original;
        await admitImprovement(store, next.id, provider);
        expect(next.status).toBe('proposed');
        expect(f.counts().creates).toBe(0);
        store.state.knowledge!.improvementGrant!.enabled = false;
        await admitImprovement(store, item.id, provider);
        expect(closureReads).toBe(1);
        expect(item).toMatchObject({ status: 'closed', manifest, ...receipt });
    } finally { f.close(); }
});
