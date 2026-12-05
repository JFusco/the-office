import { localVendorReadback } from '../maintenance/vendor-readback-action';
import type { RecoveryReadEvidence } from '../github/recovery-read-evidence';
import type { MergeNoticeEvidence } from '../conversations/merge-notice-evidence';
import type { PollTimings, PollTrace } from './poll-timings';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { type DependencyStores } from '../delivery/pipeline/dependencies';
import { IntakeResult } from './read-retries';
import type { SessionBridge } from '../workers/session-bridge';
import type { Store } from '../store/store';
import type { Engine } from './engine';
import { command } from '../workers/process';
import { scheduledAuthority } from '../triage/work-authority';
import { hasBackgroundAuthority, initializeTriage } from '../triage/settings';
import { savePickup } from '../delivery/intake/pickup';
import { BrainFollowup } from '../maintenance/brain/brain-followup';
import type { AssignedIssue, Coordination, PickupPolicy } from '../../src/shared';
import type { ProjectPolicy } from '../office/project-policy';
import { requestWork, preparePR, updateCandidateBase, recheckCandidate, recheckPR, recheck, deferNonReady } from './operator-commands';
import { readAssignments, readGoneTickets, poll } from './assignment-poll';
import { tick } from './coordination-tick';
import { pump } from './coordination-pump';
import { withGitHubSource } from '../github/call-scope';
import type { QuotaCheck } from '../github/quota-hold';
import { resumeRepairedMaintenance, queueCheckpointRetry, readBackCheckpoint, retryCheckpoint } from '../maintenance/checkpoint-retry';
export function coordination(): Coordination { return { enabled: false, activatedAt: '', lastTickAt: '', nextDueAt: '', checkpoints: [], listener: { lastCheckedAt: '', nextCheckAt: '', error: '', assigned: [], reviews: [] } }; }
export function localDay(now: Date) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now); }
export function dueAt(day: string, hour: number) {
    const offset = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', timeZoneName: 'longOffset' }).formatToParts(new Date(`${day}T12:00:00Z`)).find(p => p.type === 'timeZoneName')!.value.replace('GMT', '');
    return new Date(`${day}T${String(hour).padStart(2, '0')}:00:00${offset}`).toISOString();
}
export function checkpointWindow(checkpoint: ProjectPolicy['checkpoint'], now: Date, activatedAt: string) {
    const day = localDay(now), base = new Date(`${day}T12:00:00Z`);
    let due: {
        date: string;
        at: string;
    } | undefined, next = '';
    for (let d = -7; d <= 7; d++) {
        const date = new Date(base);
        date.setUTCDate(date.getUTCDate() + d);
        if (!checkpoint.weekends && [0, 6].includes(date.getUTCDay()))
            continue;
        const dateKey = date.toISOString().slice(0, 10), at = dueAt(dateKey, checkpoint.hour);
        if (at < activatedAt)
            continue;
        if (Date.parse(at) <= now.getTime())
            due = { date: dateKey, at };
        else if (!next)
            next = at;
    }
    return { due, next };
}
export const ReviewResult = IntakeResult;
export class Coordinator {
    /** Bound by Offices to the service-wide deployment fence. */
    deploymentFenced: () => boolean = () => true;
    polling = false;
    sessionBridge?: SessionBridge;
    dependencyStores: () => DependencyStores = () => new Map([[this.store.project.id, this.store]]);
    get pickup(): PickupPolicy { return this.state.pickup ?? { enabled: true, status: defaultPickupStatus(this.store.project) }; }
    configurePickup(input: unknown) { void this.state; savePickup(this.store, input); }
    requestWork(key: string, binding?: import('../../src/contracts/features').FeatureBinding) { return requestWork.call(this, key, binding); }
    enqueue(issue: AssignedIssue, workRequested?: 'automatic' | 'manual') {
        this.state.listener.reviews.push({ id: crypto.randomUUID(), key: issue.key, summary: issue.summary, url: issue.url, queuedAt: new Date().toISOString(), startedAt: '', endedAt: '', status: 'queued', detail: workRequested ? 'Queued for ownership check before team delivery.' : 'Waiting for Morgan to investigate.', owner: '', workRequested });
        this.store.emit('assignment-arrived', `${this.store.project.name} · ${issue.key}: ${workRequested ? 'work queued' : "assigned to Joe; queued for Morgan\'s report"}.`, 'pm', issue.key);
    }
    constructor(public store: Store, public engine: Engine, readonly execute: typeof command = command, readonly pollTimings?: PollTimings, readonly mergeNoticeEvidence?: MergeNoticeEvidence,
        readonly recoveryReadEvidence?: RecoveryReadEvidence) { void this.state; }
    get state() { const c = this.store.state.coordination ??= coordination(); c.jobs ??= []; return c; }
    initializeTriage() {
        initializeTriage(this.store.project, this.state);
        if (this.state.triage?.enabled) this.activate(this.store.clock.now(), true);
        this.store.save();
    }
    activate(now = new Date(), runtimeOnly = false) {
        const c = this.state;
        const alreadyEnabled = c.enabled;
        if (c.backgroundActivatedAt === undefined) c.backgroundActivatedAt = alreadyEnabled ? c.activatedAt : null;
        if (!runtimeOnly && c.backgroundActivatedAt === null) c.backgroundActivatedAt = now.toISOString();
        if (alreadyEnabled) {
            if (!runtimeOnly) this.store.save();
            return;
        }
        c.enabled = true;
        c.activatedAt = now.toISOString();
        c.listener.nextCheckAt = '';
        this.store.emit('coordination-enabled', 'The one-minute assignment listener is enabled.', 'pm');
    }
    preparePR(key: string) { return preparePR.call(this, key); }
    updateCandidateBase(key: string) { return updateCandidateBase.call(this, key); }
    recheckCandidate(key: string) { return recheckCandidate.call(this, key); }
    recheckPR(key: string, head?: string, attestation?: unknown) { return recheckPR.call(this, key, head, attestation); }
    recheck(key: string) { return recheck.call(this, key); }
    async deferNonReady(key: string) { return deferNonReady.call(this, key); }
    /** `check` is the background poll's quota check; dispatch-time callers read without one. */
    async readAssignments(check?: QuotaCheck, trace?: PollTrace, pollInventory = false): Promise<AssignedIssue[]>  { return withGitHubSource('assignments', () => readAssignments.call(this, check, trace, pollInventory), { project: this.store.project.id }); }
    async readGoneTickets(keys: string[]): Promise<Set<string>> { return readGoneTickets.call(this, keys); }
    async poll(now = new Date(), trace?: PollTrace) { return withGitHubSource('assignments', () => poll.call(this, now, trace), { project: this.store.project.id }); }
    async tick(now = new Date()) { return tick.call(this, now); }
    async resumeRepairedMaintenance(now = new Date()) { return resumeRepairedMaintenance.call(this, now); }
    queueCheckpointRetry(checkpoint: import('../../src/shared').DailyCheckpoint, original: import('../../src/shared').MaintenanceRun, gate: { retryAfter?: string | null }, now = new Date()) { return queueCheckpointRetry.call(this, checkpoint, original, gate, now); }
    async readBackCheckpoint(id: string) { return readBackCheckpoint.call(this, id); }
    async retryCheckpoint(id: string, nativeReadback = true) { return retryCheckpoint.call(this, id, nativeReadback); }
    maintenanceRecovery() { return this.store.state.maintenance?.runs.find(r => !localVendorReadback(this.store.state, r, true) && !r.retirement && ['blocked', 'interrupted'].includes(r.status) && r.readbackRetry && !r.readbackRetry.exhausted && (!r.readbackRetry.nextAt || Date.parse(r.readbackRetry.nextAt) <= Date.now())); }
    hasQueued() {
        const state = this.state, snapshot = this.store.state;
        if (!state.enabled) return false;
        const authorized = (kind: string, id: string) => scheduledAuthority(state, kind, id, snapshot);
        return state.listener.reviews.some(row => row.status === 'queued' && authorized('intake', row.id)) ||
            !!state.jobs?.some(job => job.status === 'queued' && !job.dependsOnPR && authorized('delivery', job.id)) ||
            !!state.notices?.entries.some(notice => notice.status === 'queued' && authorized('notice', notice.id)) ||
            hasBackgroundAuthority(state) && (
                !!this.maintenanceRecovery() || !!new BrainFollowup(this.store, this.engine, this.execute).pending() ||
                state.checkpoints.some(row => row.status === 'queued' && (!row.retryAt || Date.parse(row.retryAt) <= Date.now())) ||
                this.store.project.provider === 'github' && !!state.time?.enabled && !!state.time.githubField &&
                    state.time.entries.some(entry => entry.status === 'pending'));
    }
    async pump(selection?: string | { kind: 'delivery' | 'intake' | 'notice' | 'checkpoint' | 'followup' | 'recovery'; id: string }) { return withGitHubSource('pump', () => pump.call(this, selection), { project: this.store.project.id }); }
}
