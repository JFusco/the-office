import { currentAssignment } from '../assignment-context';
import type { Store } from '../../store/store';
import type { boundWriter } from '../bound-writer';
import { CommandFailure, type command } from '../process';
import type { Subscription } from './account';
import { confirmedRefusal, type QuotaObservation } from './refusal';
import { QuotaRouting, QuotaWait } from './routing';

export interface QuotaAssignment {
    login?: Subscription;
    hold?: QuotaObservation;
}
type Options = Parameters<typeof boundWriter>[2];

/** Only quota selection before beginWork can attest to this pickup's unstarted worker. */
class PickupSelectionWait extends QuotaWait {
    constructor(readonly pickup: { project: string; job: string; step: number; claim: string }, hold: QuotaObservation,
        reason: string, checkAt = hold.until, unavailable = false) { super(hold, reason, checkAt, unavailable); }
}

export function pickupSelectionOf(wait: QuotaWait) {
    return wait instanceof PickupSelectionWait ? wait.pickup : undefined;
}

export function selectionWait(store: Store, opts: Options, hold: QuotaObservation, reason: string, checkAt = hold.until, unavailable = false) {
    const claim = currentAssignment()?.claim, job = store.state.coordination?.jobs?.find(item => item.id === opts.requestId);
    const pickup = job?.refusalPickup;
    if (opts.stage === 'github-implement' && job?.stage === 'implement' && job.key === opts.ticket && job.status === 'working' && pickup?.dispatched &&
        claim?.lane === 'delivery' && claim.work.kind === 'delivery' && claim.work.projectId === store.project.id &&
        claim.work.id === job.id && claim.stage === job.stage && claim.status === 'running' && pickup.claim === claim.id)
        return new PickupSelectionWait({ project: store.project.id, job: job.id, step: pickup.step, claim: claim.id }, hold, reason, checkAt, unavailable);
    return new QuotaWait(hold, reason, checkAt, unavailable);
}

/** The original-job binding has already had first refusal before this ordinary developer lookup. */
export async function selectQuotaAssignment(quota: QuotaRouting, store: Store, execute: typeof command,
    opts: Options, profile: string): Promise<QuotaAssignment> {
    const login = await quota.account(execute,opts.cwd!,store.clock.now());
    const hold = login && quota.observations.active(login.key,store.clock.now());
    if (!hold) return {login};
    const prior = store.state.coordination?.jobs?.find(job => job.id === opts.requestId)?.accountQuotaWait;
    if (prior?.unavailable && prior.worker === hold.worker && prior.stage && opts.stage === 'github-' + prior.stage && Date.parse(prior.until) > store.clock.now().getTime())
        throw selectionWait(store, opts, hold, prior.detail, prior.until, true);
    if (opts.readOnly || opts.featureContext || opts.crossProjectRead || opts.slackSend || opts.officeQA || opts.resumeSession || opts.originalWorkId ||
        profile !== 'github-native' || !['github-implement','github-update-base'].includes(opts.stage ?? ''))
        throw selectionWait(store, opts, hold, 'No qualified Codex route for this assignment.');
    return {login,hold};
}

export async function recheckAccount(selection: QuotaAssignment, quota: QuotaRouting, store: Store, execute: typeof command, cwd: string) {
    const {login,hold} = selection;
    if (!login) return;
    const fresh = await quota.account(execute,cwd,store.clock.now());
    const current = fresh && quota.observations.active(fresh.key,store.clock.now());
    if (fresh?.key === login.key && current?.worker === hold?.worker) {
        selection.login = fresh;
        return;
    }
    if (hold || current) throw new QuotaWait((hold ?? current)!,'Account or quota window changed before dispatch.',store.clock.now().toISOString());
    throw new CommandFailure('Claude subscription changed before dispatch','ownership',false);
}

/** Repeat the synchronous identity and durable window checks after the last asynchronous checkout read. */
export function requireCurrentQuota(selection: QuotaAssignment, quota: QuotaRouting, store: Store) {
    const {login,hold} = selection;
    if (!login) return;
    const now = store.clock.now();
    const current = quota.observations.active(login.key,now);
    if (quota.isCurrent(login) && current?.worker === hold?.worker) return;
    const event = current ?? hold;
    if (event) throw new QuotaWait(event,'The subscription or quota window changed before dispatch.',now.toISOString());
    throw new CommandFailure('Claude subscription changed before dispatch','ownership',false);
}

/** The account may refuse future work while this particular writer's original effects remain uncertain. */
export function retainQuotaRefusal(quota: QuotaRouting, login: Subscription, store: Store, id: string, cwd: string,
    terminal: Record<string,unknown> | null, error: unknown, aborted: boolean) {
    if (aborted || error instanceof CommandFailure && (!error.dispatched || error.interrupted || error.code ||
        !['uncertain-effect','other'].includes(error.category))) return;
    const refusal = confirmedRefusal(login,store.project.id,id,cwd,terminal,store.clock.now());
    if (!refusal) return;
    const work = store.state.workLog?.find(w => w.id === id);
    if (!work || work.provider !== 'claude' || work.sessionId !== id) return;
    store.transaction(() => { work.quotaRefusal ??= refusal; });
    quota.observations.record(work.quotaRefusal!);
}
