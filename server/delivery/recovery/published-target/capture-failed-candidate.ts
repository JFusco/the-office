import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../../store/readback-evidence';
import { sanitize } from '../../../office/security';
import { DATA, LOCAL_BINDINGS, ROOT } from '../../../office/config';
import { releaseIdentity } from '../../../office/release-identity';
import { permittedWriterRoute } from '../../../workers/writer-route-config';
import { currentAssignment } from '../../../workers/assignment-context';
import { checkoutReader } from '../superseded-base/checkout';
import { inspectClaimWriter } from '../retained-candidate/writer';
import { inspectRetainedEffects } from '../retained-candidate/effects';
import { failedWriterOwnership } from './advance-subject';
import { sealedHistory, sealedRefresh } from './history';
import { stableStopDetail } from './failure-receipt';
import { refreshRequirements, refreshStatus } from '../stale-draft/stage';
import { stopRefresh } from '../stale-draft/claim';
import type { Store } from '../../../store/store';
import { workKey, type TicketJob } from '../../../../src/shared';
import type { Execute } from '../../publication/original-git';

/** Retain authority at the developer invocation, before a rejection can race with its replacement. */
export function publishedWriterInvocation(store: Store, job: TicketJob) {
    const episode = job.publishedTargets?.at(-1), saved = job.staleDraftRefresh, claim = currentAssignment()?.claim;
    if (!episode || !saved || job.stage !== 'update-base' || !claim || saved.writerClaim !== claim.id) return;
    const route = LOCAL_BINDINGS.delivery?.writerRoutes?.find(r => r.job === job.id);
    if (!permittedWriterRoute(route) || route.stage !== 'update-base' || route.pr !== undefined || route.acceptedHead !== undefined ||
        route.project !== store.project.id || route.repository !== store.project.repository || route.ticket !== job.key ||
        episode.input.job !== route.job || episode.input.pr !== job.pr || saved.input.head !== episode.input.baseline ||
        saved.input.target !== episode.input.target || claim.work.kind !== 'delivery' || claim.work.id !== route.job ||
        claim.work.projectId !== route.project || claim.stage !== route.stage || claim.lane !== 'delivery') return;
    const previousWorkers = new Set(store.state.workLog?.map(w => w.id));
    const original = digest(job);
    const running = () => {
        const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND work_key=? AND status='running'").get(claim.id, workKey(claim.work));
        return typeof row?.body === 'string' && isDeepStrictEqual(JSON.parse(row.body), claim);
    };
    const owns = () => store.state.coordination?.jobs?.find(j => j.id === job.id) === job &&
        job.publishedTargets?.at(-1) === episode && job.staleDraftRefresh === saved && !episode.supersededAt &&
        !saved.failure && !saved.writerStep && !saved.integrated && !saved.reviewClaim && !saved.completedAt &&
        job.stage === 'update-base' && job.status === refreshStatus(job) && saved.writerClaim === claim.id &&
        currentAssignment()?.claim.id === claim.id && claim.work.kind === 'delivery' && claim.work.projectId === store.project.id &&
        claim.work.id === job.id && claim.lane === 'delivery' && claim.stage === 'update-base' && claim.status === 'running' &&
        running();
    return { store, job, saved, episode, claim, original, previousWorkers, owns };
}
type Invocation = NonNullable<ReturnType<typeof publishedWriterInvocation>>;

function evidence(call: Invocation, error: unknown, head: string) {
    const { store, job, saved, episode, claim } = call;
    if (!call.owns() || episode.failedCandidate || digest(job) !== call.original ||
        saved.input.head !== episode.input.baseline || saved.input.target !== episode.input.target ||
        job.head !== episode.input.baseline || head === episode.input.published ||
        saved.requirements !== refreshRequirements(store, job) || saved.history !== digest(job.steps) ||
        !isDeepStrictEqual(saved.originalStop, job.stop) || !isDeepStrictEqual(saved.card.route, job.stoppedCard?.route))
        throw new Error('Original writer grant changed.');
    const live = releaseIdentity({root: ROOT, dataRoot: DATA, loadedHash: saved.loadedHash});
    if (live.status !== 'verified' || live.commit !== saved.input.release) throw new Error('The writer release changed.');
    sealedHistory(store, job);
    sealedRefresh(store, job, saved, job.steps.length);
    const writer = inspectClaimWriter(store, job, 'update-base', claim);
    if (!writer.native || call.previousWorkers.has(writer.info.id) || !['failed','interrupted'].includes(writer.info.status) ||
        writer.failure !== sanitize(String(error))) throw new Error('The original bound writer failure is unavailable.');
    failedWriterOwnership(store, job, writer.info.id, episode.input.revision);
    return { native: writer.native, snapshot: digest([writer.fingerprint, inspectRetainedEffects(store, job, head), live]) };
}

/** A private checkout can prove a failed writer's final head only while its original claim still owns the failure. */
export async function captureFailedCandidate(call: Invocation, error: unknown, execute: Execute) {
    const { store, job, episode } = call;
    const ordinary = () => {
        if (!call.owns()) return false;
        stopRefresh(job, error, store.clock.now().toISOString());
        return true;
    };
    try {
        if (!call.owns()) return ordinary;
        const checkout = checkoutReader(store.project, job, execute);
        const identity = await checkout.identity();
        if (!identity) return ordinary;
        const before = evidence(call, error, identity.head);
        if (!await checkout.clean(identity.head)) return ordinary;
        const merge = await checkout.parents(identity.head, episode.input.baseline);
        if (merge?.target !== episode.input.target || !isDeepStrictEqual(identity, await checkout.identity()) ||
            !await checkout.clean(identity.head)) return ordinary;
        return () => {
            if (!call.owns()) return false;
            try {
                const after = evidence(call, error, identity.head);
                if (!isDeepStrictEqual(before, after)) return ordinary();
                const at = store.clock.now().toISOString();
                const record = { job: job.id, episode: episode.id, retained: identity.head, at,
                    detailDigest: digest(stableStopDetail(String(error).slice(0, 1500))), native: after.native };
                const receipt = { ...record, seal: digest(record) };
                stopRefresh(job, error, at);
                episode.failedCandidate = receipt;
                return true;
            } catch { return ordinary(); }
        };
    } catch { return ordinary; }
}
