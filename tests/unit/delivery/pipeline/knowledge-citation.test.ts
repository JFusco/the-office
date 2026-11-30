import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { knowledgeActivity } from '../../../../server/knowledge/activity';
import { assignmentKnowledge } from '../../../../server/knowledge/assignment-view';
import { digest } from '../../../../server/knowledge/digest';
import { assignmentLookups } from '../../../../server/knowledge/lookup/assignments';
import { lessonCitation } from '../../../../server/knowledge/outcomes/citation';
import { captureWorkerKnowledge } from '../../../../server/knowledge/outcomes/worker-result';
import { Agents } from '../../../../server/workers/agents';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { learningLesson, result } from '../../knowledge/knowledge-fixture';
import { cleanupFakes, fakeGitHub, HEAD } from '../support/fake-github';

afterEach(cleanupFakes);

function fixture() {
    const f = fakeGitHub(376, { onDisk: true });
    const job = f.candidate({ stage: 'review' });
    const root = f.artifactRoot(job);
    const supplied = learningLesson('harper:schema', { revision: 7, statement: 'Confirm schema', check: 'x'.repeat(1600) });
    const retrieved = learningLesson('harper:release', { revision: 3, statement: 'Inspect the release manifest', stages: ['implement'] });
    f.store.state.knowledge!.lessons.push(supplied, retrieved);
    const context = {
        stores: new Map([[f.store.project.id, f.store]]),
        brain: { snapshot: async () => 'a'.repeat(40), search: async () => [], read: async () => { throw Error('No synthetic notes'); } },
    };
    const path = resolve(root, 'review.txt');
    writeFileSync(path, 'Reviewed the exact candidate head and checked the release manifest.');
    const native = result('review', { commit: HEAD, worktree: job.worktree, branch: job.branch,
        evidence: [{ id: 'review-head', kind: 'review', summary: 'Reviewed the exact changes', path, commit: HEAD, environment: 'synthetic', url: '', observedAt: '' }],
        knowledgeCitations: [
            { reference: lessonCitation(supplied), reason: 'Checked the candidate against the existing schema.' },
            { reference: lessonCitation(retrieved), reason: 'Read the exact release manifest before assessing the change.' },
            { reference: 'lesson:project:never-supplied@1', reason: 'An invented reference.' },
        ] });
    f.engine.agents = new Agents(f.store, async (program, args, opts) => {
        expect(program).toBe('codex');
        expect(opts?.input).toContain('return knowledgeCitations');
        expect(opts?.input).toContain(`Reference: ${lessonCitation(supplied)}`);
        expect(opts?.input).not.toContain(`Reference: ${lessonCitation(retrieved)}`);
        const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'));
        expect(schema.required).toContain('knowledgeCitations');
        const emit = (event: unknown) => opts?.onLine?.(JSON.stringify(event));
        emit({ type: 'thread.started', thread_id: randomUUID() });
        emit({ type: 'turn.started' });
        const input = opts!.input!;
        const endpoint = /GET (http:\/\/127\.0\.0\.1:\d+\/api\/knowledge\/lookup\?assignment=[^&]+)&q=/.exec(input)![1];
        const token = /X-Office-Knowledge: ([\w-]+)/.exec(input)![1];
        const url = new URL(endpoint + '&q=release%20manifest');
        const response = await assignmentLookups.route(new Request(url, { headers: { 'X-Office-Knowledge': token } }), url);
        expect(response.status).toBe(200);
        expect((await response.json()).text).toContain(`[project · ${lessonCitation(retrieved)}]`);
        emit({ type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(native) } });
        return '';
    });
    f.engine.agents.knowledgeContext = context;
    return { ...f, job, native, context };
}

