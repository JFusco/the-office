import { executeRequest } from '../../../../../server/scheduling/requests';
import { artifact, digest, sha } from '../../../../../server/store/readback-evidence';
import { assertRecoveredImplementationApproach } from '../../../../../server/delivery/pipeline/approach';
import { indeterminate, releaseMarkerStop } from '../../../../../server/delivery/publication/release-marker-stop';
import { markerReceipt } from '../../../../../server/delivery/recovery/marker/receipt';
import * as handoff from '../../../../../server/delivery/pipeline/technical-review/writer-handoff';
import { prContent } from '../../../../../server/delivery/publication/pr-body';
import * as stop from '../../../../../server/delivery/recovery/technical-review/stopped-card';
import { afterEach, expect, it, vi } from 'vitest';
import { mkdirSync, realpathSync, renameSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupFixtures, fixture, head, oldHead } from '../implementation/saved-prerequisite-fixture';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import * as receipt from '../../../../../server/delivery/stopped-card/lane-receipt';
import * as owner from '../../../../../server/delivery/intake/open-job-owner';
import * as marker from '../../../../../server/delivery/publication/release-marker-check';
import { enqueueMarkerReview, recheckMarker } from '../../../../../server/delivery/recovery/marker/recheck';

afterEach(cleanupFixtures);

const claimedAt = '2026-10-31T00:58:00.500Z';
const issueInputSince = '2026-10-31T00:58:00.000Z';
const stopCommentAt = '2026-10-31T01:03:00Z';
const comparisonBytes = 'Synthetic original comparison';
const proposal = JSON.stringify({ title: 'Test', body: 'Closes the issue' });

