import { expect, test } from 'vitest';
import { metadataParkFixture } from '../../../fixtures/metadata-park';
import { assessPRMetadata } from '../../../../server/delivery/publication/metadata-assessment';
import { digest } from '../../../../server/store/readback-evidence';
import { finishMetadataPark } from '../../../../server/delivery/parking/finish-metadata-park';
import { requeuePRReview } from '../../../../server/scheduling/review-transitions';
import { conflictMetadataAdvisories } from '../../../../server/delivery/publication/conflict-metadata-advisories';
import { REPOSITORY } from '../support/fake-github';
import type { Finding, StageResult } from '../../../../src/shared';

const earlier = 'c'.repeat(40);
const baseline = '2026-11-01T00:00:00Z';
const note: Finding = { id: 'applicability-inference', status: 'open', advisory: true, summary: 'Retained caveat', expected: '', actual: '', attempts: 0 };
const wholeSecond = (time: string) => new Date(Math.floor(Date.parse(time) / 1000) * 1000).toISOString();

function setup() {
    const f = metadataParkFixture(), { job, store, result, pr } = f;
    const evidence = { id: 'checks', kind: 'checks' as const, path: '/fixture/checks', summary: 'Current checks', commit: job.head,
        environment: 'Office harness', url: '', observedAt: store.clock.now().toISOString() };
    const passed = { ...result, outcome: 'passed' as const, blocker: '', findings: [], evidence: [] };
    const update = { ...passed, findings: [structuredClone(note)], evidence: [evidence] };
    const publication = (head: string): StageResult => ({ ...passed, commit: head, evidence: [{ ...evidence, commit: head }],
        receipts: [{ id: 'draft-pr', action: 'github-pr-publish', target: job.prUrl, verified: true, uncertain: false,
            detail: `PR #${job.pr} head ${head} read back` }] });
    const updateClaim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'developer', 'update-base')!;
    f.nativeAssessment(update, { claim: updateClaim, role: 'developer', stage: 'github-update-base' });
    const approach = { plan: 'none' as const, review: 'none' as const, validation: 'developer-checks' as const, reason: 'Integrated conflict', checks: ['fixture'] };
    job.decisions = [{ stage: 'update-base', role: 'pm', at: store.clock.now().toISOString(), approach }];
    store.finishClaim(updateClaim.id, 'completed');
    job.skippedStages = { review: 'Conflict integration', validate: 'Developer checks' };
    job.repairReason = 'conflicts';
    result.findings.push(structuredClone(note));
    job.steps = [
        { stage: 'review', result: { ...passed, commit: earlier, findings: [structuredClone(note)] } },
        { stage: 'draft', result: publication(earlier) },
        { stage: 'update-base', result: update },
        { stage: 'draft', result: publication(job.head) },
        { stage: 'prepare-pr', result: passed },
        { stage: 'lead-pr', result },
    ];
    f.decision.others = [note];
    f.decision.step = job.steps.length - 1;
    f.decision.resultSha256 = digest(result);
    Object.assign(f.state.issue, { updated_at: baseline });
    job.reviewContext = { step: f.decision.step, head: job.head, baseSha: pr.base.sha, target: 'main', prUpdatedAt: baseline, issueUpdatedAt: baseline };

    const key = `pr-create:${earlier}`;
    store.putEffect({ id: `harness:${job.id}:${key}`, operation: 'github-pr-create', work: { projectId: store.project.id, kind: 'delivery', id: job.id },
        attemptId: job.id, authorization: 'office-harness', target: `${REPOSITORY}:${job.branch}`, expectedState: { key }, status: 'verified',
        payload: { head: earlier, branch: job.branch }, receipt: { number: job.pr, url: job.prUrl, contentSha256: digest({ title: pr.title, body: pr.body }) },
        createdAt: baseline, dispatchedAt: baseline, verifiedAt: baseline, elapsedMs: 1, error: '' });

    const changed = new Map<string, string>(), later = new Map<string, string>();
    let humanEvent = false, lose = false;
    f.hooks.respond = ({ request }) => {
        if (!request) return;
        const { query, variables: vars } = request;
        const blockEffect = (item: string) => f.effects().find(effect => effect.payload.item === item)!;
        const card = (id: string) => f.state.cards.find(item => item.id === id)!;
        const values = (id: string, at: string) => ({ id, fieldValues: { nodes: [{
            id: `status-${id}`, updatedAt: at, optionId: card(id).status, field: { id: 'status' },
        }], pageInfo: { hasNextPage: false } } });
        if (query.includes('clientMutationId:$mutation')) {
            const at = wholeSecond(store.clock.now().toISOString());
            card(vars.item).status = vars.option;
            changed.set(vars.item, at);
            later.set(vars.item, at);
            if (lose) { lose = false; throw new Error('synthetic lost return response'); }
            return JSON.stringify({ data: { updateProjectV2ItemFieldValue: {
                clientMutationId: vars.mutation, projectV2Item: values(vars.item, at),
            } } });
        }
        if (query.includes('updatedAt optionId') && vars.item)
            return JSON.stringify({ data: { node: values(vars.item, changed.get(vars.item) ?? wholeSecond(blockEffect(vars.item).dispatchedAt)) } });
        if (query.includes('PROJECT_V2_ITEM_STATUS_CHANGED_EVENT')) {
            const id = vars.number === job.pr ? 'pr-card' : 'issue-card', effect = blockEffect(id);
            const event = { __typename: 'ProjectV2ItemStatusChangedEvent', id: `block-${id}`, createdAt: wholeSecond(effect.verifiedAt),
                project: { id: effect.payload.project }, actor: { login: 'JFusco' }, wasAutomated: false, previousStatus: 'In review', status: 'Block' };
            const events = [event];
            if (later.has(id)) events.push({ ...event, id: `return-${id}`, createdAt: later.get(id)!,
                actor: { login: humanEvent ? 'SomeoneElse' : 'JFusco' }, previousStatus: 'Block', status: 'In review' });
            return JSON.stringify({ data: { viewer: { login: 'JFusco' }, repository: { nameWithOwner: REPOSITORY,
                [id === 'issue-card' ? 'issue' : 'pullRequest']: { number: vars.number, timelineItems: { nodes: events, pageInfo: { hasNextPage: false } } } } } });
        }
        if (query.includes('RENAMED_TITLE_EVENT')) {
            const c = f.state.comments.at(-1) as any;
            return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, issue: { number: vars.number,
                updatedAt: c.updated_at, lastEditedAt: null, timelineItems: { pageInfo: { hasNextPage: false }, nodes: [
                    { __typename: 'IssueComment', id: c.node_id, createdAt: c.created_at, updatedAt: c.updated_at },
                ] } } } } });
        }
    };
    const park = async () => {
        await f.parkNow();
        const effect = f.effects().find(item => item.operation === 'github-issue-comment')!;
        const stamp = wholeSecond(effect.dispatchedAt);
        Object.assign(f.state.comments.at(-1)!, { created_at: stamp, updated_at: stamp, node_id: 'office-park-comment' });
        Object.assign(f.state.issue, { updated_at: stamp });
    };
    const recheck = () => {
        requeuePRReview(store, job, job.head);
        return f.run(() => finishMetadataPark(f.delivery, job));
    };
    return { ...f, changed, park, recheck, loseResponse: () => { lose = true; }, humanReturn: () => { humanEvent = true; } };
}

