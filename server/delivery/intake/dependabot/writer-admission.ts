import { isDeepStrictEqual } from 'node:util';
import type { GitHubBoard, TicketJob } from '../../../../src/shared';
import { enrolled, featureGate } from '../../../features/enrollment-gate';
import { deliverySource, withGitHubSource } from '../../../github/call-scope';
import { captureGitHubFailures, stopFailure } from '../../../github/refusal-capture';
import { currentAssignment } from '../../../workers/assignment-context';
import { ATTEMPT_DELAYS_MS } from '../../attempts/attempt-backoff';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { dependencyEligibility, validatePrerequisites, type DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { matchingOwner } from '../admitted-assignees';
import { implementationLane } from '../automatic-lane';
import { findAlertIssue } from './alert-issue';
import { readRepo } from './qualify';
import { stampAlertAdmissionOnlyClaim } from './admission-only-claim';
import { alertWriterWait } from './writer-wait';
import { alertState, fixedWriterHandoff, saveWriterBinding, trackedFirstWriter, trackingRow, type Decision } from './writer-observation';

const stop = () => false;

/** Bind an eligible first writer before a read and retain its claim and tracking checks. */
export function prepareWriterAdmission(delivery: GitHubDelivery, job: TicketJob, stores?: () => DependencyStores) {
    const { store, engine } = delivery;
    const assignment = currentAssignment();
    if (!assignment) return;
    const { claim } = assignment;
    const project = store.project.id, repository = store.project.repository;
    const row = trackingRow(store, job);
    if (!row) return;
    const eligible = () => {
        if (currentAssignment() !== assignment || assignment.lane !== 'delivery' || (claim.lane || 'delivery') !== 'delivery' ||
            claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.work.projectId !== project ||
            claim.stage !== 'implement' || claim.status !== 'running' || Object.hasOwn(claim, 'dependabotAdmissionOnly') ||
            !store.activeClaims().some(saved => isDeepStrictEqual(saved, claim)) || store.project.id !== project || store.project.repository !== repository ||
            job.status !== 'queued' || !trackedFirstWriter(store, job) ||
            alertWriterWait(store, job, store.clock.now()) || !assessDeliveryEligibility(store, job).eligible ||
            !featureGate(store, job.key).allowed || engine.agents?.quota?.wait(store, job, store.clock.now())) return false;
        const owner = enrolled(store, job.key)?.item?.ownerId;
        if (owner && owner !== job.id) return false;
        if (!job.prerequisites?.length) return true;
        const live = stores?.();
        return !!live && !validatePrerequisites(job.prerequisites, claim.work, live) && !dependencyEligibility(job.prerequisites, live, store.clock.now());
    };
    if (!eligible()) return;
    const original = structuredClone(job), tracking = structuredClone(row);
    const binding = saveWriterBinding(store, job, row);
    original.dependabotWriterBinding = structuredClone(binding);
    return { binding, claim, current: () => isDeepStrictEqual(job, original) && trackingRow(store, job) === row &&
        isDeepStrictEqual(row, tracking) && eligible() };
}

/** Returns a final synchronous decision to the caller so the claim cannot change between acceptance and bindDelivery. */
export function writerAdmission(delivery: GitHubDelivery, job: TicketJob, stores?: () => DependencyStores): Promise<() => boolean> | undefined {
    const {store, execute, engine} = delivery;
    if (!trackedFirstWriter(store, job)) return;
    const prepared = prepareWriterAdmission(delivery, job, stores);
    if (!prepared) return Promise.resolve(stop);
    const { binding, claim, current } = prepared;
    const { repository } = binding;

    return withGitHubSource(deliverySource('implement'), () => captureGitHubFailures(async () => {
        let result: Decision, board: GitHubBoard | undefined;
        const read = (path: string) => readRepo(store, execute, path);
        try {
            result = alertState(await read('dependabot/alerts/' + binding.alert), repository, binding.alert);
            if (result.state !== 'pending') {
                if (!current()) return stop;
                if (job.automaticStatus) {
                    board = await engine.github.board();
                    if (board?.error) throw new Error(board.error);
                    if (!current()) return stop;
                }
                const issue = await read('issues/' + binding.issue);
                const identity = await findAlertIssue(store, execute, binding.alert, binding.issue, async () => [issue]);
                if (!identity?.open || !matchingOwner(job, issue.assignees))
                    result = { state: 'pending', reason: 'The live issue, tracking marker or admitted owner could not be verified.' };
            }
        } catch (error) {
            const reason = String(error);
            const refusal = stopFailure(reason)?.refusal;
            const late = await refusal?.late?.catch(() => undefined);
            result = { state: 'pending', reason: 'Alert admission read failed: ' + reason.slice(0, 350),
                deadline: Math.max(Date.parse(refusal?.deadline ?? '') || 0, Date.parse(late ?? '') || 0) };
        }
        return () => {
            if (!current()) return false;
            if (result.state !== 'pending' && job.automaticStatus) {
                const cards = board?.items.filter(i => i.repository === repository && i.number === binding.issue);
                const card = cards?.length === 1 ? cards[0] : undefined;
                if (card?.state?.toLowerCase() !== 'open' || !implementationLane(store, job, card.status))
                    result = { state: 'pending', reason: 'The live issue card or current automatic pickup rule no longer permits this writer.' };
            }
            if (result.state === 'open') {
                delete job.dependabotWriterWait; // The ordinary bind/start transaction persists this accepted reopen.
                return true;
            }
            const now = store.clock.now();
            const decision: Decision = result.state === 'fixed' && result.fixedAt !== null && Date.parse(result.fixedAt) > now.getTime()
                ? { state: 'pending', reason: 'The reported fix time is later than this observation. Waiting for a fresh alert read.' }
                : result;
            store.transaction(() => {
                stampAlertAdmissionOnlyClaim(store, job, claim, binding, decision.state, now);
                const fixed = decision.state === 'fixed';
                if (fixed && !fixedWriterHandoff(store, job))
                    job.dependabotWriterObservation = { ...binding, state: 'fixed', observedAt: now.toISOString(), fixedAt: decision.fixedAt };
                const reason = fixed ? 'GitHub reports the exact alert fixed. Waiting for verified closeout.' : decision.reason;
                job.dependabotWriterWait = { reason, fixedHandoff: fixed || fixedWriterHandoff(store, job),
                    nextCheckAt: new Date(Math.max(now.getTime() + ATTEMPT_DELAYS_MS.at(-1)!, fixed ? 0 : decision.deadline ?? 0)).toISOString() };
            });
            return false;
        };
    }));
}
