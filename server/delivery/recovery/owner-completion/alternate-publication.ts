import { isDeepStrictEqual } from 'node:util';
import { workKey, type TicketJob } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { originalAlertClaimRows } from '../../intake/dependabot/admission-only-claim';
import { stoppedAt } from '../../stopped-card/eligible';
import { subjectEffects } from '../../harness/subject-effects';
import { writeRefusals } from './settled-writes';
import type { closingMerge } from './closing-merge';

/** Only a single harness draft at the source-closed preparation stop. Never accept a merge or an adopted PR. */
export function alternatePublication(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, { id, branch, head, pr, prUrl, stoppedCard: card } = job;
    const { repository, target: base } = store.project;
    const draft = job.steps.at(-1), result = draft?.result;
    if (job.status !== 'blocked' || job.stage !== 'prepare-pr' || job.stop?.kind !== 'source-closed' ||
        !Number.isFinite(Date.parse(job.stop.at)) || job.parked || job.existingPR || job.mergeAttempt || job.mergeIntentId ||
        job.mergeCommit || job.mergeApprovalRequired || job.mergeAuthorization || job.retry || job.prMetadataRepair ||
        job.adoptedRepairCheckout || job.closeoutRecovery || !job.worktree || !branch || !/^[a-f0-9]{40}$/.test(head) ||
        !Number.isSafeInteger(pr) || pr < 1 || prUrl !== `https://github.com/${repository}/pull/${pr}` ||
        draft?.stage !== 'draft' || result?.outcome !== 'passed' || result.commit !== head || result.prId !== pr ||
        result.worktree !== job.worktree || result.branch !== branch ||
        job.steps.slice(0, -1).some(s => s.result.prId || ['draft', 'merge', 'closeout'].includes(s.stage)) ||
        !card || card.phase !== 'released' || card.stage !== job.stage || card.repository !== repository ||
        card.stop !== stoppedAt(job) || card.route || card.humanMoved)
        throw Error('Expected a retained source-closed draft with a released card');
    const publications = job.steps.flatMap(s => s.result.receipts).filter(r => r.action === 'github-pr-publish' || r.id === 'draft-pr');
    const published = publications[0];
    if (publications.length !== 1 || !result.receipts.includes(published) || published.id !== 'draft-pr' ||
        published.action !== 'github-pr-publish' || published.target !== prUrl || published.verified !== true || published.uncertain !== false)
        throw Error('Expected the original verified draft receipt');

    const target = repository + ':' + branch;
    const effects = subjectEffects(store, job, [target, prUrl], { populatedOnly: true });
    const sent = [...writeRefusals(effects)];
    if (sent.length !== 2 || sent.some(r => r.code !== 'published-effect')) throw Error('Expected exactly two settled publication writes');
    const work = { projectId: store.project.id, kind: 'delivery' as const, id };
    const bound = (operation: string, key: string, payload: object) => {
        const effectId = 'harness:' + id + ':' + key;
        const matches = effects.filter(e => e.id === effectId);
        const effect = matches[0];
        const row = store.db.prepare('SELECT status,work_key,body FROM effects WHERE id=?').get(effectId);
        if (matches.length !== 1 || row?.status !== 'verified' || row.work_key !== workKey(work) ||
            !isDeepStrictEqual(JSON.parse(String(row.body)), effect) || effect.status !== 'verified' ||
            effect.operation !== operation || effect.authorization !== 'office-harness' || effect.attemptId !== id ||
            !isDeepStrictEqual(effect.work, work) || effect.target !== target || !isDeepStrictEqual(effect.expectedState, { key }) ||
            !isDeepStrictEqual(effect.payload, payload) || effect.notLandedAt ||
            !(Date.parse(effect.dispatchedAt) <= Date.parse(effect.verifiedAt)))
            throw Error('Missing exact verified publication Effect');
        return effect;
    };
    const push = bound('git-push', 'push:' + head, { head, branch });
    const create = bound('github-pr-create', 'pr-create:' + head, { head, branch, base });
    const receipt = create.receipt as { number?: number; url?: string } | null;
    if (!isDeepStrictEqual(push.receipt, { head }) || receipt?.number !== pr || receipt.url !== prUrl ||
        !(Date.parse(job.requestedAt) <= Date.parse(push.dispatchedAt) && Date.parse(push.verifiedAt) <= Date.parse(create.dispatchedAt) &&
            Date.parse(create.verifiedAt) <= Date.parse(job.stop.at))) throw Error('Publication receipt or chronology mismatch');
    return { push: push.id, create: create.id, binding: digest([effects, originalAlertClaimRows(store, job)]),
        original: pr, head, branch, base, repository, prUrl, dispatchedAt: create.dispatchedAt, verifiedAt: create.verifiedAt };
}

/** The original PR must still describe that publication and remain closed without a merge. */
export async function closedPublication(delivery: GitHubDelivery, original: ReturnType<typeof alternatePublication>,
    closing: Awaited<ReturnType<typeof closingMerge>>) {
    const { original: number, repository, branch, head, base } = original;
    const pull = await delivery.api('pulls/' + number);
    const created = Date.parse(pull?.created_at), closed = Date.parse(pull?.closed_at);
    if (closing.pull === number || closing.node === pull?.node_id || closing.merge === head ||
        pull?.number !== number || typeof pull.node_id !== 'string' || !pull.node_id || pull.html_url !== original.prUrl ||
        pull.state !== 'closed' || pull.merged !== false || pull.merged_at !== null || pull.head?.repo?.full_name !== repository ||
        pull.base?.repo?.full_name !== repository || pull.head.ref !== branch || pull.head.sha !== head || pull.base.ref !== base ||
        !(created <= Date.parse(closing.mergedAt) && created <= closed))
        throw Error('The separate Office PR must be closed unmerged at the original head and target');
    return { ...original, node: pull.node_id, createdAt: pull.created_at, closedAt: pull.closed_at };
}
