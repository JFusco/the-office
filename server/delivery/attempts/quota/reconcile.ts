import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { holdReason } from '../../../office/project-holds';
import { assertOwnership } from '../../../jira-azure/implementation-continuation/intent';
import { boundCodexArguments } from '../../../workers/bound-codex';
import { originalWriterStage } from '../../../workers/writer-route-config';
import { beginRecoveryReadVisit } from '../../../github/recovery-read-scope';
import { quotaSetting } from '../../../workers/quota/routing';
import { openJobOwner } from '../../intake/open-job-owner';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { readQuotaCandidate } from './candidate';
import { writerRestartCandidate } from '../restart-writer';
import { readQuotaEffects, quotaEffects } from './effects';
import { quotaLinkedPR } from './linked-pr';
import { quotaObserver, quotaOriginal, sameQuotaOriginal } from './original';

interface QuotaRestartAuthorization {
    current: () => boolean;
    read: () => Promise<void>;
}

/** An observer may settle an original PR locally. Only the existing restart path may spend an attempt. */
export async function quotaRestartGuard(delivery: GitHubDelivery, job: TicketJob): Promise<QuotaRestartAuthorization | false | undefined> {
    if (originalWriterStage(job.id,job.stage) || !['blocked','interrupted'].includes(job.status) || !['implement','update-base'].includes(job.stage)) return;
    const {store,engine} = delivery;
    const last = () => store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-' + job.stage).at(-1);
    const work = last();
    if (!work?.quotaRefusal && !work?.quotaWriter) return;
    let unchanged = () => delivery.jobs.includes(job) && last() === work && ['blocked','interrupted'].includes(job.status);
    let observedPR = '';
    try {
        const original = quotaObserver(store,job,work);
        unchanged = () => {
            try { return isDeepStrictEqual(original,quotaObserver(store,job,work)); }
            catch { return false; }
        };
        const check = () => { if (!unchanged()) throw new Error('Original stopped writer changed during recovery'); };
        await assertOwnership(job.key,engine.implementationOwnership);
        if (!await openJobOwner(store,delivery.execute,job)) throw new Error('Original human issue ownership changed');
        check();
        // An unsafe writer can still be observed. Resolve native link identities even when its results or Effects are incomplete.
        let linkError: unknown;
        const visit = beginRecoveryReadVisit();
        const linked = await quotaLinkedPR(delivery,job,visit,'firstLook').catch(error => { linkError = error; return undefined; });
        check();
        if (linked) observedPR = 'Observed linked PR #' + linked.pr + ' at ' + linked.head.slice(0,12) + '. ';
        const extra = linked ? [linked.url,linked.branch,store.project.repository + ':' + linked.branch] : [];
        const effects = await readQuotaEffects(delivery,job,work,check,extra,visit);
        check();
        if (linkError) throw linkError;
        const before = quotaOriginal(store,job,work);
        unchanged = () => sameQuotaOriginal(store,job,work,before) && isDeepStrictEqual(effects,quotaEffects(delivery,job,work,extra));
        check();
        const candidate = await readQuotaCandidate(delivery,job,linked);
        check();
        if (!job.pr && linked) {
            const current = await quotaLinkedPR(delivery,job,visit,'preAdoption');
            if (!isDeepStrictEqual(linked,current) || !await openJobOwner(store,delivery.execute,job))
                throw new Error('PR or issue ownership changed before adoption');
            await assertOwnership(job.key,engine.implementationOwnership);
            await readQuotaCandidate(delivery,job,linked);
            check();
            if (holdReason(store.project,'GH-' + linked.pr) || delivery.jobs.some(j => j !== job && j.pr === linked.pr && j.status !== 'cancelled') ||
                !isDeepStrictEqual(effects,quotaEffects(delivery,job,work,extra))) throw new Error('PR ownership or Effects changed before adoption');
            store.transaction(() => {
                job.quotaAdoption = {job:job.id,worker:work.id,claim:before.claim.id,stage:'implement',repository:store.project.repository,
                    ticket:job.key,candidate,originalStop:structuredClone(job.stop),originalDetail:job.detail,pr:linked.pr,head:linked.head,branch:linked.branch,at:store.clock.now().toISOString()};
                job.pr = linked.pr; job.prUrl = linked.url; job.existingPR = true;
                job.branch = linked.branch; job.head = linked.head; job.worktree = '';
                job.stage = 'prepare-pr'; job.status = 'queued';
                delete job.stop; delete job.writerRestartReadError;
                job.detail = 'Original job adopted linked PR #' + linked.pr + ' for preparation and independent current-head review.';
                store.emit('quota-pr-adopted',job.key + ': ' + job.detail,'pm',job.key);
            });
            return false;
        }
        if (!writerRestartCandidate(store,job,store.clock.now())) return false;
        const routing = engine.agents.quota;
        if (!routing) throw new Error('Provider wait: account routing is unavailable');
        const login = await routing.account(delivery.execute,candidate.worktree,store.clock.now());
        check();
        if (!login) throw new Error('Provider wait: unable to identify the active subscription');
        const canRun = () => {
            if (!routing.isCurrent(login)) return false;
            const hold = routing.observations.active(login.key,store.clock.now());
            return !hold || !!quotaSetting(store,job) && !(job.accountQuotaWait?.worker === hold.worker &&
                Date.parse(job.accountQuotaWait.until) > store.clock.now().getTime());
        };
        const hold = routing.observations.active(login.key,store.clock.now());
        if (!canRun()) throw new Error(hold ? 'Provider wait: no qualified fallback for the current account hold through ' + hold.until :
            'Provider wait: the active subscription changed before retry');
        if (hold) {
            try {
                await delivery.execute('codex',['login','status'],{cwd:candidate.worktree,readOnly:true,timeout:10000});
                await boundCodexArguments({cwd:candidate.worktree,outputs:''},delivery.execute);
            } catch { throw new Error('Provider wait: the configured fallback is unavailable during the account hold through ' + hold.until); }
            check();
        }
        return {
            current: () => unchanged() && canRun(),
            read: async () => {
                check();
                await assertOwnership(job.key,engine.implementationOwnership);
                if (!await openJobOwner(store,delivery.execute,job)) throw new Error('Original human issue ownership changed before restart');
                await readQuotaCandidate(delivery,job,linked);
                const latest = await quotaLinkedPR(delivery,job,visit,'postSalvage');
                if (!isDeepStrictEqual(linked,latest)) throw new Error('Native PR links changed before restart. Reconcile the original job.');
                check();
            },
        };
    } catch (error) {
        const reason = (observedPR + String(error)).slice(0,400);
        if (unchanged() && reason !== job.writerRestartReadError) {
            job.writerRestartReadError = reason;
            store.emit('quota-recovery-wait',job.key + ': ' + reason,'pm',job.key);
            store.save();
        }
        return false;
    }
}
