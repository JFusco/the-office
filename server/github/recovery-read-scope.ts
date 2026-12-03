import { AsyncLocalStorage } from 'node:async_hooks';
import type { WorkClaim } from '../../src/contracts/work';
import { currentAssignment } from '../workers/assignment-context';
import type { PollTrace } from '../scheduling/poll-timings';
import { currentGitHubProject, currentGitHubSource, gitHubSourcePinned } from './call-scope';
import type { CallCounts } from './call-outcome';
import type { PollOutcome, ReadVerdict, RecoveryReadEvidence, RecoveryReadGap, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit } from './recovery-read-evidence';
import type { RecoveryReadPurpose } from './recovery-read-report';

interface Pass {
    evidence: RecoveryReadEvidence;
    claim: WorkClaim;
    claimId: string;
    requestId: string;
    claimRunning: (claim: WorkClaim) => boolean;
    poll?: RecoveryReadPoll;
    active: boolean;
    gap?: RecoveryReadGap;
}
export interface RecoveryReadBinding { pass: Pass; visit?: RecoveryReadVisit }
interface List {
    pass: Pass;
    args: string[];
    endpoint: string;
    traversal?: RecoveryReadTraversal;
    metered?: true;
    acknowledgement?: 'receipt' | 'pre-spawn';
    completionAt?: number;
}
type Receipt = (at?: number, counts?: CallCounts, missingLedger?: boolean) => void;
let passes: AsyncLocalStorage<Pass> | undefined;
let lists: AsyncLocalStorage<List | undefined> | undefined;

function registerGap(pass: Pass) {
    if (!pass.active || pass.gap?.active) return;
    const gap = pass.gap ??= { active: false };
    pass.evidence.registerGap(gap);
}

function loss(pass: Pass, at?: number, poll = pass.active ? pass.poll : undefined) {
    registerGap(pass);
    try { pass.evidence.loss(poll, at); }
    catch { /* Observation cannot interrupt recovery. */ }
}

function observe<T>(pass: Pass, hook: () => T, at?: number): T | undefined {
    try { return hook(); }
    catch { loss(pass, at, pass.poll); }
}

function inScope(evidence: RecoveryReadEvidence) {
    return currentGitHubProject() === evidence.project && currentGitHubSource() === 'pr-observation' && !gitHubSourcePinned();
}

function current(pass: Pass, at?: number) {
    const { claim } = pass;
    return pass.active && currentAssignment()?.claim === claim && claim.id === pass.claimId && claim.status === 'running' &&
        claim.endedAt === '' && claim.stage === 'poll' && claim.work.kind === 'reconciliation' && claim.work.id === pass.requestId &&
        claim.work.projectId === pass.evidence.project && observe(pass, () => pass.claimRunning(claim), at) === true;
}

export function recordRecoveryReadSetupLoss(evidence: RecoveryReadEvidence) {
    if (!inScope(evidence)) return;
    try { evidence.loss(); }
    catch { /* Observation cannot interrupt recovery. */ }
}

export function startRecoveryReadPass(evidence: RecoveryReadEvidence, trace: PollTrace | undefined, claim: WorkClaim | undefined,
    claimRunning: Pass['claimRunning'], setupLost = false) {
    if (!inScope(evidence)) return;
    if (!trace?.requestId || trace.startedAt === null || !claim) {
        if (setupLost) recordRecoveryReadSetupLoss(evidence);
        return;
    }
    const pass: Pass = { evidence, claim, claimId: claim.id, requestId: trace.requestId, claimRunning, active: true };
    if (!current(pass)) return pass.gap ? pass : undefined;
    if (!setupLost) pass.poll = observe(pass, () => evidence.start(trace.startedAt!));
    if (pass.poll) pass.poll.onExpire = () => registerGap(pass);
    else loss(pass);
    return pass;
}

export function withRecoveryReadPass<T>(pass: Pass | undefined, work: () => Promise<T>): Promise<T> {
    if (!pass) return work();
    passes ??= new AsyncLocalStorage<Pass>();
    const close = () => {
        if (!pass.active) return;
        pass.active = false;
        const { poll, gap } = pass;
        if (poll) {
            delete poll.onExpire;
            observe(pass, () => pass.evidence.close(poll));
        }
        if (gap?.active) observe(pass, () => pass.evidence.closeGap(gap));
    };
    try { return passes.run(pass, work).finally(close); }
    catch (error) { close(); throw error; }
}

