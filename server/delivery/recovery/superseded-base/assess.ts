import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { digest } from '../../../store/readback-evidence';
import { latestWriterRun } from '../../attempts/restart-writer';
import { isSha, type Execute } from '../../publication/original-git';
import { publishedStep } from '../../publication/published-step';
import { retainedEffects } from '../retained-candidate/effects';
import { checkoutReader } from './checkout';
import { adoptionTarget, allowances, savedStop } from './disposition';
import { historicalChecks } from './historical-checks';
import { canonicalProvider, registeredPull } from './provider-proof';
import { inspectionReads } from './provider-transport';
import { retainedWriter, type RetainedWriter } from './retained-writer';

const input = z.object({ job: z.string().uuid(), worker: z.string().uuid() }).strict();
const stable = <T>(first: T, next: T): T | null => isDeepStrictEqual(first, next) ? first : null;

function historicalIdentity(store: Store, job: TicketJob, worker: NonNullable<ReturnType<typeof latestWriterRun>>) {
    const { repairRelease: _grant, writerRestarts: _restarts, ...history } = job;
    return digest([store.project, history, worker]);
}

function subjectState(store: Store, job: TicketJob) {
    const keyRequests = store.state.coordination?.requests?.filter(request => request.key === job.key) ?? [];
    const requestIds = new Set(keyRequests.map(request => request.id));
    const workers = store.state.workLog?.filter(worker => worker.requestId === job.id) ?? [];
    const claims = store.activeClaims().filter(claim => claim.work.projectId === store.project.id &&
        (claim.work.kind === 'delivery' && claim.work.id === job.id ||
            claim.work.kind === 'reconciliation' && requestIds.has(claim.work.id)));
    const effects = retainedEffects(store, job, job.head);
    const fingerprint = digest([workers, keyRequests, claims, effects, store.state.paused, store.state.draining]);
    return {
        fingerprint,
        active: claims.length > 0 || workers.some(work => work.status === 'running' || work.status === 'stopping') ||
            keyRequests.some(request => request.status === 'queued' || request.status === 'working'),
        unsettled: effects.filter(effect => ['prepared', 'dispatching', 'uncertain'].includes(effect.status)).length,
    };
}