test('a published metadata park requires an exact operator recheck and queues normal preparation after two verified returns', async () => {
    const f = setup();
    await f.park();
    const steps = structuredClone(f.job.steps);
    expect(() => requeuePRReview(f.store, f.job)).toThrow('Parked for a decision');
    expect(() => requeuePRReview(f.store, f.job, earlier)).toThrow('Parked for a decision');
    await expect(f.recheck()).resolves.toBe(true);
    expect(f.job).toMatchObject({ stage: 'prepare-pr', status: 'queued', prMetadataRepair: {
        phase: 'assessment', binding: { findingIds: ['pr-metadata'], staleDescription: { head: earlier } },
    }, releasedParks: [{ published: true }] });
    expect(f.job.parked).toBeUndefined();
    expect(f.job.steps).toEqual(steps);
    expect(f.writes.moves.slice(-2)).toEqual(['issue-card>review', 'pr-card>review']);
    expect(f.writes.posts).toHaveLength(1);
    expect(f.state.mutations.some(attempt => attempt.method === 'PATCH')).toBe(false);
});

test('an unattributable or later card Status change leaves the published decision and its comment in place', async () => {
    const f = setup();
    await f.park();
    f.changed.set('issue-card', '2027-01-01T00:00:00Z');
    await expect(f.recheck()).rejects.toThrow('Status revision');
    expect(f.job.parked?.published).toBe(true);
    expect(f.job.parked?.metadata?.recheck).toBeUndefined();
    expect(f.writes.moves).toHaveLength(2);
    expect(f.writes.posts).toHaveLength(1);
});

