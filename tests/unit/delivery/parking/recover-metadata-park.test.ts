import { expect, test } from 'vitest';
import { metadataParkFixture } from '../../../fixtures/metadata-park';
import { assessPRMetadata } from '../../../../server/delivery/publication/metadata-assessment';
import { metadataOwnership } from '../../../../server/delivery/publication/metadata-provider';
import { digest } from '../../../../server/store/readback-evidence';
import { finishMetadataPark } from '../../../../server/delivery/parking/finish-metadata-park';
import { metadataReturnEffectIds } from '../../../../server/delivery/parking/metadata-recheck-cards';
import { resumeParked } from '../../../../server/delivery/parking/resume';
import { requeuePRReview } from '../../../../server/scheduling/review-transitions';
import { conflictMetadataAdvisories } from '../../../../server/delivery/publication/conflict-metadata-advisories';
import { acceptedConflictUpdate } from '../../../../server/delivery/publication/accepted-conflict-update';
import { REPOSITORY } from '../support/fake-github';
import type { Finding, StageResult } from '../../../../src/shared';

const earlier = 'c'.repeat(40);
const baseline = '2026-11-01T00:00:00Z';
const note: Finding = { id: 'applicability-inference', status: 'open', advisory: true, summary: 'Retained caveat', expected: '', actual: '', attempts: 0 };
const wholeSecond = (time: string) => new Date(Math.floor(Date.parse(time) / 1000) * 1000).toISOString();