function stopped({ legacy = false, citeProposal = true, comparison }: {
    legacy?: boolean; citeProposal?: boolean; comparison?: 'complete' | 'missing' | 'different';
} = {}) {
    const f = fixture('implement', 'cms-field-vocabulary', { harnessWorktree: true });
    const { job, store, original, result, delivery, execute } = f;
    const route = { project: 'project', field: 'status', item: 'card', source: 'working', block: 'block' };
    Object.assign(result, { prerequisites: null, approach: job.approach, expectedReviewInputs: [], knowledgeCitations: [] });
    result.findings[0].advisory = true;
    Object.assign(job, { candidateBase: oldHead, status: 'blocked', approach: undefined,
        stop: { at: '2026-10-31T01:02:00Z', kind: 'release-marker', releaseMarker: { reason: 'indeterminate', disposition: 'refusal' } } });
    Object.assign(job, { stoppedCard: { id: 'episode', stop: stoppedAt(job), stage: job.stage, route, phase: 'commented', repository: store.project.repository } });
    const folder = resolve(store.dataRoot, 'ticket-work', job.id, 'review-writer-' + original.id);
    mkdirSync(folder);
    mkdirSync(resolve(store.project.repo, '.git/worktrees/candidate'), { recursive: true });
    writeFileSync(resolve(job.worktree, '.git'), 'gitdir: ' + realpathSync(resolve(store.project.repo, '.git/worktrees/candidate')) + '\n');
    renameSync(result.evidence[0].path, resolve(folder, 'checks.log'));
    result.evidence[0].path = resolve(folder, 'checks.log');
    const metadata = resolve(folder, '..', 'pr.json');
    if (citeProposal) {
        writeFileSync(metadata, proposal);
        result.evidence.push({ ...result.evidence[0], id: 'metadata', path: metadata, kind: 'pr' });
    }
    const comparisonPath = resolve(folder, 'comparison.txt');
    if (comparison) {
        result.expectedReviewInputs = [{ id: 'baseline', locator: 'synthetic://baseline', producer: 'fixture',
            path: comparisonPath, coverage: 'complete', expectedSha256: sha(comparisonBytes) }];
        if (comparison !== 'missing') writeFileSync(comparisonPath, comparison === 'different' ? 'Different bytes' : comparisonBytes);
    }
    f.saveWriter();
    const completedReceipt = legacy ? undefined : markerReceipt(store, job.id, original.id, result);
    if (completedReceipt) {
        const value = { provider: original.provider, session: original.id, result, markerEvidence: completedReceipt };
        f.put('result.json', value);
        f.put('execution-completion.json', { workerId: original.id, session: original.id, provider: original.provider, resultSha256: digest(value) });
    }
    const comment = vi.spyOn(stop, 'readReviewStopComment').mockResolvedValue(1);
    const assignment = JSON.parse(readFileSync(resolve(store.dataRoot, 'sessions', original.id, 'assignment.json'), 'utf8'));
    f.put('assignment.json', { ...assignment, attempt: 0, candidate: { branch: job.branch, worktree: job.worktree, head: oldHead } });
    store.finishClaim(f.claim.id, 'completed');
    store.db.prepare("UPDATE work_claims SET body=json_set(body, '$.claimedAt', ?, '$.endedAt', ?) WHERE id=?")
        .run(claimedAt, '2026-10-31T01:02:01Z', f.claim.id);
    vi.spyOn(receipt, 'draftLaneReceipt').mockReturnValue({ route, option: route.block, revision: 'rev' });
    const verify = vi.spyOn(owner, 'verifyOwnedIssueStatus').mockResolvedValue(true);
    const check = vi.spyOn(marker, 'checkReleaseMarkers').mockResolvedValue({ kind: 'allowed', live: { target: oldHead, published: '' }, marked: [head] });
    Object.assign(delivery, { sessionBridge: { refresh: async () => {}, forProject: () => ({
        fresh: true, complete: true, project: store.project.id, key: job.key, ownership: { status: 'clear' } }) } });
    const git = execute.getMockImplementation()!;
    const refs = { published: '', target: oldHead, unavailable: false };
    const history = { lastEditedAt: null as string | null, events: [] as { at: string; __typename: string }[] };
    const readHistory = vi.fn((since: string) => JSON.stringify({ data: { repository: { issue: {
        lastEditedAt: history.lastEditedAt,
        timelineItems: { nodes: history.events.filter(event => Date.parse(event.at) >= Date.parse(since)) },
    } } } }));
    const issueComment = (id: number, at: string) => ({ id, created_at: at, updated_at: at,
        issue_url: 'https://api.github.com/repos/' + store.project.repository + '/issues/' + f.issue.number,
        html_url: f.issue.html_url + '#issuecomment-' + id, user: { login: 'JFusco' }, author_association: 'OWNER', body: 'Synthetic comment' });
    const comments = [issueComment(1, stopCommentAt)];
    f.issue.updated_at = stopCommentAt;
    execute.mockImplementation(async (bin, args, options?: Parameters<typeof delivery.execute>[2]) => {
        if (args[1] === 'graphql') return readHistory(JSON.parse(String(options?.input)).variables.since);
        if (args[0] === 'api' && args[1].includes('/comments?')) return JSON.stringify(comments);
        if (args[1] === '--porcelain=v2') return '# branch.oid ' + head + '\n# branch.head ' + job.branch;
        if (args[0] === 'ls-remote') {
            if (refs.unavailable) throw Error('Remote refs unavailable');
            return refs.target + '\trefs/heads/main' + refs.published;
        }
        if (args[0] === 'pr') return '[]';
        return git(bin, args);
    });
    const enqueue = () => enqueueMarkerReview(store, job.key, original.id, { job: job.id, episode: 'episode', commit: head, target: oldHead });
    const start = () => {
        const request = enqueue();
        const reader = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'reader', request.action)!;
        request.status = 'working';
        return { request, run: () => withAssignment(reader, 'delivery', () => recheckMarker(delivery, request)) };
    };
    return { ...f, check, verify, refs, enqueue, start, comment, comments, issueComment, history, readHistory, metadata,
        comparisonPath, completedReceipt };
}

it('adopts exactly once at full review with independent checks and the saved advisory finding', async () => {
    const f = stopped(), { request, run } = f.start();
    expect(f.enqueue()).toBe(request);
    const checks = artifact(f.store, f.result.evidence[0].path);
    await run();
    expect(f.readHistory.mock.calls).toEqual([[issueInputSince], [issueInputSince]]);
    expect(f.job.technicalReviewWriter?.inputs.find(input => input.required)?.artifact?.sha256).toBe(checks.sha256);
    expect(f.job).toMatchObject({ stage: 'review', head, status: 'queued', approach: { review: 'full', validation: 'independent-checks' } });
    expect(f.job.steps).toEqual([{ stage: 'implement', workerId: f.original.id, result: f.result }]);
    expect(f.enqueue()).toBe(request);
    await expect(run()).rejects.toThrow();
    expect(f.run).not.toHaveBeenCalled();
    expect(f.store.state.events.filter(e => e.kind === 'implementation-marker-reconciled')).toHaveLength(1);
    expect(() => assertRecoveredImplementationApproach(f.job, { ...f.job.approach!, validation: 'developer-checks' })).toThrow();
    expect(() => assertRecoveredImplementationApproach(f.job, { ...f.job.approach!, review: 'focused' })).toThrow();
});
it('refuses a substituted provider result before admission', () => {
    const f = stopped();
    f.put('provider-completion.json', {});
    expect(f.enqueue).toThrow(/completion/);
});
it('keeps the exact stopped job on indeterminate package impact', async () => {
    const f = stopped(), { run } = f.start(), before = structuredClone(f.job);
    f.check.mockRejectedValueOnce(Error('unknown path'));
    await expect(run()).rejects.toThrow('unknown path');
    expect(f.job).toEqual(before);
});
it.each(['lane', 'published', 'evidence', 'hold', 'scope', 'target'])('refuses a race in %s', async kind => {
    const f = stopped(), { run } = f.start();
    f.check.mockImplementationOnce(async () => {
        if (kind === 'lane') f.verify.mockResolvedValue(false);
        if (kind === 'published') f.refs.published = '\n' + head + '\trefs/heads/' + f.job.branch;
        if (kind === 'evidence') writeFileSync(f.result.evidence[0].path, 'changed');
        if (kind === 'hold') f.store.state.paused = true;
        if (kind === 'scope') f.issue.body = 'changed';
        if (kind === 'target') f.refs.target = head;
        return { kind: 'allowed', live: { target: oldHead, published: '' }, marked: [head] };
    });
    await expect(run()).rejects.toThrow();
    expect(f.check).toHaveBeenCalledOnce();
    expect(f.job).toMatchObject({ stage: 'implement', status: 'blocked', steps: [], head: '' });
});