test('a human comment after the original review refuses the published park recovery', async () => {
    const f = setup();
    await f.park();
    const original = f.state.comments[0] as any;
    f.state.comments.unshift({ ...original, id: original.id + 1, body: 'Human scope changed' });
    await expect(f.recheck()).rejects.toThrow('issue comment changed');
    expect(f.job.parked?.published).toBe(true);
    expect(f.writes.moves).toHaveLength(2);
});

test('a verified return survives a lost response and is settled under its original Effect without another mutation', async () => {
    const f = setup();
    await f.park();
    f.loseResponse();
    await expect(f.recheck()).rejects.toThrow('synthetic lost return response');
    expect(f.job.parked?.published).toBe(true);
    expect(f.writes.posts).toHaveLength(1);
    await expect(f.recheck()).resolves.toBe(true);
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block', 'issue-card>review', 'pr-card>review']);
});

test('only the original typed, accepted advisory can cross the integrated head', () => {
    const f = setup();
    expect(conflictMetadataAdvisories(f.store, f.job, [note])).toEqual(new Set([note.id]));
    expect(conflictMetadataAdvisories(f.store, f.job, [{ ...note, advisory: false }])).toEqual(new Set());
    const decisions = f.job.decisions!;
    f.job.decisions = [];
    expect(conflictMetadataAdvisories(f.store, f.job, [note])).toEqual(new Set());
    f.job.decisions = decisions;
    f.job.steps[2].result.evidence[0].commit = earlier;
    expect(conflictMetadataAdvisories(f.store, f.job, [note])).toEqual(new Set());
});

test('a human move into the destination cannot reconcile a lost Office return', async () => {
    const f = setup();
    await f.park();
    f.loseResponse();
    await expect(f.recheck()).rejects.toThrow('synthetic lost return response');
    f.humanReturn();
    await expect(f.recheck()).rejects.toThrow('does not corroborate the Office Block and return');
    expect(f.job.parked?.published).toBe(true);
    expect(f.job.prMetadataRepair).toBeUndefined();
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block', 'issue-card>review']);
});

test('an unfinished park only returns its issue card when the PR card never moved and the comment never went out', async () => {
    const f = setup();
    f.hooks.before = call => {
        if (call.request?.query.includes('items(first') && f.effects().some(effect => effect.payload.item === 'issue-card' && effect.status === 'verified'))
            throw new Error('synthetic board inventory read failure');
    };
    await expect(f.parkNow()).rejects.toThrow('synthetic board inventory read failure');
    expect(f.job.parked?.published).toBe(false);
    expect(f.writes.moves).toEqual(['issue-card>block']);
    f.hooks.before = undefined;
    await expect(f.run(() => finishMetadataPark(f.delivery, f.job))).resolves.toBe(true);
    expect(f.job).toMatchObject({ stage: 'prepare-pr', status: 'queued' });
    expect(f.job.parked).toBeUndefined();
    expect(f.writes.moves).toEqual(['issue-card>block', 'issue-card>review']);
    expect(f.writes.posts).toEqual([]);
});

test('a comment arriving after park recovery blocks the assessment before a worker is started', async () => {
    const f = setup();
    await f.park();
    await f.recheck();
    const original = f.state.comments[0] as any;
    f.state.comments.push({ ...original, id: original.id + 1, body: 'New human scope before preparation' });
    const workers = f.store.state.workLog!.length;
    await expect(f.run(() => assessPRMetadata(f.delivery, f.job, f.root))).rejects.toThrow('Current metadata scope');
    expect(f.store.state.workLog).toHaveLength(workers);
    expect(f.job.prMetadataRepair?.assessmentStartedAt).toBeUndefined();
    expect(f.state.mutations.some(attempt => attempt.method === 'PATCH')).toBe(false);
});

test('the delivery pass keeps an ordinary published park without an exact recheck out of readiness review', async () => {
    const f = setup();
    await f.park();
    await f.pass();
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toContain('published park still requires its original decision');
    expect(f.job.parked?.published).toBe(true);
    expect(f.writes.moves).toHaveLength(2);
    expect(f.writes.posts).toHaveLength(1);
});