function setup(updateFindings: Finding[] = [structuredClone(note)]) {
    const f = metadataParkFixture(), { job, store, result, pr } = f;
    const now = store.clock.now().getTime();
    store.clock = { ...store.clock, now: () => new Date(now) };
    const evidence = { id: 'checks', kind: 'checks' as const, path: '/fixture/checks', summary: 'Current checks', commit: job.head,
        environment: 'Office harness', url: '', observedAt: store.clock.now().toISOString() };
    const passed = { ...result, outcome: 'passed' as const, blocker: '', findings: [], evidence: [] };
    const update = { ...passed, findings: updateFindings, evidence: [evidence] };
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

    const changed = new Map<string, string>(), returnEvents = new Map<string, string>(), originalLanes = new Map<string, string>();
    const returnEffects = () => [...metadataReturnEffectIds(store, job, job.parked!)]
        .flatMap(id => store.getEffect<{ item: string }>(id) ?? []);
    let humanEvent = false, lose = false;
    f.hooks.respond = ({ request }) => {
        if (!request) return;
        const { query, variables: vars } = request;
        const blockEffect = (item: string) => f.effects().find(effect => effect.payload.item === item)!;
        const card = (id: string) => f.state.cards.find(item => item.id === id)!;
        const values = (id: string, at: string) => ({ id, fieldValues: { nodes: [{
            id: `status-${id}`, updatedAt: at, optionId: card(id).status, field: { id: 'status' },
        }], pageInfo: { hasNextPage: false } } });
        if (query.startsWith('mutation') && vars.option === 'block')
            originalLanes.set(vars.item, f.state.lanes.find(lane => lane.id === card(vars.item).status)!.name);
        if (query.includes('clientMutationId:$mutation')) {
            const at = wholeSecond(store.clock.now().toISOString());
            card(vars.item).status = vars.option;
            changed.set(vars.item, at);
            returnEvents.set(vars.item, at);
            if (lose) { lose = false; throw new Error('synthetic lost return response'); }
            return JSON.stringify({ data: { updateProjectV2ItemFieldValue: {
                clientMutationId: vars.mutation, projectV2Item: values(vars.item, at),
            } } });
        }
        if (query.includes('updatedAt optionId') && vars.item) {
            const at = changed.get(vars.item) ?? wholeSecond(blockEffect(vars.item)?.dispatchedAt ?? baseline);
            return JSON.stringify({ data: { node: values(vars.item, at) } });
        }
        if (query.includes('PROJECT_V2_ITEM_STATUS_CHANGED_EVENT')) {
            const id = vars.number === job.pr ? 'pr-card' : 'issue-card', effect = blockEffect(id);
            const event = { __typename: 'ProjectV2ItemStatusChangedEvent', id: `block-${id}`, createdAt: wholeSecond(effect.verifiedAt),
                project: { id: effect.payload.project }, actor: { login: 'JFusco' }, wasAutomated: false, previousStatus: originalLanes.get(id), status: 'Block' };
            const events = [event];
            if (returnEvents.has(id)) events.push({ ...event, id: `return-${id}`, createdAt: returnEvents.get(id)!,
                actor: { login: humanEvent ? 'SomeoneElse' : 'JFusco' }, previousStatus: 'Block', status: 'In review' });
            return JSON.stringify({ data: { viewer: { login: 'JFusco' }, repository: { nameWithOwner: REPOSITORY,
                [id === 'issue-card' ? 'issue' : 'pullRequest']: { number: vars.number, timelineItems: { nodes: events, pageInfo: { hasNextPage: false } } } } } });
        }
        if (query.includes('RENAMED_TITLE_EVENT')) {
            const c = f.state.comments.find(comment => comment.node_id === 'office-park-comment');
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
    const resumeFromPickup = () => {
        const pickup = job.parked!.metadata!.route.pickup;
        f.state.cards.find(card => card.id === 'issue-card')!.status = pickup.option;
        return resumeParked(store, [job], [{
            key: job.key, summary: f.state.issue.title, url: f.issueUrl, assignee: 'JFusco', status: 'open',
            statusId: '', updated: f.state.issue.updated_at, type: 'GitHub issue', subtask: false, pickupStatus: pickup.name,
        }], store.state.coordination!.pickup!, new Map([[store.project.id, store]]), store.clock.now());
    };
    const addHumanComment = () => {
        const original = f.state.comments[0];
        const id = original.id + 1;
        const stamp = new Date(Date.parse(original.created_at) + 1000).toISOString();
        f.state.comments.push({ id, body: 'Human scope changed', html_url: `${f.issueUrl}#issuecomment-${id}`,
            user: { login: 'SomeoneElse' }, created_at: stamp, updated_at: stamp, node_id: 'human-comment' });
        f.state.issue.updated_at = stamp;
    };
    return { ...f, changed, originalLanes, returnEffects, returnEvents, park, recheck, resumeFromPickup, addHumanComment,
        loseResponse: () => { lose = true; }, humanReturn: () => { humanEvent = true; } };
}

async function parkWithoutComment(f: ReturnType<typeof setup>) {
    f.hooks.before = call => {
        if (call.request?.query.includes('items(first') && f.effects().some(effect => effect.payload.item === 'issue-card' && effect.status === 'verified'))
            throw new Error('synthetic board inventory read failure');
    };
    await expect(f.parkNow()).rejects.toThrow('synthetic board inventory read failure');
    expect(f.job.parked?.published).toBe(false);
    expect(f.writes.moves).toEqual(['issue-card>block']);
    f.hooks.before = undefined;
}

async function supervised() {
    const { leads } = await import('../../../../server/overlord/investigation/sources');
    const { projectInbox } = await import('../../../../server/overlord/supervision/inbox');
    const { intervene } = await import('../../../../server/overlord/supervision/decision');
    const f = setup(), { store, job } = f;
    await f.park();
    const read = (owner = 'clear') => {
        const choices: Parameters<typeof intervene>[0] = [];
        const work = { projectId: store.project.id, kind: 'delivery', id: job.id };
        const current = leads(store, [{ work, stage: job.stage, eligibility: { state: 'blocked' } } as never], [], () => owner);
        const packet = projectInbox(store, current, choices);
        return { choices, packet };
    };
    const { choices, packet } = read();
    const selected = { action: 'reassess' as const, revision: choices[0]?.revision, finding: 'The review confirms a discrepancy.', next: 'Check the publication.' };
    return { ...f, read, packet, select: () => intervene(choices, selected, 'e'.repeat(40)) };
}

test('the outside model requests one published reassessment and the Office verifies both card returns', async () => {
    const f = await supervised();
    expect(f.packet.blocked[0].option?.action).toBe('reassess');
    const steps = f.packet.blocked[0].evidence?.steps;
    expect(steps?.at(-1)?.open).toHaveLength(2);
    const advisory = { advisory: true, summary: 'Retained caveat', observed: '', expected: '' };
    expect(steps?.find(step => step.stage === 'update-base')?.open).toContainEqual(advisory);
    expect(steps?.find(step => step.stage === 'lead-pr')?.open).toContainEqual(advisory);
    expect(f.read('uncertain').choices).toHaveLength(0);
    const result = f.select();
    expect(f.job.parked?.metadata?.recheck).toMatchObject({ actor: 'overlord', receipt: result.receipt });
    expect(f.job.status).toBe('queued');
    expect(() => f.select()).toThrow();
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
    await f.run(() => finishMetadataPark(f.delivery, f.job));
    expect(f.job.prMetadataRepair?.phase).toBe('assessment');
    expect(f.job.stage).toBe('prepare-pr');
    expect(f.writes.moves.slice(-2)).toEqual(['issue-card>review', 'pr-card>review']);
    expect(f.state.mutations.some(attempt => attempt.method === 'PATCH')).toBe(false);
});

test('a changed review invalidates an offer and a failed check cannot cycle the same decision', async () => {
    const f = await supervised();
    const review = f.job.reviewContext!;
    review.issueUpdatedAt = '2026-11-04T00:00:00Z';
    expect(() => f.select()).toThrow();
    review.issueUpdatedAt = baseline;
    f.select();
    f.addHumanComment();
    await expect(f.run(() => finishMetadataPark(f.delivery, f.job))).rejects.toThrow();
    expect(f.job.status).toBe('blocked');
    expect(f.job.parked?.metadata?.recheck).toBeUndefined();
    expect(f.read().choices.filter(c => c.action === 'reassess')).toHaveLength(0);
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
});

test('an interrupted supervised reassessment preserves the published park and uncertain return without another offer', async () => {
    const f = await supervised();
    f.select();
    f.loseResponse();
    await expect(f.run(() => finishMetadataPark(f.delivery, f.job))).rejects.toThrow('synthetic lost return response');
    expect(f.job.parked?.metadata?.recheck).toBeUndefined();
    expect(f.job.parked?.published).toBe(true);
    expect(f.returnEffects().map(effect => effect.status)).toEqual(['uncertain']);
    expect(f.read().choices.filter(c => c.action === 'reassess')).toHaveLength(0);
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block', 'issue-card>review']);
});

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
    f.addHumanComment();
    await expect(f.recheck()).rejects.toThrow('issue comment changed');
    expect(f.job.parked?.published).toBe(true);
    expect(f.writes.moves).toHaveLength(2);
});

