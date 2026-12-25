import { afterEach, expect, test, vi } from 'vitest';
import * as effectLedger from '../../../../../server/delivery/harness/subject-effects';
import { explainRetirement } from '../../../../../server/delivery/recovery/owner-completion/explain-retirement';
import { retirementHold } from '../../../../../server/delivery/recovery/owner-completion/retirement-hold';
import { HOLDS } from '../../../../../server/office/config';
import { markAwaitingRepair } from '../../../incidents/repair/mark-fixture';
import { cleanupFakes } from '../../support/fake-github';
import { closedVerdict } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function setup() {
    const { f, job } = closedVerdict();
    const api = vi.spyOn(f.delivery, 'api');
    const stores = () => new Map([[f.store.project.id, f.store]]);
    const explain = (fenced = false) => explainRetirement(f.delivery, job.key, stores, fenced);
    const hold = () => retirementHold(f.delivery, job, stores);
    return { f, job, api, explain, hold };
}

test('a failed superseded writer and its queued card request remain independently visible', () => {
    const { f, job, api, explain } = setup();
    const coordination = f.store.state.coordination!;
    f.store.state.workLog![0].status = 'failed';
    job.steps[0].stage = 'superseded-stage-result';
    delete job.steps[0].workerId;
    job.stoppedCard = { id: 'card', stop: job.stop!.at, repository: f.store.project.repository, stage: job.stage, reason: 'private', phase: 'pending' };
    (coordination.requests ??= []).push({ id: 'r', action: 'reconcile-stopped-card', key: job.key, head: 'card',
        requestedAt: job.stop!.at, lane: 'delivery', status: 'queued', detail: 'private' });
    const before = structuredClone(coordination);
    const result = explain();
    expect(result.automatic).toEqual(['stopped-card-request', 'stopped-card']);
    expect(result.explicit).toEqual(['incomplete-writer', 'stopped-card-request']);
    expect(JSON.stringify(result)).not.toContain('private');
    expect(explain()).toEqual(result);
    expect(coordination).toEqual(before);
    expect(api).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual([]);
});

test('a competing ticket claim and a queued stopped-card request remain independently visible', () => {
    const { f, job, explain } = setup();
    f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: 'ticket:' + job.key }, 'other', 'implement', 'delivery');
    (f.store.state.coordination!.requests ??= []).push({ id: 'r', action: 'reconcile-stopped-card', key: job.key, head: 'card',
        requestedAt: job.stop!.at, lane: 'delivery', status: 'queued', detail: '' });
    const report = explain();
    expect(report.automatic).toEqual(['competing-owner', 'stopped-card-request']);
    expect(report.explicit).toEqual(['competing-owner', 'stopped-card-request']);
});

test('a published decision, repair, publication and unsettled write do not conceal one another', () => {
    const { job, explain } = setup();
    job.parked = { published: true, at: job.stop!.at, stage: job.stage, reason: 'private' };
    job.repairCycle = { phase: 'verify' } as never;
    job.pr = 8;
    job.boardUpdates = [{ status: 'uncertain' } as never];
    const report = explain(true);
    expect(report.explicit).toEqual(['publication-or-merge', 'deployment-fence', 'repair-cycle', 'write-readback']);
    expect(report.automatic).toEqual(['publication-or-merge', 'published-park', 'write-readback']);
    expect(report.unchecked).toContain('provider-closure');
    expect(report).not.toHaveProperty('confirmation');
});

