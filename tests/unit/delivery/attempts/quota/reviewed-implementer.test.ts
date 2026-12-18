import { mkdirSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { digest } from '../../../../../server/store/readback-evidence';
import { storeReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import type { ReviewCompletion } from '../../../../../server/delivery/pipeline/technical-review/assignment';
import { recordReviewCompletion, recordReviewDecision, recordReviewManifest, startReviewAttempt } from '../../../../../server/delivery/pipeline/technical-review/receipt-store';
import { quotaObserver, quotaOriginal } from '../../../../../server/delivery/attempts/quota/original';
import { reviewedImplementer } from '../../../../../server/delivery/attempts/quota/reviewed-implementer';
import { cleanupFakes } from '../../support/fake-github';
import { freshStageResult } from '../../support/fresh-stage-result';
import { refusedWriter } from './refused-writer';

afterEach(cleanupFakes);

function fixture(fault?: string) {
    const { f: { store }, job, work } = refusedWriter();
    const project = store.project.id, at = store.clock.now().toISOString();
    const claim = (stage: string) => {
        const row = store.claimWork({ projectId: project, kind: 'delivery', id: job.id }, 'fixture', stage, 'delivery')!;
        store.finishClaim(row.id, 'completed');
        return row.id;
    };
    const id = crypto.randomUUID(), reviewer = crypto.randomUUID();
    const prior = { ...work, id, sessionId: id, claimId: claim('implement'), quotaRefusal: undefined, failure: undefined,
        status: 'completed' as const, executionStatus: 'completed' as const };
    if (fault === 'quota worker') Object.assign(prior, { provider: 'codex', quotaWriter: true, writerRouteSha256: digest('route') });
    const save = (attempt: string, name: string, value: unknown) => {
        const root = resolve(store.dataRoot, 'sessions', attempt);
        mkdirSync(root, { recursive: true });
        return storeReviewBytes(store.dataRoot, resolve(root, name), JSON.stringify(value));
    };
    const result = freshStageResult(job, job.head, '', false);
    const raw = save(id, 'result.json', { session: id, provider: prior.provider, result });
    save(id, 'execution-completion.json', { workerId: id, session: id, provider: prior.provider, resultSha256: raw.sha256 });
    const writer = { step: 0, claim: prior.claimId, attempt: id, resultSha256: digest(result),
        candidate: { head: job.head, branch: job.branch, worktree: job.worktree, checkoutSha256: digest('checkout') },
        savedResult: save(id, 'review-accepted-writer.json', result), inputs: [] };
    job.technicalReviewWriter = writer;
    job.technicalReviewCredit = { step: 1, writerSha256: writer.resultSha256, attempt: reviewer };
    job.steps.push({ stage: 'implement', result }, { stage: 'review', result: freshStageResult(job, job.head, '', true), workerId: reviewer });
    const attempt = { project, id: reviewer, claim: fault === 'shared review claim' ? prior.claimId : claim('review'),
        job: job.id, created_at: at };
    const issuedWriter = fault === 'changed issued writer'
        ? { ...writer, candidate: { ...writer.candidate, checkoutSha256: digest('different checkout') } } : writer;
    const manifest = save(reviewer, 'technical-review-assignment.json', { version: 1, stage: 'github-review', project,
        repository: store.project.repository, job: job.id, ticket: job.key, attempt: reviewer, writer: issuedWriter, claim: attempt.claim,
        issuedAt: at, humanSha256: digest('human'), githubSha256: digest('github'), githubObservedAt: at,
        prompt: raw, schema: raw, instructions: raw, lessons: null });
    startReviewAttempt(store.db, attempt);
    recordReviewManifest(store.db, project, reviewer, manifest);
    // Persist malformed completion fields to exercise the unvalidated historical reader.
    const completion = {
        provider: fault === 'unsupported completion provider' ? 'other' : 'codex',
        session: fault === 'empty completion session' ? '' : crypto.randomUUID(),
        resultSha256: fault === 'missing completion digest' ? undefined :
            fault === 'malformed completion digest' ? 'invalid' : digest('review'),
    } as ReviewCompletion;
    recordReviewCompletion(store.db, project, reviewer, completion);
    store.transaction(() => recordReviewDecision(store.db, { ...attempt, manifest, completion, decision: null, recovery: null },
        { version: 1, at, disposition: 'accepted', reason: 'accepted-technical-review', verdict: 'passed',
            citedInputIds: [], lookupSha256: null, unresolvedWrite: fault === 'unresolved review decision', transition: null }));
    job.stage = 'update-base';
    job.pr = 100;
    Object.assign(work, { claimId: claim('update-base'), stage: 'github-update-base' });
    store.state.workLog!.unshift(prior);
    return { store, job, work, prior, writer, manifest, raw };
}

test('a later base update can observe a reviewed implementer without granting replay', () => {
    const { store, job, work, prior } = fixture();
    work.quotaRefusal!.replaySafe = false;
    expect(reviewedImplementer(store, job, prior)).toBe(true);
    expect(quotaObserver(store, job, work).worker.id).toBe(work.id);
    expect(() => quotaOriginal(store, job, work)).toThrow(/unresolved work/);
    store.state.workLog!.unshift({ ...prior, id: crypto.randomUUID() });
    expect(() => quotaObserver(store, job, work)).toThrow(/competing writer/);
});

test.each(['wrong claim', 'different worker', 'duplicate', 'moved head', 'changed result', 'missing writer',
    'missing handoff', 'missing review', 'no credit', 'wrong reviewer', 'not passed', 'unresolved review decision',
    'changed issued writer', 'shared review claim', 'changed review branch', 'changed review worktree',
    'later review with wrong original reviewer', 'quota worker', 'quota step', 'unsupported completion provider',
    'empty completion session', 'missing completion digest', 'malformed completion digest'])('holds when evidence differs: %s', fault => {
    const { store, job, prior, work, writer, manifest, raw } = fixture(fault);
    if (fault === 'wrong claim') prior.claimId = crypto.randomUUID();
    if (fault === 'different worker') job.steps[0].workerId = crypto.randomUUID();
    if (fault === 'duplicate') store.state.workLog!.unshift({ ...prior });
    if (fault === 'moved head') job.head = 'e'.repeat(40);
    if (fault === 'changed result') job.steps[0].result.summary = 'changed';
    if (fault === 'missing writer') unlinkSync(raw.path);
    if (fault === 'missing handoff') unlinkSync(writer.savedResult.path);
    if (fault === 'missing review') unlinkSync(manifest.path);
    if (fault === 'no credit') delete job.technicalReviewCredit;
    if (fault === 'wrong reviewer') job.steps[1].workerId = crypto.randomUUID();
    if (fault === 'not passed') job.steps[1].result.outcome = 'blocked';
    if (fault === 'changed review branch') job.steps[1].result.branch = 'other-branch';
    if (fault === 'changed review worktree') job.steps[1].result.worktree = resolve(job.worktree, 'other');
    if (fault === 'later review with wrong original reviewer') {
        job.steps[1].workerId = crypto.randomUUID();
        job.steps.push({ stage: 'update-base', result: freshStageResult(job, job.head, '', false) },
            { stage: 'review', result: freshStageResult(job, job.head, '', true), workerId: crypto.randomUUID() });
    }
    if (fault === 'quota step') job.steps[0].quotaWriter = true;
    expect(reviewedImplementer(store, job, prior)).toBe(false);
    expect(() => quotaObserver(store, job, work)).toThrow(/competing writer/);
});