test('the recorded pickup lane resumes fresh review after both returns verify and the final recheck refuses', async () => {
    const f = setup();
    await f.park();
    const { head } = f.job;
    const { pickup, review } = f.job.parked!.metadata!.route;
    expect(pickup.option).not.toBe(review.id);
    f.hooks.before = call => {
        if (call.args[1]?.includes('/issues/5/comments?') && f.returnEffects().filter(effect => effect.status === 'verified').length === 2) {
            f.hooks.before = undefined;
            f.addHumanComment();
        }
    };
    await expect(f.recheck()).rejects.toThrow('An issue comment changed after the original metadata review');
    expect(f.job.parked?.published).toBe(true);
    expect(f.returnEffects().map(effect => effect.status)).toEqual(['verified', 'verified']);
    expect(f.resumeFromPickup()).toEqual([f.job.key]);
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'queued', head });
    expect(f.job.parked).toBeUndefined();
    expect(f.job.prMetadataRepair).toBeUndefined();
    expect(f.writes.posts).toHaveLength(1);
});

test('an attempted return from a park that started in In progress settles under its original Effect after a lost response', async () => {
    const f = setup();
    for (const card of f.state.cards) card.status = 'progress';
    await f.park();
    f.loseResponse();
    await expect(f.recheck()).rejects.toThrow('synthetic lost return response');
    expect(f.job.parked?.published).toBe(true);
    expect(f.writes.posts).toHaveLength(1);
    const [attempt] = f.returnEffects();
    expect(attempt.status).toBe('uncertain');
    await expect(f.recheck()).resolves.toBe(true);
    expect(f.store.getEffect(attempt.id)).toMatchObject({ status: 'verified', receipt: { event: 'return-issue-card' } });
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block', 'issue-card>review', 'pr-card>review']);
});

test('an original Block transition reported from a human lane refuses the first return', async () => {
    const f = setup();
    await f.park();
    f.originalLanes.set('issue-card', 'Done');
    await expect(f.recheck()).rejects.toThrow('Original board Status history does not corroborate');
    expect(f.job.parked?.published).toBe(true);
    expect(f.job.prMetadataRepair).toBeUndefined();
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
});