test('an enriched passing GitHub review records the original exact result and survives reopening', async () => {
    const f = fixture();
    await claimedDelivery(f.store, f.job, () => f.delivery.step(f.job));
    expect(f.job).toMatchObject({ stage: 'draft', status: 'queued' });
    const accepted = f.job.steps.at(-1)!.result;
    expect(accepted.approach).toEqual(f.job.approach);
    expect(accepted.evidence.map(row => row.summary)).toContain('Saved independent candidate review');
    const work = f.store.state.workLog!.find(row => row.stage === 'github-review')!;
    const resultPath = resolve(f.store.dataRoot, 'sessions', work.id, 'result.json');
    const raw = readFileSync(resultPath, 'utf8'), saved = JSON.parse(raw).result;
    expect(saved).toEqual(f.native);
    expect(saved).not.toEqual(accepted);
    const subject = { kind: 'job', id: f.job.id } as const;
    expect(captureWorkerKnowledge(f.store, subject, f.job.key, 'review', 'lead', new Set(), saved)?.assignmentId).toBe(work.id);
    expect(captureWorkerKnowledge(f.store, subject, f.job.key, 'review', 'lead', new Set(), accepted)).toBeUndefined();
    expect(captureWorkerKnowledge(f.store, subject, f.job.key, 'implement', 'lead', new Set(), saved)).toBeUndefined();
    expect(captureWorkerKnowledge(f.store, subject, f.job.key, 'review', 'lead', new Set([work.id]), saved)).toBeUndefined();

    const forged = { ...saved, summary: 'Replaced the genuine result.' };
    writeFileSync(resultPath, JSON.stringify({ ...JSON.parse(raw), result: forged }));
    expect(captureWorkerKnowledge(f.store, subject, f.job.key, 'review', 'lead', new Set(), forged)).toBeUndefined();
    writeFileSync(resultPath, raw);

    const { store } = f.reopen(), project = store.project.id;
    const context = { ...f.context, stores: new Map([[project, store]]) };
    const activity = knowledgeActivity(context, project);
    expect(activity).toMatchObject({ supplied: 1, retrieved: 1, verified: 1 });
    const cited = activity.events.find(row => row.kind === 'verified')!;
    expect(cited.assignmentId).toBe(work.id);
    const assignment = assignmentKnowledge(context, project, work.id, 1)!;
    expect(assignment.lookup?.response.assignment).toBe(work.id);
    expect(assignment.outcomes).toEqual([expect.objectContaining({
        id: cited.id, subject, stage: 'review', citations: f.native.knowledgeCitations!.slice(0, 2), resultSha256: digest(JSON.stringify(saved)),
    })]);
});

test('a blocked native review can look up and name the same lesson without counting as cited', async () => {
    const f = fixture();
    f.native.outcome = 'blocked';
    f.native.blocker = 'Independent evidence is missing.';
    await claimedDelivery(f.store, f.job, () => f.delivery.step(f.job));
    expect(f.job.status).toBe('blocked');
    expect(f.store.state.workLog!.find(row => row.stage === 'github-review')?.status).toBe('blocked');
    expect(knowledgeActivity(f.context, f.store.project.id)).toMatchObject({ supplied: 1, retrieved: 1, verified: 0 });
});

test('an executed passing result that fails the current-head gate stays uncited', async () => {
    const f = fixture();
    f.native.commit = 'e'.repeat(40);
    await claimedDelivery(f.store, f.job, () => f.delivery.step(f.job));
    expect(f.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('Candidate changed') });
    expect(f.store.state.workLog!.find(row => row.stage === 'github-review')?.status).toBe('completed');
    expect(knowledgeActivity(f.context, f.store.project.id).verified).toBe(0);
});

test('a passing review with an empty citation list and a lesson token in prose stays uncited', async () => {
    const f = fixture();
    const citedInProse = f.native.knowledgeCitations![0].reference;
    f.native.evidence[0].summary = `Compared results with ${citedInProse}.`;
    f.native.knowledgeCitations = [];
    await claimedDelivery(f.store, f.job, () => f.delivery.step(f.job));
    expect(f.job).toMatchObject({ stage: 'draft', status: 'queued' });
    expect(knowledgeActivity(f.context, f.store.project.id)).toMatchObject({ supplied: 1, retrieved: 1, verified: 0 });
});