it('refuses malformed PR metadata even at the canonical job path', () => {
    const f = stopped();
    writeFileSync(f.result.evidence.find(e => e.kind === 'pr')!.path, '{}');
    expect(f.enqueue).toThrow();
});

it('only classifies historical results without a completion-time evidence digest', async () => {
    const f = stopped({ legacy: true });
    await expect(f.start().run()).rejects.toThrow(/no original evidence digest/);
    expect(f.job.status).toBe('blocked');
    expect(f.check).toHaveBeenCalledOnce();
});
it.each(['checks', 'pr'])('refuses altered %s evidence even before the operator request', kind => {
    const f = stopped();
    const path = f.result.evidence.find(item => item.kind === kind)!.path;
    writeFileSync(path, kind === 'pr' ? JSON.stringify({ title: 'Replacement', body: 'Closes the issue' }) : 'replacement checks');
    expect(f.enqueue).toThrow(/evidence changed/);
});
it('refuses a retired claim whose columns disagree with its body', () => {
    const f = stopped();
    f.store.db.prepare("UPDATE work_claims SET status='interrupted' WHERE id=?").run(f.claim.id);
    expect(f.enqueue).toThrow(/retired/);
});
it('requires the exact original stop comment before classification', async () => {
    const f = stopped();
    f.comment.mockRejectedValueOnce(Error('missing comment'));
    await expect(f.start().run()).rejects.toThrow('missing comment');
    expect(f.check).not.toHaveBeenCalled();
});
it('records a typed classification refusal on the request, allowing a fresh read only after retirement', async () => {
    const f = stopped(), request = f.enqueue(), before = structuredClone(f.job);
    const reader = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'reader', request.action)!;
    f.check.mockRejectedValueOnce(indeterminate('Unknown path'));
    await withAssignment(reader, 'delivery', () => executeRequest(f.store, f.engine,
        { execute: f.execute, sessionBridge: f.delivery.sessionBridge } as any, request));
    expect(f.check).toHaveBeenCalledWith(expect.objectContaining({ head, observed: { published: '', target: oldHead } }));
    expect(request).toMatchObject({ status: 'blocked', stop: { kind: 'release-marker' } });
    expect(f.job).toEqual(before);
    expect(f.run).not.toHaveBeenCalled();
    expect(f.enqueue()).toBe(request);
    f.store.finishClaim(reader.id, 'completed');
    expect(f.enqueue().id).not.toBe(request.id);
});

it('refuses a candidate whose original stop recorded a remote branch', () => {
    const f = stopped();
    f.job.stop = releaseMarkerStop(indeterminate('published suffix: ' + f.job.branch + ' is already on the remote at ' + head),
        new Date(f.job.stop!.at));
    f.job.stoppedCard!.stop = stoppedAt(f.job);
    expect(f.enqueue).toThrow(/previously observed on the remote/);
});

