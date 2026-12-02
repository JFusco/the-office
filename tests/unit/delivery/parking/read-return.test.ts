import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { returnCardToPickup } from '../../../../server/delivery/parking/return-to-pickup';
import type { EffectIntent, TicketJob } from '../../../../src/shared';
import { readAttemptedReturn } from '../../../../server/delivery/parking/read-return';
afterEach(cleanupFakes);
test('an attempted park return reads only its saved target and cannot start the next write', async () => {
    const f = fakeGitHub(),
        job = f.candidate({ status: 'blocked', parked: { published: true } as any }),
        key = 'release-comment:' + job.steps.length;
    const marker = 'Office release ' + job.id + ':' + job.steps.length,
        body = marker + ': returned',
        id = 'harness:' + job.id + ':' + key;
    const effect: any = {
        id,
        status: 'uncertain',
        operation: 'github-issue-comment',
        work: { id: job.id, kind: 'delivery', projectId: f.store.project.id },
        attemptId: job.id,
        dispatchedAt: '2026-11-01',
        target: f.issueUrl,
        authorization: 'office-harness',
        expectedState: { key },
        payload: { marker },
        receipt: null
    };
    f.store.putEffect(effect);
    const execute = async (_program: string, args: string[]) => {
        expect(args).toContain('--paginate');
        return JSON.stringify([[{ body, user: { login: 'JFusco' }, id: 7, html_url: f.issueUrl + '#issuecomment-7' }]]);
    };
    await expect(readAttemptedReturn(f.store, execute, job)).rejects.toThrow(/attributable/);
    effect.payload = { marker, body, author: 'JFusco' };
    f.store.putEffect(effect);
    await readAttemptedReturn(f.store, execute, job);
    expect(f.store.getEffect(id)?.status).toBe('verified');
    expect(f.store.getEffect('harness:' + job.id + ':release-lane:' + job.steps.length)).toBeUndefined();
});

const release = { slug: 'release', label: 'Release unpark', body: () => 'The current npm version is newer.' };
const published = { published: true, stage: 'implement', at: '2026-11-01', reason: 'Waiting on npm' };

function savedReturn(f: ReturnType<typeof fakeGitHub>, job: TicketJob, kind: 'lane' | 'comment', target: string, payload: unknown): EffectIntent {
    const key = 'release-' + kind + ':' + job.steps.length;
    return {
        id: 'harness:' + job.id + ':' + key, status: 'uncertain', attemptId: job.id,
        work: { id: job.id, kind: 'delivery', projectId: f.store.project.id },
        authorization: 'office-harness', target, payload, expectedState: { key }, receipt: null,
        operation: kind === 'lane' ? 'github-project-status' : 'github-issue-comment',
        createdAt: published.at, dispatchedAt: published.at, verifiedAt: '', error: '', elapsedMs: null
    };
}

test('both paths read an option-only return against the saved item and unique archived field', async () => {
    const f = fakeGitHub(), job = f.candidate({ status: 'blocked', parked: { ...published } });
    const lane = savedReturn(f, job, 'lane', 'project:original-card', { option: 'ready' });
    const archived = {
        item: 'original-card', field: 'original-field', project: 'project', option: 'block',
        target: 'Block', status: 'verified' as const, stage: job.stage, head: job.head, at: published.at, detail: ''
    };
    job.boardUpdates = [archived, { ...archived, item: 'issue-card', field: 'status' }];
    const marker = 'Office release ' + job.id + ':' + job.steps.length;
    const comment = savedReturn(f, job, 'comment', f.issueUrl, { marker });
    f.store.putEffect({ ...comment, status: 'verified', receipt: { id: 7, url: f.issueUrl + '#issuecomment-7' } });
    f.store.putEffect(lane);
    const reads: string[] = [];
    let status = 'block';
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (args[1] === 'graphql') {
            const { variables, query } = JSON.parse(options?.input ?? '{}');
            if (query.includes('fieldValues')) {
                reads.push(variables.item);
                if (variables.item === archived.item)
                    return JSON.stringify({
                        data: { node: { id: archived.item, fieldValues: { nodes: [
                            { field: { id: 'status' }, optionId: 'ready' },
                            { field: { id: archived.field }, optionId: status }
                        ], pageInfo: { hasNextPage: false } } } }
                    });
            }
        }
        return f.execute(program, args, options);
    };
    await expect(returnCardToPickup(f.store, execute, job, 'Ready', release)).rejects.toThrow(/still unverified/);
    expect(reads).toEqual(['original-card']);
    expect(f.store.getEffect(lane.id)?.status).toBe('uncertain');
    status = 'ready';
    job.boardUpdates.push({ ...archived, field: 'different-field' });
    await expect(readAttemptedReturn(f.store, execute, job)).rejects.toThrow(/Status field evidence/);
    expect(reads).toEqual(['original-card']);
    job.boardUpdates.pop();
    expect(await returnCardToPickup(f.store, execute, job, 'Ready', release)).toBeNull();
    expect(reads).toEqual(['original-card', 'original-card']);
    await readAttemptedReturn(f.store, execute, job);
    expect(f.store.getEffect(lane.id)).toMatchObject({ status: 'verified', receipt: { item: 'original-card', option: 'ready' } });
    expect(f.state.mutations).toEqual([]);
});

test('a verified historical comment alone cannot authorize another lane move', async () => {
    const f = fakeGitHub(), job = f.candidate({ status: 'blocked', parked: { ...published } });
    f.state.cards[0].status = 'block';
    const marker = 'Office release ' + job.id + ':' + job.steps.length;
    const comment = savedReturn(f, job, 'comment', f.issueUrl, { marker });
    f.store.putEffect({ ...comment, status: 'verified', receipt: { id: 7, url: f.issueUrl + '#issuecomment-7' } });
    await expect(returnCardToPickup(f.store, f.execute, job, 'Ready', release)).rejects.toThrow(/attributable/);
    expect(f.state.mutations).toEqual([]);
});

test.each(['exact', 'foreign quotation', 'legacy payload'])('ordinary release reconciles a dispatched %s before moving the card', async (scenario) => {
    const f = fakeGitHub(), job = f.candidate({ status: 'blocked', parked: { ...published } });
    f.state.cards[0].status = 'block';
    const marker = 'Office release ' + job.id + ':' + job.steps.length;
    const body = marker + ': The original npm version was published.';
    const note = savedReturn(f, job, 'comment', f.issueUrl, scenario === 'legacy payload' ? { marker } : { marker, body, author: 'JFusco' });
    f.store.putEffect(note);
    f.state.comments.push({
        id: 7, html_url: f.issueUrl + '#issuecomment-7',
        body: scenario === 'foreign quotation' ? 'Quoted: ' + body : body,
        user: { login: scenario === 'foreign quotation' ? 'foreign' : 'JFusco' }
    });
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (args[1] === 'graphql' && JSON.parse(options?.input ?? '{}').query?.startsWith('mutation'))
            expect(f.store.getEffect(note.id)?.status).toBe('verified');
        return f.execute(program, args, options);
    };
    const run = () => returnCardToPickup(f.store, execute, job, 'Ready', release);
    if (scenario === 'exact') {
        expect(await run()).toBe('Ready');
        expect(f.state.mutations.map(m => m.method)).toEqual(['GRAPHQL']);
        expect(f.state.cards[0].status).toBe('ready');
    } else {
        await expect(run()).rejects.toThrow(/unverified|attributable/);
        expect(f.store.getEffect(note.id)?.status).toBe('uncertain');
        expect(f.state.mutations).toEqual([]);
        expect(f.state.cards[0].status).toBe('block');
    }
});