test.each(['later Status revision and event', 'later event alone', 'missing attempt duration'])(
    'a lost response remains uncertain with %s even when the return actor matches', async evidence => {
        const f = setup();
        await f.park();
        f.loseResponse();
        await expect(f.recheck()).rejects.toThrow('synthetic lost return response');
        const [attempt] = f.returnEffects();
        expect(attempt).toMatchObject({ status: 'uncertain', writer: { login: 'JFusco' } });
        const later = Date.parse(attempt.dispatchedAt) + 2 * 60 * 60 * 1000;
        f.store.clock = { ...f.store.clock, now: () => new Date(later + 1000) };
        if (evidence === 'missing attempt duration') {
            f.store.putEffect({ ...attempt, elapsedMs: null });
        } else {
            const stamp = wholeSecond(new Date(later).toISOString());
            f.returnEvents.set('issue-card', stamp);
            if (evidence === 'later Status revision and event') f.changed.set('issue-card', stamp);
        }
        await expect(f.recheck()).rejects.toThrow(evidence === 'missing attempt duration' ? 'unverified after read-back' : 'does not corroborate the Office Block and return');
        expect(f.store.getEffect(attempt.id)?.status).toBe('uncertain');
        expect(f.job.parked?.published).toBe(true);
        expect(f.job.prMetadataRepair).toBeUndefined();
        expect(f.lane('pr-card')).toBe('block');
        expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block', 'issue-card>review']);
    }
);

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
    expect(f.returnEffects().map(effect => effect.status)).toEqual(['uncertain']);
    expect(f.resumeFromPickup()).toEqual([]);
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked', parked: { published: true } });
});

test('an unfinished park only returns its issue card when the PR card never moved and the comment never went out', async () => {
    const f = setup();
    await parkWithoutComment(f);
    await expect(f.run(() => finishMetadataPark(f.delivery, f.job))).resolves.toBe(true);
    expect(f.job).toMatchObject({ stage: 'prepare-pr', status: 'queued' });
    expect(f.job.parked).toBeUndefined();
    expect(f.writes.moves).toEqual(['issue-card>block', 'issue-card>review']);
    expect(f.writes.posts).toEqual([]);
});

test('a body edit before any return releases the unfinished park through the ordinary delivery pass', async () => {
    const f = setup();
    await parkWithoutComment(f);
    const edited = 'Closes #5\nHuman metadata edit';
    f.pr.body = edited;
    await f.pass();
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked', releasedParks: [{
        published: false, releaseReason: expect.stringContaining('PR #200 was edited after the review'),
    }] });
    expect(f.job.parked).toBeUndefined();
    expect(f.job.prMetadataRepair).toBeUndefined();
    expect(f.pr.body).toBe(edited);
    expect(f.writes.moves).toEqual(['issue-card>block']);
    expect(f.writes.posts).toEqual([]);
    expect(f.state.mutations.some(attempt => attempt.method === 'PATCH')).toBe(false);
});

test('a body edit after a return was attempted keeps the unfinished park and original Effect', async () => {
    const f = setup();
    await parkWithoutComment(f);
    f.loseResponse();
    await expect(f.recheck()).rejects.toThrow('synthetic lost return response');
    const [attempt] = f.returnEffects();
    f.pr.body = 'Closes #5\nHuman metadata edit after return';
    await f.pass();
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked', parked: { published: false },
        detail: expect.stringContaining('PR #200 was edited after the review') });
    expect(f.job.releasedParks).toBeUndefined();
    expect(f.job.prMetadataRepair).toBeUndefined();
    expect(f.store.getEffect(attempt.id)?.status).toBe('uncertain');
    expect(f.writes.moves).toEqual(['issue-card>block', 'issue-card>review']);
    expect(f.writes.posts).toEqual([]);
});

test('a later Status revision in the same review lane prevents the assessment handoff', async () => {
    const f = setup();
    await f.park();
    f.hooks.after = call => {
        if (!call.request?.query.includes('RENAMED_TITLE_EVENT')) return;
        const returns = f.returnEffects().filter(effect => effect.status === 'verified');
        if (returns.length !== 2) return;
        const issueReturn = returns.find(effect => effect.payload.item === 'issue-card')!;
        f.changed.set('issue-card', wholeSecond(new Date(Date.parse(issueReturn.verifiedAt) + 1000).toISOString()));
    };
    await expect(f.recheck()).rejects.toThrow('changed from its verified review Status revision');
    expect(f.lane('issue-card')).toBe('review');
    expect(f.returnEffects().map(effect => effect.status)).toEqual(['verified', 'verified']);
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked', parked: { published: true } });
    expect(f.job.releasedParks).toBeUndefined();
    expect(f.job.prMetadataRepair).toBeUndefined();
});