it.each(['published', 'unavailable'])('uses the retained disposition of a %s remote read after claim retirement', async outcome => {
    const f = stopped(), request = f.enqueue();
    const reader = f.store.claimWork({ projectId: f.store.project.id, kind: 'reconciliation', id: request.id }, 'reader', request.action)!;
    if (outcome === 'published') f.refs.published = '\n' + head + '\trefs/heads/' + f.job.branch;
    else f.refs.unavailable = true;
    await withAssignment(reader, 'delivery', () => executeRequest(f.store, f.engine,
        { execute: f.execute, sessionBridge: f.delivery.sessionBridge } as any, request));
    expect(request.status).toBe('blocked');
    expect(f.job).toMatchObject({ status: 'blocked', steps: [], head: '' });
    f.store.finishClaim(reader.id, 'completed');
    f.refs.published = '';
    f.refs.unavailable = false;
    if (outcome === 'published') {
        expect(request.stop?.releaseMarker?.diagnostic).toContain(' is already on the remote at ' + head);
        expect(f.enqueue).toThrow(/previously observed on the remote/);
    } else {
        expect(request.detail).toContain('Remote refs unavailable');
        expect(f.enqueue().id).not.toBe(request.id);
    }
});

it.each(['body', 'title', 'label', 'comment'])('refuses a %s change between the claim and the writer start', async kind => {
    const f = stopped(), changedAt = '2026-10-31T00:59:00Z';
    if (kind === 'body') {
        f.issue.body = 'Edited before the writer started';
        f.history.lastEditedAt = changedAt;
    } else if (kind === 'comment') {
        f.comments.unshift(f.issueComment(2, changedAt));
    } else {
        if (kind === 'title') f.issue.title = 'Renamed before the writer started';
        else Object.assign(f.issue, { labels: [{ name: 'scope-change' }] });
        f.history.events.push({ at: changedAt, __typename: kind === 'title' ? 'RenamedTitleEvent' : 'LabeledEvent' });
    }
    await expect(f.start().run()).rejects.toThrow('Issue inputs changed since implementation');
    expect(f.check).not.toHaveBeenCalled();
    expect(f.job).toMatchObject({ status: 'blocked', steps: [], head: '' });
});

it('refuses a claim timestamp after the writer began', () => {
    const f = stopped();
    f.store.db.prepare("UPDATE work_claims SET body=json_set(body, '$.claimedAt', ?) WHERE id=?")
        .run('2026-10-31T01:00:01Z', f.claim.id);
    expect(f.enqueue).toThrow(/claim or writer timing/);
});

it.each(['missing', 'different'] as const)('cannot adopt a comparison with %s bytes at completion after the correct file is supplied', async comparison => {
    const f = stopped({ comparison });
    expect(f.completedReceipt).toBeUndefined();
    writeFileSync(f.comparisonPath, comparisonBytes);
    expect(markerReceipt(f.store, f.job.id, f.original.id, f.result)).toMatch(/^[a-f0-9]{64}$/);
    await expect(f.start().run()).rejects.toThrow(/no original evidence digest/);
    expect(f.job).toMatchObject({ status: 'blocked', steps: [], head: '' });
});

it('adopts an unchanged comparison file sealed at completion', async () => {
    const f = stopped({ comparison: 'complete' });
    expect(f.completedReceipt).toMatch(/^[a-f0-9]{64}$/);
    await f.start().run();
    expect(f.job.technicalReviewWriter?.inputs).toContainEqual(expect.objectContaining({
        id: 'comparison-1:baseline', required: true, gap: null, artifact: expect.objectContaining({ sha256: sha(comparisonBytes) }),
    }));
    expect(f.job.status).toBe('queued');
});

it('refuses a canonical PR proposal added outside the checks-only completion evidence', async () => {
    const f = stopped({ citeProposal: false }), { run } = f.start();
    expect(f.completedReceipt).toMatch(/^[a-f0-9]{64}$/);
    writeFileSync(f.metadata, proposal);
    await expect(run()).rejects.toThrow(/canonical PR proposal/);
    expect(f.job).toMatchObject({ status: 'blocked', steps: [], head: '' });
});

it('adopts a checks-only result with the ordinary PR fallback when the proposal is absent', async () => {
    const f = stopped({ citeProposal: false });
    await f.start().run();
    await expect(prContent(async () => 'Fixture commit', f.job, f.issue.number, resolve(f.metadata, '..')))
        .resolves.toMatchObject({ title: 'Fixture commit', source: 'office' });
});

it('refuses a checks file replaced only while the real handoff captures it', async () => {
    const f = stopped(), checks = f.result.evidence[0].path;
    const original = readFileSync(checks);
    const seal = handoff.sealWriterHandoff;
    vi.spyOn(handoff, 'sealWriterHandoff').mockImplementation((...args) => {
        writeFileSync(checks, 'Different bytes at capture');
        try { return seal(...args); }
        finally { writeFileSync(checks, original); }
    });
    await expect(f.start().run()).rejects.toThrow(/evidence changed during handoff capture/);
    expect(f.job).toMatchObject({ status: 'blocked', steps: [], head: '' });
    expect(f.job.technicalReviewWriter).toBeUndefined();
});