/** Read the original episode twice without giving it any new authority. */
export async function inspectSupersededBase(store: Store, key: unknown, value: unknown, execute: Execute) {
    const packet = input.safeParse(value);
    if (store.project.provider !== 'github' || typeof key !== 'string' || !/^GH-[1-9]\d*$/.test(key) ||
        !Number.isSafeInteger(Number(key.slice(3))) || !packet.success) return { kind: 'invalid-request' } as const;
    const jobs = () => store.state.coordination?.jobs?.filter(row => row.key === key && row.status !== 'cancelled') ?? [];
    const [job, duplicate] = jobs();
    const worker = job && latestWriterRun(store, job);
    if (!job || duplicate || job.id !== packet.data.job || !['blocked', 'interrupted'].includes(job.status) ||
        job.stage !== 'update-base' || !Number.isSafeInteger(job.pr) || job.pr <= 0 ||
        !worker || worker.id !== packet.data.worker || worker.role !== 'developer' || worker.lane !== 'delivery' || worker.ticket !== key) return { kind: 'invalid-subject' } as const;

    try {
        const identity = historicalIdentity(store, job, worker);
        const authority = digest([job.repairRelease, job.writerRestarts]);
        const before = subjectState(store, job);
        const published = registeredPull(store.project.repository, job)
            ? job.steps.slice().reverse().find(step =>
                isSha(step.result.commit) && publishedStep(job, step, step.result.commit))?.result.commit ?? null
            : null;
        const stop = savedStop(job);
        const budget = allowances(store, job, worker);
        const git = checkoutReader(store.project, job, execute);
        const evidence = () => {
            const { transport, writer } = retainedWriter(store, job, worker, published);
            return { transport, writer, checks: historicalChecks(store, job, worker, writer?.accepted ? writer : null) };
        };
        async function localObjects(head: string | undefined, writer: RetainedWriter | null) {
            const candidate = writer?.result?.commit;
            const parents = candidate && head === candidate && writer?.accepted
                ? await git.parents(candidate, writer.accepted) : null;
            const errorObject = head && stop.object ? await git.object(stop.object) : null;
            return { parents, errorObject };
        }
        async function local() {
            const identity = await git.identity();
            const history = evidence();
            return { identity, history, ...await localObjects(identity?.head, history.writer) };
        }
        const firstLocal = await local();
        const read = firstLocal.identity ? await inspectionReads(execute, store.project.repo) : null;
        const provider = read && firstLocal.identity ? canonicalProvider(store, job, firstLocal.identity.repository, read) : null;
        const first = provider ? await provider.readPass() : null;
        const firstTip = first?.tip ?? null;
        const targetRelationship = await provider?.compare('checkedTarget', firstLocal.parents?.target, firstTip) ?? 'indeterminate';
        const errorRelationship = stop.object ? await provider?.compare('stopObject', stop.object, firstTip) ?? 'indeterminate' : null;
        const localTip = firstTip ? await git.object(firstTip) : null;

        const secondLocal = await local();
        const bound = firstLocal.identity !== null && isDeepStrictEqual(firstLocal.identity, secondLocal.identity);
        const next = bound && provider ? await provider.readPass() : null;
        const tip = next ? stable(firstTip, next.tip) : null;
        const rereadTip = tip ? await git.object(tip) : null;
        const finalObjects = await localObjects(bound ? secondLocal.identity?.head : undefined, secondLocal.history.writer);
        const finalIdentity = bound ? await git.identity() : null;
        const binding = bound && isDeepStrictEqual(firstLocal.identity, finalIdentity);
        // Only evidence with the same sealed identity is combined with the live snapshots.
        const finalHistory = evidence();
        const transport = stable(firstLocal.history.transport, stable(secondLocal.history.transport, finalHistory.transport));
        const writer = stable(firstLocal.history.writer, stable(secondLocal.history.writer, finalHistory.writer));
        const checks = stable(firstLocal.history.checks, stable(secondLocal.history.checks, finalHistory.checks));
        const parents = binding && writer ? stable(firstLocal.parents, stable(secondLocal.parents, finalObjects.parents)) : null;
        const errorObject = stable(firstLocal.errorObject, stable(secondLocal.errorObject, finalObjects.errorObject));
        const currentJobs = jobs();
        if (currentJobs.length !== 1 || currentJobs[0] !== job || latestWriterRun(store, job) !== worker ||
            historicalIdentity(store, job, worker) !== identity) return { kind: 'subject-changed' } as const;
        const workChanged = subjectState(store, job).fingerprint !== before.fingerprint;
        const authorityChanged = digest([job.repairRelease, job.writerRestarts]) !== authority;

        const currentTip = binding ? tip : null;
        const source = binding && first && next ? stable(first.source, next.source) : null;
        const firstPR = binding ? first?.remotePR : null;
        const nextPR = binding ? next?.remotePR : null;
        const remotePR = firstPR && nextPR ? {
            head: stable(firstPR.fields.head, nextPR.fields.head),
            base: stable(firstPR.fields.base, nextPR.fields.base),
            state: stable(firstPR.fields.state, nextPR.fields.state),
            draft: stable(firstPR.fields.draft, nextPR.fields.draft),
            sourceBound: firstPR.fields.sourceBound && nextPR.fields.sourceBound,
            targetBound: firstPR.fields.targetBound && nextPR.fields.targetBound,
        } : null;
        const snapshotConflict = firstPR && nextPR && remotePR?.head && remotePR.base
            ? stable(firstPR.snapshotConflict, nextPR.snapshotConflict) : null;
        const link = binding && first && next ? stable(first.link, next.link) : null;
        const refChanged = !!(binding && first && next && ((first.source && next.source && first.source !== next.source) ||
            (first.tip && next.tip && first.tip !== next.tip)));
        const ownership = !binding || !first?.owner || !next?.owner ? 'unavailable'
            : first.owner === 'changed' || next.owner === 'changed' ? 'changed' : 'matching';
        const publishedReadback = !published || !source || !remotePR?.head || !remotePR.sourceBound
            ? 'unavailable'
            : source === published && remotePR.head === published ? 'matching' : 'changed';
        const currentConflict = source && currentTip && remotePR?.sourceBound && remotePR.targetBound && remotePR.state === 'open' &&
            remotePR.head === source && remotePR.base === currentTip ? snapshotConflict : null;
        const fence = adoptionTarget(store, job, worker, writer?.result?.commit);
        return {
            kind: 'stopped-base-assessment',
            project: store.project.id, key, job: job.id, worker: worker.id, accepted: writer?.accepted ?? null, published,
            subjectChanged: workChanged || authorityChanged,
            stop: {
                kind: stop.kind, at: stop.at, attributionRefused: stop.attributionRefused,
                uncertainEffect: stop.kind === 'uncertain-effect' ? true : workChanged ? null : before.unsettled > 0,
                object: stop.object ? {
                    sha: stop.object, local: binding ? errorObject ?? 'unavailable' : 'unavailable',
                    targetRelationship: currentTip ? errorRelationship : 'indeterminate',
                } : null,
            },
            historical: {
                transport: transport ? 'completed' : 'unavailable',
                transportGap: transport ? null : 'original-completion-unavailable',
                outcome: transport?.outcome ?? null,
                inputEvidence: writer?.inputEvidence ?? 'unavailable',
                merge: parents ? {
                    head: writer!.result!.commit, acceptedParent: parents.accepted, targetParent: parents.target,
                    checks: { level: checks?.level ?? 'unavailable', count: checks?.count ?? 0 },
                } : null,
            },
            checkoutBound: binding,
            provider: {
                refChanged, source, link, ownership, publishedReadback, gaps: provider?.gaps ?? {},
                pr: remotePR ? {
                    number: job.pr, head: remotePR.head, base: remotePR.base, state: remotePR.state, draft: remotePR.draft,
                    sourceBound: remotePR.sourceBound, targetBound: remotePR.targetBound,
                    snapshotConflict, currentConflict,
                } : null,
            },
            target: {
                tip: currentTip, local: currentTip ? stable(localTip, rereadTip) ?? 'unavailable' : 'unavailable',
                relationship: parents && currentTip ? targetRelationship : 'indeterminate',
                checks: 'requires-current-target-checks',
            },
            adoption: fence ? { target: fence, state: !currentTip ? 'unavailable' : currentTip === fence ? 'unchanged-target' : 'superseded-target' } : null,
            allowance: authorityChanged ? {
                ...budget, writerRestart: { ...budget.writerRestart, recorded: null, release: 'unavailable' },
            } : budget,
            activeWork: workChanged ? null : before.active,
            unsettledEffects: workChanged ? null : before.unsettled,
        } as const;
    } catch {
        return { kind: 'evidence-unavailable' } as const;
    }
}
