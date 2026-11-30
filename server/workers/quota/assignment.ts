import type { Store } from '../../store/store';
import { boundWriter, type BoundWriter } from '../bound-writer';
import { CommandFailure, type command } from '../process';
import type { Subscription } from './account';
import { confirmedRefusal, type QuotaObservation } from './refusal';
import { QuotaRouting, QuotaWait } from './routing';

export interface QuotaAssignment {
    login?: Subscription;
    hold?: QuotaObservation;
    binding?: BoundWriter;
}
type Options = Parameters<typeof boundWriter>[2];

/** The original-job binding has already had first refusal before this ordinary developer lookup. */
export async function selectQuotaAssignment(quota: QuotaRouting, store: Store, execute: typeof command,
    opts: Options, profile: string, worker: string): Promise<QuotaAssignment> {
    const login = await quota.account(execute,opts.cwd!,store.clock.now());
    const hold = login && quota.observations.active(login.key,store.clock.now());
    if (!hold) return {login};
    const prior = store.state.coordination?.jobs?.find(job => job.id === opts.requestId)?.accountQuotaWait;
    if (prior?.unavailable && prior.worker === hold.worker && prior.stage && opts.stage === 'github-' + prior.stage && Date.parse(prior.until) > store.clock.now().getTime())
        throw new QuotaWait(hold,prior.detail,prior.until,true);
    if (opts.readOnly || opts.featureContext || opts.crossProjectRead || opts.slackSend || opts.officeQA || opts.resumeSession || opts.originalWorkId ||
        profile !== 'github-native' || !['github-implement','github-update-base'].includes(opts.stage ?? ''))
        throw new QuotaWait(hold,'No qualified Codex route for this assignment.');
    const binding = boundWriter(store,'developer',opts,profile,worker,true,hold);
    if (!binding) throw new QuotaWait(hold,'No qualified Codex route for this assignment.');
    return {login,hold,binding};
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