export function finishRecoveryReadPoll(pass: Pass | undefined, trace: PollTrace | undefined, outcome: PollOutcome) {
    if (!pass?.poll || trace?.endedAt === null || trace?.endedAt === undefined) return;
    observe(pass, () => pass.evidence.finish(pass.poll!, trace.endedAt!, outcome));
}

export function beginRecoveryReadVisit(): RecoveryReadBinding | undefined {
    const pass = passes?.getStore();
    if (!pass || !inScope(pass.evidence)) return;
    const visit = current(pass) && pass.poll ? observe(pass, () => pass.evidence.visit(pass.poll!)) : undefined;
    if (!visit) loss(pass);
    return { pass, visit };
}

export function beginRecoveryReadList(binding: RecoveryReadBinding, purpose: RecoveryReadPurpose, project: string, args: string[]): List | undefined {
    const { pass, visit } = binding;
    if (project !== pass.evidence.project || !inScope(pass.evidence)) return;
    if (passes?.getStore() !== pass) { loss(pass); return; }
    const traversal = visit && current(pass) ? observe(pass, () => pass.evidence.traversal(visit, purpose)) : undefined;
    if (!traversal) loss(pass);
    return { pass, args, endpoint: args[1]!, traversal };
}

export function withRecoveryReadList<T>(list: List | undefined, work: () => T): T {
    if (!list && !lists?.getStore()) return work();
    lists ??= new AsyncLocalStorage<List | undefined>();
    return lists.run(list, work);
}

function invalidate(list: List) {
    list.acknowledgement = undefined;
    const { traversal } = list;
    if (traversal) {
        // Keep the settlement time while dropping counts that no longer have attribution.
        if (traversal.physical) delete traversal.physical.counts;
        delete traversal.logical;
    }
    loss(list.pass, list.completionAt);
}

export function recordRecoveryReadVerdict(list: List | undefined, verdict: ReadVerdict) {
    if (!list) return;
    const { pass, traversal, acknowledgement } = list;
    if (!inScope(pass.evidence)) return;
    if (!traversal || !current(pass, list.completionAt) || !acknowledgement || (acknowledgement === 'pre-spawn' && verdict !== 'failed')) {
        invalidate(list);
        return;
    }
    try { pass.evidence.logical(traversal, verdict); }
    catch { invalidate(list); }
}

function matchingList(evidence: RecoveryReadEvidence, args: string[], readOnly: boolean | undefined) {
    const list = lists?.getStore();
    if (list?.pass.evidence === evidence && inScope(evidence) && list.args === args && readOnly === true &&
        args.length === 4 && args[0] === 'api' && args[1] === list.endpoint && args[2] === '--paginate' && args[3] === '--slurp') return list;
}

function lossReceipt(list: List, primary = true): Receipt {
    loss(list.pass);
    return at => {
        if (primary) list.completionAt = at;
        loss(list.pass, at);
    };
}

/** Preserve the legacy receipt when optional capture setup throws before dispatch. */
export function recoveryReadMeterLoss(evidence: RecoveryReadEvidence, args: string[], readOnly: boolean | undefined) {
    const list = matchingList(evidence, args, readOnly);
    if (!list) return;
    list.metered = true;
    return lossReceipt(list);
}

/** Called before spawning, then receives the exact legacy ledger receipt once the raw runner settles. */
export function recoveryReadMeter(evidence: RecoveryReadEvidence, args: string[], readOnly: boolean | undefined): Receipt | undefined {
    const list = matchingList(evidence, args, readOnly);
    if (!list) return;
    const { pass, traversal } = list;
    if (list.metered) return lossReceipt(list, false);
    list.metered = true;
    if (!traversal || !current(pass)) return lossReceipt(list);
    return (at, counts, missingLedger) => {
        list.completionAt = at;
        if (missingLedger || !current(pass)) { loss(pass, at); return; }
        try {
            if (evidence.physical(traversal, at, counts)) list.acknowledgement = counts ? 'receipt' : 'pre-spawn';
        } catch { invalidate(list); }
    };
}
