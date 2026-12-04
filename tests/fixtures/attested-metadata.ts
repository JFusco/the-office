import { randomUUID } from 'node:crypto';
import { onTestFinished, vi } from 'vitest';
import { metadataFixture } from './pr-metadata';
import { deliveryInputSha256 } from '../../server/github/github-context';
import { digest } from '../../server/store/readback-evidence';
import { harnessPrepare } from '../../server/delivery/publication/prepare-stage';
import { readDescriptionHistory } from '../../server/delivery/publication/description-history';
import { stoppedAt } from '../../server/delivery/stopped-card/eligible';
import type { AttestedMetadataSelection } from '../../src/contracts/pr-metadata';
import type { EffectIntent, Finding, StageResult } from '../../src/shared';

export const NOTE: Finding = { id: 'applicability', status: 'open', advisory: true, summary: 'Documented source inference', expected: '', actual: '', attempts: 0 };
const BLOCK = { id: 'pr-metadata', status: 'open', advisory: false, summary: 'Describe the current head', expected: '', actual: '', attempts: 0 } as const;

export async function attestedMetadataFixture({ omitHistoricalLeadAdvisory = false } = {}) {
    const f = metadataFixture(true, { onDisk: true });
    const started = Date.parse('2026-12-04T19:00:00Z');
    let now = started;
    const clock = vi.spyOn(f.store.clock, 'now').mockImplementation(() => new Date(now));
    onTestFinished(() => clock.mockRestore());
    const { job, store, pr } = f, oldHead = job.head, originalHead = '2'.repeat(40), newHead = 'd'.repeat(40);
    const step = (commit: string, findings: Finding[] = [], changes: Partial<StageResult> = {}): StageResult => ({
        outcome: 'passed', commit, prId: job.pr, branch: job.branch, worktree: job.worktree, summary: 'Fixture acceptance', blocker: '',
        paidRuns: 0, previewUrl: '', qaRunDir: '', receipts: [], findings, evidence: [{ id: 'checks', kind: 'checks', commit, path: '', url: '',
            summary: 'Verified fixture checks', environment: 'Office harness', observedAt: '' }], ...changes,
    });
    const draft = (head: string) => step(head, [], { receipts: [{ id: 'draft-pr', action: 'github-pr-publish', target: job.prUrl,
        detail: `PR #${job.pr} head ${head} read back`, verified: true, uncertain: false }] });
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const update = (head: string) => {
        const result = step(head, [NOTE]);
        const claim = store.claimWork(work, 'conflict-worker', 'update-base')!;
        now += 1000;
        f.nativeAssessment(result, { role: 'developer', stage: 'github-update-base', claim });
        now += 1000;
        (job.decisions ??= []).push({ at: new Date(now).toISOString(), role: 'pm', stage: 'update-base',
            approach: { plan: 'none', review: 'none', validation: 'developer-checks', reason: 'Kept completed source review', checks: [] } });
        now += 1000;
        store.finishClaim(claim.id, 'completed');
        job.steps.push({ stage: 'update-base', result }, { stage: 'draft', result: draft(head) },
            { stage: 'prepare-pr', result: step(head) });
    };
    const lead = (head: string) => step(head, [BLOCK, NOTE], { outcome: 'blocked', resolution: null });
    const saveHistoricalLead = (head: string) => {
        const result = lead(head);
        if (omitHistoricalLeadAdvisory) result.findings = [BLOCK];
        const claim = store.claimWork(work, 'lead', 'lead-pr')!;
        const native = f.nativeAssessment(result, { stage: 'github-lead-pr', claim });
        native.worker.status = 'blocked';
        store.finishClaim(claim.id, 'completed');
        job.steps.push({ stage: 'lead-pr', result });
    };
    store.finishClaim(f.claim.id, 'completed');
    job.steps = [{ stage: 'review', result: step(originalHead, [NOTE], { prId: 0 }) }, { stage: 'draft', result: draft(originalHead) }];
    update(oldHead);
    saveHistoricalLead(oldHead);
    const assessment = store.claimWork(work, 'prepare-pr', 'prepare-pr')!;
    const { withAssignment } = await import('../../server/workers/assignment-context');
    const originalExecute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        const response = await originalExecute(program, args, options);
        if (program === 'gh' && args.includes('PATCH')) {
            const native = pr as typeof pr & { edits: { editor: unknown; createdAt: string; editedAt: string }[]; last_edited_at: string };
            const editedAt = new Date(now).toISOString();
            Object.assign(native.edits[0], { editedAt, createdAt: editedAt, editor: { login: 'JFusco', id: 'legacy-actor' } });
            native.last_edited_at = editedAt;
        }
        return response;
    };
    const prepared = await withAssignment(assessment, 'delivery', () => harnessPrepare(f.delivery, job, f.root, true));
    f.delivery.execute = originalExecute;
    job.steps.push({ stage: 'prepare-pr', result: prepared! });
    store.finishClaim(assessment.id, 'completed');
    const priorId = `harness:${job.id}:pr-metadata:${f.record.id}`, prior = structuredClone(f.record);
    const priorEffect = store.getEffect(priorId)!;
    now += 1000;
    job.head = pr.head.sha = f.state.local.head = newHead; job.repairReason = 'conflicts';
    update(newHead);
    const effect = (id: string, operation: string, target: string, key: string, payload: unknown, fields: Partial<EffectIntent> = {}): EffectIntent =>
        ({ id, work, attemptId: job.id, operation, target, expectedState: { key }, payload, authorization: 'office-harness',
            status: 'verified', createdAt: new Date(now).toISOString(), dispatchedAt: new Date(now).toISOString(), verifiedAt: new Date(now).toISOString(),
            receipt: { head: newHead }, error: '', elapsedMs: 1, ...fields });
    const push = effect(`harness:${job.id}:push:${newHead}`, 'git-push', `${store.project.repository}:${job.branch}`, `push:${newHead}`, { head: newHead, branch: job.branch });
    store.putEffect(push);
    now += 1000;
    saveHistoricalLead(newHead);
    job.stage = 'lead-pr'; job.status = 'blocked'; job.detail = 'Original readiness stop';
    job.reviewInputSha256 = deliveryInputSha256(store, job.key);
    job.stop = { kind: 'unclassified', at: new Date(now).toISOString() };
    const episode = randomUUID(), route = { project: 'project', item: 'issue-card', field: 'status', option: 'review', source: 'review', block: 'block' };
    job.stoppedCard = { id: episode, stage: 'lead-pr', reason: job.detail, repository: store.project.repository, stop: stoppedAt(job), phase: 'pending', route };
    f.state.cards[0].status = 'review'; f.state.cards[0].editedAt = new Date(now - 60_000).toISOString();
    now += 1000;
    const key = `stopped-card:${episode}:block`, id = `harness:${job.id}:${key}`;
    const block = effect(id, 'github-project-status', 'project:issue-card', key, { project: 'project', item: 'issue-card', field: 'status', option: 'block' },
        { status: 'uncertain', receipt: null, error: 'HTTP 499', verifiedAt: '' });
    store.putEffect(block);
    now += 11 * 60_000;
    const history = await readDescriptionHistory(store, f.delivery.execute, job.pr);
    const selection: AttestedMetadataSelection = { jobId: job.id, head: job.head, pr: job.pr, priorEffect: priorId, blockEffect: id,
        titleBodySha256: digest({ title: pr.title, body: pr.body }), revisionSha256: history.revision.sha256,
        editId: history.revision.lastEditId!, editedAt: history.revision.lastEditedAt!,
        authorization: { attestationRef: 'operator-decision/attestation', coordinationRef: 'operator-decision/coordination', sha256: digest('approved fixture revision') } };
    const fake = f.delivery.execute;
    const timeline = { events: [] as any[], more: false };
    f.delivery.execute = async (program, args, options) => {
        if (program === 'gh' && args[0] === 'api' && args[1] === 'graphql' && options?.input?.includes('timelineItems(first:100,since:')) {
            return JSON.stringify({ data: { repository: { nameWithOwner: store.project.repository, issue: { number: Number(job.key.slice(3)), url: f.issueUrl,
                timelineItems: { nodes: timeline.events, pageInfo: { hasNextPage: timeline.more, endCursor: '' } } } } } });
        }
        return fake(program, args, options);
    };
    return { ...f, oldHead, newHead, prior, priorEffect, push, block, selection, timeline, lead, step, advance: (ms: number) => { now += ms; } };
}
