import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../support/fake-github';
afterEach(cleanupFakes);
import { decisionMarker, needsDecision, park } from '../../../../server/delivery/parking/park';
import { resumeParked } from '../../../../server/delivery/parking/resume';
import { ProjectProgress } from '../../../../server/delivery/board/project-progress';
import type { StageResult } from '../../../../src/shared';

const blocked = (kind: string): StageResult => ({ outcome: 'blocked', summary: 'Needs a call', blocker: 'Accept the new CMS 13 index identity?', commit: HEAD, evidence: [], findings: [], receipts: [], previewUrl: '', worktree: '', branch: '', prId: 0, qaRunDir: '', paidRuns: 0, resolution: { kind: kind as any, findingIds: [], evidenceIds: ['e'] } });
type Fake = ReturnType<typeof fakeGitHub>;
type Job = ReturnType<Fake['candidate']>;
const reviewStarted = (f: Fake, job: Job) => claimedDelivery(f.store, job, () => new ProjectProgress(f.store, f.execute as any).reviewStarted(job));
const returned = (f: Fake, lane = 'Ready') => resumeParked(f.store, f.delivery.jobs, [{ key: 'GH-5', pickupStatus: lane }] as any, { enabled: true, status: lane }, new Map([[f.store.project.id, f.store]]), new Date());
const reviewMove = (f: Fake, job: Job, park = '', stage = 'review') => f.store.getEffect(`harness:${job.id}:${stage}:${HEAD}:in-review${park ? ':park:' + park : ''}:lane:issue-card`);
/** A review whose own start moved the card to In review, then parked for a decision. */
async function parkedReview(options: Parameters<typeof fakeGitHub>[1] = {}) {
    const f = fakeGitHub(5, options), job = f.candidate({ stage: 'review', status: 'working' });
    f.state.cards[0].status = 'progress';
    await reviewStarted(f, job);
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('human-hold')));
    return { f, job, at: job.parked!.at };
}
test('only a structured human, scope or permission decision parks', () => {
    expect(needsDecision(blocked('human-hold'))).toBe(true);
    expect(needsDecision(blocked('scope'))).toBe(true);
    expect(needsDecision(blocked('provider-wait'))).toBe(true);
    expect(needsDecision(blocked('source-repair'))).toBe(false);
    expect(needsDecision({ ...blocked('human-hold'), outcome: 'passed' })).toBe(false);
});
test('a published PR provider wait watches normally; release and actual human decisions still park', () => {
    const pr = { stage: 'lead-pr', pr: 362 } as const;
    expect(needsDecision(blocked('provider-wait'), pr)).toBe(false);
    expect(needsDecision(blocked('provider-wait'), { stage: 'implement', pr: 0 })).toBe(true);
    for (const kind of ['human-hold', 'scope', 'permission']) expect(needsDecision(blocked(kind), pr)).toBe(true);
    const release = blocked('provider-wait');
    release.resolution!.release = { registry: 'npm', package: 'example', minimum: '2.0.0' };
    expect(needsDecision(release, pr)).toBe(true);
});
test('parking asks once on the issue, moves the card to Block and keeps the job', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' });
    f.state.cards[0].status = 'progress';
    await claimedDelivery(f.store,job,()=>park(f.delivery, job, blocked('human-hold')));
    expect(job).toMatchObject({ status: 'blocked', parked: { stage: 'review', published: true } });
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.comments[0].body).toContain('Accept the new CMS 13 index identity?');
    expect(f.state.cards[0].status).toBe('block');
    expect(f.store.state.outbox).toBeDefined();
});
test('moving the card back to Ready resumes the same job at its stage', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' });
    await claimedDelivery(f.store,job,()=>park(f.delivery, job, blocked('scope')));
    const assigned = [{ key: 'GH-5', pickupStatus: 'Block' }] as any;
    expect(resumeParked(f.store, f.delivery.jobs, assigned, { enabled: true, status: 'Ready' }, new Map([[f.store.project.id, f.store]]), new Date())).toEqual([]);
    assigned[0].pickupStatus = 'Ready';
    expect(resumeParked(f.store, f.delivery.jobs, assigned, { enabled: true, status: 'Ready' }, new Map([[f.store.project.id, f.store]]), new Date())).toEqual(['GH-5']);
    expect(job).toMatchObject({ status: 'queued', stage: 'review', head: HEAD, worktree: job.worktree });
    expect(job.parked).toBeUndefined();
    expect(f.delivery.jobs.filter(j => j.key === 'GH-5')).toHaveLength(1);
});
test('a parked job does not resume while pickup is disabled or before its decision was published', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' });
    await claimedDelivery(f.store,job,()=>park(f.delivery, job, blocked('human-hold')));
    const assigned = [{ key: 'GH-5', pickupStatus: 'Ready' }] as any, stores = new Map([[f.store.project.id, f.store]]);
    expect(resumeParked(f.store, f.delivery.jobs, assigned, { enabled: false, status: 'Ready' }, stores, new Date())).toEqual([]);
    job.parked!.published = false;
    expect(resumeParked(f.store, f.delivery.jobs, assigned, { enabled: true, status: 'Ready' }, stores, new Date())).toEqual([]);
    expect(job.status).toBe('blocked');
});
test('a pause during parking stops the board write after the decision comment', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' });
    f.state.cards[0].status = 'progress';
    const original = f.execute;
    const execute = async (program: string, args: string[], options: any) => { const out = await original(program, args, options); if (args.includes('-f')) f.store.state.paused = true; return out; };
    (f.delivery as any).execute = execute;
    await expect(claimedDelivery(f.store,job,()=>park(f.delivery, job, blocked('human-hold')))).rejects.toThrow('paused');
    expect(f.state.cards[0].status).toBe('progress');
    expect(job.parked?.published).toBe(false);
});
test('a model park keeps its marker lookup: a comment that already carries its marker is used, with no POST, before the card move', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' });
    f.state.cards[0].status = 'progress';
    f.state.comments.push({ id: 900, html_url: `${f.issueUrl}#issuecomment-900`, user: { login: 'JFusco' }, body: `${decisionMarker(job)}: an earlier decision` });
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('human-hold')));
    expect(f.state.calls.filter(call => call.includes('/comments -f'))).toEqual([]);
    expect(f.store.getEffect(`harness:${job.id}:park-comment:0`)).toBeUndefined();
    expect(job).toMatchObject({ status: 'blocked', parked: { published: true } });
    expect(job.parked).not.toHaveProperty('metadata'); expect(job.parked).not.toHaveProperty('instruction');
    expect(f.state.cards[0].status).toBe('block');
});
test('a model park posts its comment first under a marker payload, and a failed comment leaves the card where it was', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' }), order: string[] = [];
    f.state.cards[0].status = 'progress';
    const original = f.execute;
    (f.delivery as any).execute = async (program: string, args: string[], options: any) => {
        if (args.includes('-f')) order.push('comment');
        if (args[1] === 'graphql' && JSON.parse(options.input).query.startsWith('mutation')) order.push('move');
        return original(program, args, options);
    };
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('scope')));
    expect(order).toEqual(['comment', 'move']);
    expect(f.state.comments[0].body).toBe(`Office decision ${job.id}:0: Accept the new CMS 13 index identity?\n\nThe Office paused this ticket at review. Move the card back to Ready to resume from the same stage.`);
    expect(f.store.getEffect(`harness:${job.id}:park-comment:0`)).toMatchObject({ status: 'verified', payload: { marker: `Office decision ${job.id}:0` } });
    // The model park's lane call has no lane operation: its move is a board update, not a lane Effect.
    expect(f.store.getEffect(`harness:${job.id}:park:${job.id}:0:lane:issue-card`)).toBeUndefined();
    expect(job.boardUpdates?.at(-1)).toMatchObject({ item: 'issue-card', option: 'block', status: 'verified', detail: 'Block verified by read-back.' });
    const failed = fakeGitHub(), other = failed.candidate({ stage: 'review', status: 'working' });
    failed.state.cards[0].status = 'progress';
    failed.state.fail = (_program, args) => args.includes('-f') ? 'gh: HTTP 502 posting the comment' : false;
    await expect(claimedDelivery(failed.store, other, () => park(failed.delivery, other, blocked('human-hold')))).rejects.toThrow('502');
    expect(failed.state.cards[0].status).toBe('progress'); expect(other).toMatchObject({ status: 'blocked', parked: { published: false } });
    expect(failed.state.calls.filter(call => call.includes('mutation'))).toEqual([]);
});
test('a model park comment uses the pickup setting changed during the initial comment lookup', async () => {
    for (const [pickup, tail] of [[{ enabled: true, status: 'In progress' }, ' Move the card back to In progress to resume from the same stage.'], [{ enabled: false, status: 'Ready' }, '']] as const) {
        const f = fakeGitHub(), job = f.candidate({ stage: 'review', status: 'working' });
        f.state.cards[0].status = 'progress';
        (f.delivery as any).execute = async (program: string, args: string[], options: any) => {
            const result = await f.execute(program, args, options);
            if (args[1]?.endsWith('/comments?per_page=100') && f.state.comments.length === 0)
                f.store.state.coordination!.pickup = { ...pickup };
            return result;
        };
        await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('scope')));
        expect(f.state.comments[0].body).toBe(`Office decision ${job.id}:0: Accept the new CMS 13 index identity?\n\nThe Office paused this ticket at review.${tail}`);
        expect(job).toMatchObject({ status: 'blocked', parked: { published: true } });
    }
});
test('a review parked for a decision and returned to Ready moves its card to In review once', async () => {
    const { f, job, at } = await parkedReview();
    expect(reviewMove(f, job)?.status).toBe('verified');
    f.state.cards[0].status = 'ready';
    expect(returned(f)).toEqual(['GH-5']);
    const first = reviewMove(f, job), writes = f.state.mutations.length;
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations).toHaveLength(writes + 1);
    expect(reviewMove(f, job, at)?.status).toBe('verified');
    expect(reviewMove(f, job)).toEqual(first);
});
test('a second park at the same head gets its own move', async () => {
    const { f, job, at } = await parkedReview();
    f.state.cards[0].status = 'ready';
    returned(f);
    await reviewStarted(f, job);
    await new Promise(resolve => setTimeout(resolve, 5));
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('human-hold')));
    const second = job.parked!.at;
    expect(second).not.toBe(at);
    f.state.cards[0].status = 'ready';
    expect(returned(f)).toEqual(['GH-5']);
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect([reviewMove(f, job), reviewMove(f, job, at), reviewMove(f, job, second)].map(effect => effect?.status)).toEqual(['verified', 'verified', 'verified']);
});
test('after the resumed move, a card taken out of In review is not moved again', async () => {
    const { f, job } = await parkedReview();
    f.state.cards[0].status = 'ready';
    returned(f);
    await reviewStarted(f, job);
    f.state.cards[0].status = 'progress';
    const writes = f.state.mutations.length;
    await expect(reviewStarted(f, job)).rejects.toThrow('Issue card left In review');
    expect(f.state.mutations).toHaveLength(writes);
    expect(f.state.cards[0].status).toBe('progress');
});
test('a resumed move lost in flight is read back under the same id after a restart', async () => {
    const { f, job, at } = await parkedReview({ onDisk: true });
    f.state.cards[0].status = 'ready';
    returned(f);
    f.store.save();
    const writes = f.state.mutations.length;
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    await expect(reviewStarted(f, job)).rejects.toThrow();
    expect(reviewMove(f, job, at)?.status).toBe('uncertain');
    f.state.loseResponse = () => false;
    const reopened = f.reopen(), again = reopened.delivery.jobs.find(item => item.id === job.id)!;
    await claimedDelivery(reopened.store, again, () => new ProjectProgress(reopened.store, f.execute as any).reviewStarted(again));
    expect(f.state.mutations).toHaveLength(writes + 1);
    expect(reopened.store.getEffect(`harness:${job.id}:review:${HEAD}:in-review:park:${at}:lane:issue-card`)?.status).toBe('verified');
    expect(f.state.cards[0].status).toBe('review');
});
test('an ordinary park at another stage records no review binding', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'implement', status: 'working' });
    f.state.cards[0].status = 'progress';
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('scope')));
    f.state.cards[0].status = 'ready';
    expect(returned(f)).toEqual(['GH-5']);
    expect(job).toMatchObject({ status: 'queued', stage: 'implement' });
    expect(job.technicalReviewResume).toBeUndefined();
});
test('a review park returned to a Backlog pickup lane is moved from Backlog once', async () => {
    const { f, job, at } = await parkedReview();
    f.store.state.coordination!.pickup = { enabled: true, status: 'Backlog' };
    f.state.cards[0].status = 'backlog';
    expect(returned(f, 'Backlog')).toEqual(['GH-5']);
    expect(job.technicalReviewResume).toEqual({ attempt: at, head: HEAD, pickup: 'Backlog', stage: 'review' });
    const writes = f.state.mutations.length;
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations).toHaveLength(writes + 1);
    f.state.cards[0].status = 'backlog';
    await expect(reviewStarted(f, job)).rejects.toThrow('Issue card left In review');
});
/** A pull request review with its pull request and card, started with the issue card in the given lane, then parked for a decision. */
async function parkedPRReview(issueLane: string) {
    const f = fakeGitHub(), job = f.candidate({ stage: 'lead-pr', status: 'working', existingPR: true, pr: 362, prUrl: `https://github.com/${f.store.project.repository}/pull/362` });
    f.state.cards[0].status = issueLane;
    f.state.cards.push({ id: 'pr-card', kind: 'PullRequest', number: 362, status: 'review' });
    f.state.prs.push({ number: 362, html_url: job.prUrl, state: 'open', draft: false, mergeable: true, body: 'Closes #5',
        head: { sha: HEAD, ref: job.branch, repo: { full_name: f.store.project.repository } },
        base: { ref: 'main', sha: BASE, repo: { full_name: f.store.project.repository } }, merged_at: null, updated_at: '2026-11-09T23:00:00Z' });
    await reviewStarted(f, job);
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('human-hold')));
    expect(job).toMatchObject({ status: 'blocked', parked: { stage: 'lead-pr', published: true } });
    return { f, job, at: job.parked!.at };
}
test('a pull request review whose start moved the card resumes from Ready and moves it to In review once', async () => {
    const { f, job, at } = await parkedPRReview('progress');
    expect(reviewMove(f, job, '', 'lead-pr')?.status).toBe('verified');
    f.state.cards[0].status = 'ready';
    expect(returned(f)).toEqual(['GH-5']);
    expect(job.technicalReviewResume).toEqual({ attempt: at, head: HEAD, pickup: 'Ready', stage: 'lead-pr' });
    const writes = f.state.mutations.length;
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations).toHaveLength(writes + 1);
    expect(reviewMove(f, job, at, 'lead-pr')?.status).toBe('verified');
    f.state.cards[0].status = 'progress';
    await expect(reviewStarted(f, job)).rejects.toThrow('Issue card left In review');
});
test('a pull request review that found its card in In review resumes on a second park return at the same head', async () => {
    const { f, job, at } = await parkedPRReview('review');
    expect(reviewMove(f, job, '', 'lead-pr')).toBeUndefined();
    f.state.cards[0].status = 'ready';
    returned(f);
    await reviewStarted(f, job);
    await new Promise(resolve => setTimeout(resolve, 5));
    await claimedDelivery(f.store, job, () => park(f.delivery, job, blocked('human-hold')));
    const second = job.parked!.at;
    f.state.cards[0].status = 'ready';
    expect(returned(f)).toEqual(['GH-5']);
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect([reviewMove(f, job, at, 'lead-pr'), reviewMove(f, job, second, 'lead-pr')].map(effect => effect?.status)).toEqual(['verified', 'verified']);
});
test('a park return answers only a review start at its own stage, and a saved return with no stage answers a candidate review', async () => {
    const { f, job, at } = await parkedReview();
    f.store.state.coordination!.pickup = { enabled: true, status: 'Backlog' };
    f.state.cards[0].status = 'backlog';
    expect(returned(f, 'Backlog')).toEqual(['GH-5']);
    expect(job.technicalReviewResume).toEqual({ attempt: at, head: HEAD, pickup: 'Backlog', stage: 'review' });
    const writes = f.state.mutations.length;
    job.stage = 'lead-pr';
    await expect(reviewStarted(f, job)).rejects.toThrow('deferred');
    expect(f.state.mutations).toHaveLength(writes);
    job.stage = 'review';
    delete job.technicalReviewResume!.stage;
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect(reviewMove(f, job, at)?.status).toBe('verified');
});
test('a pull request review park returned to a Backlog pickup lane is moved from Backlog once', async () => {
    const { f, job } = await parkedPRReview('progress');
    f.store.state.coordination!.pickup = { enabled: true, status: 'Backlog' };
    f.state.cards[0].status = 'backlog';
    expect(returned(f, 'Backlog')).toEqual(['GH-5']);
    const writes = f.state.mutations.length;
    await reviewStarted(f, job);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations).toHaveLength(writes + 1);
});