test.each([
    { name: 'a verified push', push: 'private-push', comment: '', codes: ['published-effect'],
        refusal: 'Office publication or merge must be accounted for: private-push' },
    { name: 'an uncertain comment', push: '', comment: 'private-comment', codes: ['unsettled-effect'],
        refusal: 'Missing settled Effect private-comment (github-issue-comment, uncertain).' },
    { name: 'a push followed by a comment', push: 'a-private-push', comment: 'z-private-comment', codes: ['unsettled-effect', 'published-effect'],
        refusal: 'Office publication or merge must be accounted for: a-private-push' },
    { name: 'a comment followed by a push', push: 'z-private-push', comment: 'a-private-comment', codes: ['unsettled-effect', 'published-effect'],
        refusal: 'Missing settled Effect a-private-comment (github-issue-comment, uncertain).' },
])('reports ledger blockers for $name', ({ push, comment, codes, refusal }) => {
    const { f, job, explain, hold } = setup(), at = job.stop!.at;
    const effects = [
        { id: push, operation: 'git-push', status: 'verified', verifiedAt: at },
        { id: comment, operation: 'github-issue-comment', status: 'uncertain', verifiedAt: '' },
    ] as const;
    for (const effect of effects) {
        if (!effect.id) continue;
        f.store.putEffect({ ...effect, work: { projectId: f.store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id,
            target: f.issueUrl, authorization: 'office-harness', payload: {}, expectedState: {}, createdAt: at, dispatchedAt: at,
            receipt: null, error: '', elapsedMs: null });
    }
    const read = vi.spyOn(effectLedger, 'subjectEffects');
    const report = explain();
    expect(read).toHaveBeenCalledTimes(1);
    read.mockClear();
    expect(report).toMatchObject({ automatic: codes, explicit: codes });
    expect(JSON.stringify(report)).not.toContain('private-');
    expect(hold()).toBe(refusal);
    expect(read).toHaveBeenCalledTimes(1);
});

test('an unreadable ledger retains the original refusal and exposes only a fallback code', () => {
    const { explain, hold } = setup();
    vi.spyOn(effectLedger, 'subjectEffects')
        .mockImplementationOnce(() => { throw new Error('private original refusal'); })
        .mockImplementation(() => { throw new Error('private ledger failure'); });
    expect(hold()).toBe('private original refusal');
    const report = explain();
    expect(report).toMatchObject({ automatic: ['effect-or-publication'], explicit: ['effect-or-publication'] });
    expect(JSON.stringify(report)).not.toContain('private');
});

test('reports a configured hold on both paths', () => {
    const { explain } = setup(), previous = HOLDS['GH-5'];
    HOLDS['GH-5'] = 'Waiting on a decision.';
    try {
        expect(explain()).toMatchObject({ automatic: ['configured-hold'], explicit: ['configured-hold'] });
    } finally {
        if (previous === undefined) delete HOLDS['GH-5'];
        else HOLDS['GH-5'] = previous;
    }
});

test('reports a repair wait on its exact stop on both paths', () => {
    const { f, job, explain } = setup(), at = f.store.clock.now().toISOString();
    markAwaitingRepair(f.store.state, f.store.project.id, { kind: 'delivery', id: job.id }, job.stage, { since: at, progressAt: at });
    expect(explain()).toMatchObject({ automatic: ['repair-wait'], explicit: ['repair-wait'] });
});

test.each([
    { name: 'published metadata', published: true, unconfirmed: undefined, automatic: ['published-park'], explicit: ['metadata-park'] },
    { name: 'metadata with an unconfirmed write', published: false, unconfirmed: [{ write: 'private-write', error: 'private-error' }],
        automatic: [], explicit: ['metadata-park', 'unconfirmed-park-write'] },
])('reports $name', ({ published, unconfirmed, automatic, explicit }) => {
    const { job, explain } = setup();
    job.parked = { published, unconfirmed, at: job.stop!.at, stage: job.stage, reason: 'private-reason', metadata: {
        step: 0, resultSha256: 'result-digest', inputSha256: 'input-digest', boardStart: 0, observed: [],
        pr: { number: 8, url: 'private-pr-url', head: 'head', branch: 'branch', contentSha256: 'content-digest' },
        route: { project: 'board', field: 'status', pickup: { name: 'Ready', option: 'ready' }, block: { id: 'block', name: 'Block' },
            review: { id: 'review', name: 'In review' }, issue: 'issue-card', prs: [], assignee: 'owner' },
    } };
    const report = explain();
    expect(report).toMatchObject({ automatic, explicit });
    expect(JSON.stringify(report)).not.toContain('private-');
});

test.each(['readBackQueued', 'continuationQueued'] as const)('reports queued park work from %s', field => {
    const { job, explain } = setup();
    job.parked = { published: false, at: job.stop!.at, stage: job.stage, reason: '', [field]: 'private-queue' };
    const report = explain();
    expect(report).toMatchObject({ automatic: [], explicit: ['pending-park'] });
    expect(JSON.stringify(report)).not.toContain('private-queue');
});

const featureBinding = { featureId: 'private-feature', itemId: 'private-item', approvalId: 'private-approval', approvalDigest: 'private-digest' };
test.each([
    { name: 'a parent PR dependency', fields: { dependsOnPR: 987654 }, codes: ['pr-dependency'] },
    { name: 'a feature binding', fields: { featureBinding }, codes: ['feature-binding'] },
    { name: 'both dependencies', fields: { dependsOnPR: 987654, featureBinding }, codes: ['pr-dependency', 'feature-binding'] },
])('reports $name on both paths', ({ fields, codes }) => {
    const { job, explain, hold } = setup();
    Object.assign(job, fields);
    const read = vi.spyOn(effectLedger, 'subjectEffects');
    const report = explain();
    expect(read).toHaveBeenCalledTimes(1);
    read.mockClear();
    expect(report).toMatchObject({ automatic: codes, explicit: codes });
    expect(JSON.stringify(report)).not.toContain('987654');
    expect(JSON.stringify(report)).not.toContain('private-');
    expect(hold()).toBe('A park, board move, cleanup or feature still needs settlement.');
});

test('ambiguous and retired subjects do not receive a local clearance', () => {
    const { f, job, explain } = setup();
    f.delivery.jobs.push({ ...job, id: 'duplicate' });
    expect(explain().reason).toBe('ambiguous-stop');
    for (const current of f.delivery.jobs) current.status = 'cancelled';
    expect(explain().reason).toBe('no-visible-stop');
});
