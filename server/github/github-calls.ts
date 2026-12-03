import { MergeNoticeEvidence } from '../conversations/merge-notice-evidence';
import { PollTimings } from '../scheduling/poll-timings';
import { spawnCommand } from '../workers/spawn-command';
import { bindGitHubRunner, type Runner } from './call-scope';
import { CallLedger } from './call-ledger';
import { meteredRunner } from './metered-runner';
import { QuotaGovernor } from './quota-governor';
import { RecoveryReadEvidence } from './recovery-read-evidence';
import { RateLimitSamples } from './rate-limit-samples';
import { serviceAppPrincipals, type AppPrincipals } from './identity/app-readiness';

/**
 * One Office instance's GitHub call accounting: its metered runner over the raw executor, the rolling hour of
 * calls by source, the account's sampled rate limits and the quota governor that reads them. Memory only.
 */
export class GitHubCalls {
    private readonly timingByProject = new Map<string, PollTimings>();
    private readonly noticeByProject = new Map<string, MergeNoticeEvidence>();
    readonly ledger: CallLedger;
    readonly quota: RateLimitSamples;
    readonly governor: QuotaGovernor;
    readonly run: Runner;
    readonly recoveryReads?: RecoveryReadEvidence;
    /** `app` supplies an App principal's own credential for its probe and the App's memory-only readiness (`app-readiness.ts`). */
    constructor(raw: Runner = spawnCommand, private serviceInstanceId = '', now = () => Date.now(), private app: AppPrincipals = serviceAppPrincipals, recoveryReadProject?: string) {
        if (recoveryReadProject) this.recoveryReads = new RecoveryReadEvidence(recoveryReadProject, now);
        this.ledger = new CallLedger(now);
        // The sample goes through the runner, so its own call is counted under `quota`, as the principal it reads.
        this.quota = new RateLimitSamples((...call) => this.run(...call), now, undefined, principal => this.app.credential(principal));
        this.governor = new QuotaGovernor(this.quota, now);
        this.run = meteredRunner(raw, this.ledger, this.quota, this.governor, this.recoveryReads);
    }
    registerPollTimings(project: string, now: () => number) {
        const timings = new PollTimings(now, this.recoveryReads?.project === project);
        this.timingByProject.set(project, timings);
        return timings;
    }
    registerMergeNoticeEvidence(project: string, now: () => number) {
        const evidence = new MergeNoticeEvidence(now);
        this.noticeByProject.set(project, evidence);
        return evidence;
    }
    /** Service work (an HTTP request, the timers) with this runner bound for `command('gh', …)`. */
    bind<T>(work: () => T): T { return bindGitHubRunner(this.run, work); }
    /**
     * The `github` block of /api/health. Reads memory only: it never calls a provider. Existing totals and the
     * operator's quota fields are unchanged; `principals` and `app` add the App detail, apart from the operator's login.
     */
    report() {
        const ledger = this.ledger.report();
        const legacy = {
            serviceInstanceId: this.serviceInstanceId, ...ledger,
            pollTimings: Array.from(this.timingByProject, ([project, timings]) => ({ project, ...timings.report() })),
            mergeNoticeEvidence: Array.from(this.noticeByProject, ([project, evidence]) => ({ project, ...evidence.report() })),
            quota: this.quota.report(), app: this.app.readiness(),
        };
        const evidence = this.recoveryReads;
        if (!evidence) return legacy;
        try { return { ...legacy, recoveryReadAttribution: evidence.report(ledger) }; }
        catch { return { ...legacy, recoveryReadAttribution: { project: evidence.project, status: 'unavailable' as const } }; }
    }
}
