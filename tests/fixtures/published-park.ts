import { metadataParkFixture } from './metadata-park';
import { digest } from '../../server/store/readback-evidence';
import { finishMetadataPark } from '../../server/delivery/parking/finish-metadata-park';
import { metadataReturnEffectIds } from '../../server/delivery/parking/metadata-recheck-cards';
import { resumeParked } from '../../server/delivery/parking/resume';
import { requeuePRReview } from '../../server/scheduling/review-transitions';
import { REPOSITORY } from '../unit/delivery/support/fake-github';
import type { Finding, StageResult } from '../../src/shared';

export const earlier = 'c'.repeat(40);
export const baseline = '2026-11-01T00:00:00Z';
export const note: Finding = { id: 'applicability-inference', status: 'open', advisory: true, summary: 'Retained caveat', expected: '', actual: '', attempts: 0 };
export const wholeSecond = (time: string) => new Date(Math.floor(Date.parse(time) / 1000) * 1000).toISOString();

export function publishedParkFixture(updateFindings: Finding[] = [structuredClone(note)]) {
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