test('an untouched companion card that leaves reviewable lanes prevents the assessment handoff', async () => {
    const f = setup();
    await parkWithoutComment(f);
    f.hooks.after = call => {
        if (call.request?.query.includes('clientMutationId:$mutation'))
            f.state.cards.find(card => card.id === 'pr-card')!.status = 'block';
    };
    await expect(f.recheck()).rejects.toThrow('An untouched metadata card left a reviewable lane');
    expect(f.lane('pr-card')).toBe('block');
    expect(f.writes.moves).toEqual(['issue-card>block', 'issue-card>review']);
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked', parked: { published: false } });
    expect(f.job.releasedParks).toBeUndefined();
    expect(f.job.prMetadataRepair).toBeUndefined();
});

test('the published park refuses returns when a later card in its verified Block coverage disappears', async () => {
    const f = setup();
    f.hooks.after = call => {
        if (call.request?.query.startsWith('mutation') && call.request.variables.item === 'issue-card')
            f.state.cards.push({ id: 'later-pr-card', kind: 'PullRequest', number: f.job.pr, status: 'block' });
    };
    await f.park();
    f.hooks.after = undefined;
    expect(f.job.parked?.metadata).toMatchObject({
        route: { prs: ['pr-card'] }, verified: { items: ['issue-card', 'pr-card', 'later-pr-card'] },
    });
    const [comment] = structuredClone(f.state.comments);
    f.state.cards = f.state.cards.filter(card => card.id !== 'later-pr-card');
    await expect(f.recheck()).rejects.toThrow('complete Block coverage');
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked', parked: { published: true } });
    expect(f.job.prMetadataRepair).toBeUndefined();
    expect(f.returnEffects()).toEqual([]);
    expect(f.writes.moves).toEqual(['issue-card>block', 'pr-card>block']);
    expect(f.writes.posts).toHaveLength(1);
    expect(f.state.comments).toEqual([comment]);
});

test('metadata publication preflight revalidates the archived decision result and original issue comment', async () => {
    const f = setup();
    await f.park();
    await f.recheck();
    const check = () => f.run(() => metadataOwnership(f.delivery, f.job));
    await expect(check()).resolves.toBeUndefined();

    const metadata = f.job.releasedParks![0].metadata!;
    const original = metadata.resultSha256;
    metadata.resultSha256 = digest('Different archived result');
    await expect(check()).rejects.toThrow('Original published metadata park and review are unavailable');
    metadata.resultSha256 = original;

    f.hooks.after = call => {
        if (call.args[1]?.includes(`/issues/${f.job.pr}/comments?`)) {
            f.hooks.after = undefined;
            f.addHumanComment();
        }
    };
    await expect(check()).rejects.toThrow('An issue comment changed after the original metadata review');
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

test('a new advisory from the accepted conflict update reaches body-only assessment', async () => {
    const f = setup();
    f.job.steps[0].result.findings = [];
    await f.park();
    await f.recheck();
    expect(f.job.parked).toBeUndefined();
    expect(f.job.prMetadataRepair?.binding.staleDescription?.head).toBe(earlier);
    expect(f.job.prMetadataRepair?.binding.findingIds).toEqual(['pr-metadata']);
    expect(f.job.stage).toBe('prepare-pr');
});

test('a conflict update cannot relabel an older finding or admit a duplicate Lead note', () => {
    const f = setup(), steps = f.job.steps;
    const eligible = () => conflictMetadataAdvisories(f.store, f.job, [note]).has(note.id);
    steps[0].result.findings = [];
    expect(eligible()).toBe(true);
    steps[1].result.findings = [structuredClone(note)];
    expect(eligible()).toBe(false);
    steps[1].result.findings = [];
    steps[0].result.findings = [{ ...note, advisory: false }];
    expect(eligible()).toBe(false);
    steps[0].result.findings = [];
    steps.at(-1)!.result.findings.push(structuredClone(note));
    expect(eligible()).toBe(false);
});

test('an accepted conflict update cannot admit a Lead-only note', () => {
    const f = setup([]);
    f.job.steps[0].result.findings = [];
    expect(acceptedConflictUpdate(f.store, f.job, 2, f.job.decisions![0].at)).toBe(true);
    expect(conflictMetadataAdvisories(f.store, f.job, [note])).toEqual(new Set());
});
