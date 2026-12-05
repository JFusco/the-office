import { AsyncLocalStorage } from 'node:async_hooks';
import { readAttemptedStop } from '../../stopped-card/read-attempted-stop';
import { readAttemptedReturn } from '../../parking/read-return';
import { protectedAlertOriginal } from './protect-original';
import { isDeepStrictEqual } from 'node:util';
import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import type { CoveredAlert } from '../../../../src/contracts/covered-alert';
import { assertOwnership } from '../../../jira-azure/implementation-continuation/intent';
import type { AlertAssessor } from '../../../office/alert-assessors';
import { LOCAL_BINDINGS } from '../../../office/config';
import { holdReason } from '../../../office/project-holds';
import { digest } from '../../../store/readback-evidence';
import { activeEffectId, effectIdGuard } from '../../harness/effect';
import { alertClosureNotice, closeAlertIssue } from '../../intake/dependabot/alert-issue';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { ownerCompletionCheckout } from '../../recovery/owner-completion/checkout';
import { settledOriginalBoard } from '../../recovery/owner-completion/settled-writes';
import { assessOriginal } from './assessment';
import { coveredAuthority } from './authority';
import { coveredEffects } from './effects';
import { coveredIssueReadback } from './issue-readback';
import { landedFix } from './landed-fix';
import { assertOriginalClaims, originalClaimEvidence } from './original-claims';
import { originalWriter } from './original-writer';
import { coveredSubjects, coveringOwner } from './owner';
import { assertOwnerInventory, fixedPrewriter, prewriterOwner } from './prewriter';
import { assertReadAcquisition } from './fetch-history';
import { HistoryRefusal } from './history-budget';
import { assertHistoryIdentity, compareHistoryTarget, pinHistory, trackingIdentity } from './history-pin';
import { HistorySource } from './history-source';
import { checkoutHistoryRunner } from './local-history';
import { coverageRows } from './projections';

export interface AlertContext {
    delivery: GitHubDelivery;
    stores: () => DependencyStores;
    roots?: { claude: string; codex: string };
    assessors?: readonly AlertAssessor[];
}

/** One original has exclusive ownership of its covered closeout, even between a dispatch and its readback. */
export async function observeCoveredAlert(context: AlertContext, record: DependabotAlertIssue) {
    const { delivery } = context, { store } = delivery;
    const jobs = delivery.jobs.filter((j) => j.key === 'GH-' + record.issue && !['completed', 'cancelled'].includes(j.status));
    if (
        jobs.length !== 1 ||
        record.status !== 'tracked' ||
        store.state.paused ||
        store.state.draining ||
        holdReason(store.project, 'GH-' + record.issue)
    )
        return;
    const job = jobs[0];
    if (job.stage !== 'implement' || job.pr || job.existingPR) return;
    if (job.stoppedCard && protectedAlertOriginal(store, job)) await readAttemptedStop(store, delivery.execute, job);
    if (job.parked && protectedAlertOriginal(store, job)) {
        await readAttemptedReturn(store, delivery.execute, job);
        return;
    }
    const hint = fixedPrewriter(delivery, job, record);
    if (!hint && (!job.stop || !['blocked', 'interrupted'].includes(job.status) || !job.worktree)) return;
    const history = new HistorySource(delivery.execute);
    try {
        return await observeOriginal(context, record, job, hint, history);
    } finally {
        await history.budget.dispose();
    }
}

