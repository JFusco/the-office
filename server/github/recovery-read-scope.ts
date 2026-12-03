import { AsyncLocalStorage } from 'node:async_hooks';
import type { WorkClaim } from '../../src/contracts/work';
import { currentAssignment } from '../workers/assignment-context';
import type { PollTrace } from '../scheduling/poll-timings';
import { currentGitHubProject, currentGitHubSource, gitHubSourcePinned } from './call-scope';
import type { CallCounts } from './call-outcome';
import type { PollOutcome, ReadVerdict, RecoveryReadEvidence, RecoveryReadPoll, RecoveryReadTraversal, RecoveryReadVisit } from './recovery-read-evidence';
import type { RecoveryReadPurpose } from './recovery-read-report';

interface Pass {
    evidence: RecoveryReadEvidence;
    claim: WorkClaim;
    claimId: string;
    requestId: string;
    poll?: RecoveryReadPoll;
    active: boolean;
    gap: boolean;
}
export interface RecoveryReadBinding { pass: Pass; visit?: RecoveryReadVisit }
interface List {
    pass: Pass;
    endpoint: string;
    traversal?: RecoveryReadTraversal;
    metered?: true;
}
let passes: AsyncLocalStorage<Pass> | undefined;
let lists: AsyncLocalStorage<List> | undefined;

function loss(pass: Pass, at?: number) {
    try {
        if (pass.active && !pass.gap) {
            pass.gap = true;
            pass.evidence.beginGap(pass.poll);
        }
        pass.evidence.loss(pass.poll, at);
    } catch { /* Observation cannot interrupt recovery. */ }
}

function observe<T>(pass: Pass, hook: () => T, at?: number): T | undefined {
    try { return hook(); }
    catch { loss(pass, at); }
}

function current(pass: Pass) {
    const { claim } = pass;
    return pass.active && currentAssignment()?.claim === claim && claim.id === pass.claimId && claim.status === 'running' &&
        claim.endedAt === '' && claim.stage === 'poll' && claim.work.kind === 'reconciliation' && claim.work.id === pass.requestId &&
        claim.work.projectId === pass.evidence.project && currentGitHubProject() === pass.evidence.project &&
        currentGitHubSource() === 'pr-observation' && !gitHubSourcePinned();
}

export function startRecoveryReadPass(evidence: RecoveryReadEvidence, trace: PollTrace | undefined, claim: WorkClaim | undefined) {
    if (!trace?.requestId || trace.startedAt === null || !claim) return;
    const pass: Pass = { evidence, claim, claimId: claim.id, requestId: trace.requestId, active: true, gap: false };
    if (!current(pass)) return;
    pass.poll = observe(pass, () => evidence.start(trace.startedAt!));
    if (!pass.poll) loss(pass);
    return pass;
}

export function withRecoveryReadPass<T>(pass: Pass | undefined, work: () => Promise<T>): Promise<T> {
    if (!pass) return work();
    passes ??= new AsyncLocalStorage<Pass>();
    const close = () => {
        if (pass.poll) observe(pass, () => pass.evidence.close(pass.poll!));
        pass.active = false;
        if (pass.gap) observe(pass, () => pass.evidence.endGap());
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
    if (!pass) return;
    if (!current(pass)) { loss(pass); return; }
    const visit = pass.poll && observe(pass, () => pass.evidence.visit(pass.poll!));
    if (!visit) loss(pass);
    return { pass, visit };
}

export function beginRecoveryReadList(binding: RecoveryReadBinding, purpose: RecoveryReadPurpose, endpoint: string): List | undefined {
    const { pass, visit } = binding;
    if (passes?.getStore() !== pass || !current(pass)) { loss(pass); return; }
    const traversal = visit && observe(pass, () => pass.evidence.traversal(visit, purpose));
    if (!traversal) loss(pass);
    return { pass, endpoint, traversal };
}

export function withRecoveryReadList<T>(list: List | undefined, work: () => T): T {
    if (!list) return work();
    lists ??= new AsyncLocalStorage<List>();
    return lists.run(list, work);
}

export function recordRecoveryReadVerdict(list: List | undefined, verdict: ReadVerdict) {
    if (list?.traversal) observe(list.pass, () => list.pass.evidence.logical(list.traversal!, verdict));
}

/** Called before spawning, then receives the exact legacy ledger receipt once the raw runner settles. */
export function recoveryReadMeter(evidence: RecoveryReadEvidence, args: string[], readOnly: boolean | undefined) {
    const list = lists?.getStore();
    if (!list || list.pass.evidence !== evidence || !current(list.pass) || readOnly !== true ||
        args.length !== 4 || args[0] !== 'api' || args[1] !== list.endpoint || args[2] !== '--paginate' || args[3] !== '--slurp') return;
    if (list.metered) { loss(list.pass); return; }
    list.metered = true;
    return (at?: number, counts?: CallCounts, missingLedger?: boolean) => {
        if (missingLedger || !list.traversal) { loss(list.pass, at); return; }
        observe(list.pass, () => evidence.physical(list.traversal!, at, counts), at);
    };
}
