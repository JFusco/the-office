import type { QuotaRoute } from './routes';
import type { TicketJob } from '../../../src/shared';
import { harnessDelivers } from '../../delivery/harness/scope';
import { LOCAL_BINDINGS } from '../../office/config';
import type { Store } from '../../store/store';
import { originalWriterStage } from '../writer-route-config';
import { CommandFailure } from '../process';
import { QuotaObservations } from './observations';
import { currentSubscription, type Subscription } from './account';
import type { QuotaObservation } from './refusal';

/** Only these jobs have ordinary confined-writer acceptance and publication contracts. */
export function quotaSetting(store: Store, job: TicketJob | undefined) {
    if (!job || originalWriterStage(job.id,job.stage) || store.project.provider !== 'github' || !harnessDelivers(store,job) || job.staleDraftRefresh ||
        job.publishedTargets?.length || job.stoppedBaseUpdate || job.repairCycle || job.parked || job.mergeAttempt ||
        Object.values(job.releaseMarkerReturns ?? {}).some(r => r.status === 'pending') ||
        (job.stage === 'implement' ? job.pr : job.stage !== 'update-base' || !job.pr)) return;
    return LOCAL_BINDINGS.delivery?.quotaRoutes?.find(r => r.stage === job.stage);
}

export function quotaRoute(store: Store, jobId: string | undefined, observation: QuotaObservation): QuotaRoute | undefined {
    const job = store.state.coordination?.jobs?.find(j => j.id === jobId);
    const setting = quotaSetting(store,job);
    if (!job || !setting) return;
    const previous = (store.state.workLog ?? []).filter(w => w.requestId === job.id && w.stage === 'github-' + job.stage &&
        ['failed','interrupted'].includes(w.status) && w.failure?.dispatched !== false && !job.steps.some(step => step.workerId === w.id));
    if (previous.some(w => !w.quotaRefusal?.replaySafe || w.quotaRefusal.worker !== w.id || w.quotaRefusal.project !== store.project.id || !job.writerRestarts?.some(r => r.workId === w.id &&
        r.stage === job.stage && r.accepted === (job.head || job.candidateBase)))) return;
    return {...setting,kind:'quota',project:store.project.id,repository:store.project.repository,ticket:job.key,job:job.id,
        ...(job.pr ? {pr:job.pr,acceptedHead:job.head} : {}),observation};
}

export class QuotaWait extends CommandFailure {
    constructor(readonly observation: QuotaObservation, readonly reason: string, readonly checkAt = observation.until, readonly unavailable = false) {
        super('Claude account usage limit. ' + reason + ' Next check ' + checkAt + '.', 'provider-limit', false);
        this.retryAt = checkAt;
    }
}

/** Shared across Office runtimes. The database survives release/restart; the login hint is short-lived. */
export class QuotaRouting {
    private last?: {login: Subscription; checkedAt: number};
    private refreshing?: Promise<void>;
    private checkedAt = -Infinity;
    constructor(readonly observations: QuotaObservations, readonly identify = currentSubscription) {}
    async account(execute: Parameters<typeof currentSubscription>[0], cwd: string, now: Date) {
        const login = await this.identify(execute,cwd);
        this.checkedAt = now.getTime();
        this.last = login && {login,checkedAt:now.getTime()};
        return login;
    }
    isCurrent(login: Subscription) {
        return this.last?.login.key === login.key && login.current?.() !== false && this.last.login.current?.() !== false;
    }
    refresh(execute: Parameters<typeof currentSubscription>[0], cwd: string, now: Date) {
        if (this.refreshing) return this.refreshing;
        if ((now.getTime() - this.checkedAt < 30000 && this.last?.login.current?.() !== false) || !this.observations.anyActive(now)) return;
        this.refreshing = this.account(execute,cwd,now).then(() => {}).finally(() => { this.refreshing = undefined; });
        return this.refreshing;
    }
    wait(store: Store, job: TicketJob, now: Date) {
        const nativeDraft = job.stage === 'draft' && !harnessDelivers(store,job);
        if (job.status !== 'queued' || (!nativeDraft && !['implement','update-base','scope-repair'].includes(job.stage)) ||
            LOCAL_BINDINGS.delivery?.writerRoutes?.some(r => r.job === job.id && r.stage === job.stage)) return;
        if (!this.last || this.last.login.current?.() === false) return;
        const hold = this.observations.active(this.last.login.key,now);
        if (!hold) return;
        const prior = job.accountQuotaWait;
        const unavailable = prior?.unavailable && prior.worker === hold.worker && prior.stage === job.stage && Date.parse(prior.until) > now.getTime();
        if (!unavailable && quotaRoute(store,job.id,hold)) return;
        return {state:'waiting' as const,writerQuotaWait:true as const,reason:unavailable ? prior.detail : 'Claude account usage limit. No qualified Codex route for this stage.',
            owner:'Alex',nextCheckAt: new Date(Math.min(Date.parse(unavailable ? prior.until : hold.until),Math.max(now.getTime()+1000,this.last.checkedAt + 30000))).toISOString()};
    }
}