async function observeOriginal(
    context: AlertContext, record: DependabotAlertIssue, job: TicketJob,
    hint: ReturnType<typeof fixedPrewriter>, history: HistorySource,
) {
    const { delivery, stores } = context, { store } = delivery;
    const inReadContext = AsyncLocalStorage.snapshot();
    const execute = history.budget.execute;
    const initialTracking = trackingIdentity(record), initialBinding = structuredClone(record.covered);
    const readPin = async () => {
        assertReadAcquisition();
        try { return await pinHistory(store, execute, record); }
        catch (error) {
            if (error instanceof HistoryRefusal) throw error;
            throw new HistoryRefusal('The fixed alert or live target could not be read.');
        }
    };
    const prior = structuredClone(job),
        original = hint ? undefined : originalWriter(store, job, context.roots);
    const queuedClaims = hint ? originalClaimEvidence(store, job) : undefined;
    if (original?.admissions && (job.dependabotWriterBinding?.trackingId !== record.id ||
        job.dependabotWriterBinding.alert !== record.alert))
        throw new Error('Prior admission claims belong to a different tracked alert.');
    const lead = hint && await prewriterOwner(delivery, record, hint, history, readPin);
    const owner = original ? coveringOwner(delivery, job, original.pr) : lead!.owner;
    const ownerBefore = structuredClone(owner);
    const authority = () => {
        if (!isDeepStrictEqual(prior, job) || !isDeepStrictEqual(ownerBefore, owner) ||
            !isDeepStrictEqual(initialTracking, trackingIdentity(record)))
            throw new Error('Original or covering delivery changed during readback.');
        coveredAuthority(delivery, record, job, owner, stores, original?.worker, owner.status !== 'completed');
    };
    authority();
    const assess = (evidence: NonNullable<typeof original>) =>
        assessOriginal(store, job, record, evidence, context.assessors ?? LOCAL_BINDINGS.delivery?.alertAssessors ?? []);
    if (original && record.covered && owner.status === 'completed') assess(original);
    const subjects = await coveredSubjects(delivery, job, record, owner, lead || owner.status === 'completed' ? execute : undefined);
    authority();
    const binding: CoveredAlert = {
        project: store.project.id,
        repository: store.project.repository,
        issue: record.issue,
        alert: record.alert,
        job: job.id,
        stop: job.stop?.at ?? hint!.observedAt,
        worker: original?.worker ?? '',
        claim: original?.claim ?? '',
        ...(original?.admissions ? { admissions: original.admissions } : {}),
        ...(queuedClaims ? { queuedClaims } : {}),
        session: original?.session ?? '',
        resultDigest: original?.resultDigest ?? digest(hint),
        pr: owner.pr,
        owner: owner.id,
        ownerIssue: owner.key,
        issueNode: subjects.issue.nodeId,
        ownerNode: subjects.ownerNode,
        board: subjects.board,
        field: subjects.field,
        card: subjects.card,
        ownerCard: subjects.ownerCard
    };
    if (record.covered && !isDeepStrictEqual(record.covered, binding))
        throw new Error('A different covered delivery is already recorded.');
    const assertQueuedClaims = () => {
        if (lead) assertOwnerInventory(delivery, lead.inventory);
        if (!isDeepStrictEqual(fixedPrewriter(delivery, job, record), hint) ||
            !isDeepStrictEqual(originalClaimEvidence(store, job), queuedClaims))
            throw new Error('The queued original has new or contradictory work.');
    };
    const saveBinding = () => store.transaction(() => {
        authority();
        if (!isDeepStrictEqual(record.covered, initialBinding)) throw new Error('Covered binding changed.');
        if (record.covered) return;
        if (original) assertOriginalClaims(store, job, binding);
        else {
            if (!lead) throw new HistoryRefusal('Missing queued owner discovery.');
            assertHistoryIdentity(store, record, lead.pin);
            assertQueuedClaims();
        }
        record.covered = structuredClone(binding);
        store.emit('covered-alert-observed', job.key + ' follows PR #' + owner.pr + ' on ' + owner.key + '.', 'pm', job.key);
    });

    if (original) saveBinding();
    if (owner.status !== 'completed' || !owner.mergeCommit) return;
    if (original) assess(original);
    const pin = lead ? lead.pin : await readPin();
    const verifyFix = () => landedFix(delivery, record, owner, original?.cited ?? '', !!original?.observedOpen, history, pin);
    const fix = await verifyFix();
    const compareTarget = () => inReadContext(async () => {
        try { await compareHistoryTarget(store, execute, pin); }
        catch (error) {
            if (error instanceof HistoryRefusal) throw error;
            throw new HistoryRefusal('The live target could not be re-read.');
        }
    });
    if (hint && !initialBinding) {
        await compareTarget();
        saveBinding();
    }
    history.seal();
    const currentProof = () => {
        authority();
        history.budget.remaining();
        assertHistoryIdentity(store, record, pin);
        if (!isDeepStrictEqual(record.covered, binding)) throw new Error('Covered binding changed.');
        if (!original) {
            assertQueuedClaims();
            return { observation: binding.resultDigest, queuedClaims };
        }
        const next = originalWriter(store, job, context.roots);
        if (!isDeepStrictEqual(next, original)) throw new Error('Original evidence changed.');
        return assess(next);
    };
    const proof = currentProof();
    const local = (active?: string) => {
        if (!isDeepStrictEqual(proof, currentProof())) throw new Error('Independent assessment changed.');
        settledOriginalBoard(store, job, subjects.issue.url);
        const effects = coveredEffects(store, record, job, owner, active, subjects);
        coverageRows(store, job, !!original, false);
        return effects;
    };
    const reads = coveredIssueReadback({ store, execute }, record, subjects.issue.nodeId),
        note = alertClosureNotice(record.alert, 'fixed');
    const check = async (active?: string) => {
        local(active);
        const current = await coveredSubjects(delivery, job, record, owner, execute);
        if (
            current.issue.nodeId !== subjects.issue.nodeId ||
            current.ownerNode !== binding.ownerNode ||
            current.board !== binding.board ||
            current.field !== binding.field ||
            current.card !== binding.card ||
            current.ownerCard !== binding.ownerCard ||
            current.ownerPrCard !== subjects.ownerPrCard ||
            current.doneOption !== subjects.doneOption ||
            current.inReviewOption !== subjects.inReviewOption
        )
            throw new Error('Covered issue or board identity changed.');
        if (original) {
            history.budget.remaining();
            await assertOwnership(job.key, delivery.engine.implementationOwnership);
            const checkout = await ownerCompletionCheckout(delivery, job, {
                head: job.candidateBase!,
                branch: job.branch,
                worktree: job.worktree
            }, checkoutHistoryRunner(execute));
            if (checkout.target !== fix.target) throw new Error('Remote target differs from the fixing proof.');
        }
        if (!isDeepStrictEqual(fix, await verifyFix()))
            throw new Error('The landed change or fixed alert changed.');
        await reads.closure();
        const comment = await reads.comment(note);
        if (active === activeEffectId(store, 'harness:' + record.id + ':close') && !comment)
            throw new Error('Missing attributable fixing note.');
        await compareTarget();
        local(active);
    };
    await check();
    await closeAlertIssue(store, delivery.execute, record, record.issue, record.alert, 'fixed', effectIdGuard(check), {
        ...reads,
        credentialCheck: compareTarget,
        assertCurrent: () => {
            local();
        }
    });
    await check();
    const comment = await reads.comment(note),
        close = await reads.closure();
    if (!comment || !close) throw new Error('Missing comment or completed-issue readback.');
    await compareTarget();
    store.transaction(() => {
        const effects = local();
        const [commentEffect, closeEffect] = ['close-comment', 'close'].map((key) =>
            store.getEffect(activeEffectId(store, 'harness:' + record.id + ':' + key))
        );
        if (commentEffect?.status !== 'verified' || closeEffect?.status !== 'verified' ||
            !isDeepStrictEqual(commentEffect.receipt, comment) || !isDeepStrictEqual(closeEffect.receipt, close))
            throw new Error('Missing verified close Effects with matching receipts.');
        const rows = coverageRows(store, job, !!original, false),
            at = store.clock.now().toISOString();
        job.status = 'cancelled';
        job.updatedAt = at;
        job.detail =
            'PR #' + owner.pr + ' on ' + owner.key + ' fixed Dependabot alert #' + record.alert + '. Original work retained.';
        record.covered = {
            ...binding,
            retired: {
                ...fix,
                ...rows,
                at,
                evidence: digest(proof),
                assessment: 'assessment' in proof ? proof : undefined,
                queuedClaims: 'queuedClaims' in proof ? proof.queuedClaims : undefined,
                effects: effects.map((e) => e.id),
                issueNode: subjects.issue.nodeId,
                comment: comment.id,
                closeEvent: close.event
            }
        };
        record.status = 'resolved';
        record.at = at;
        record.detail = job.detail;
        coverageRows(store, job, !!original, true);
        store.emit('covered-alert-retired', job.detail, 'pm', job.key);
    });
    return job.key;
}
