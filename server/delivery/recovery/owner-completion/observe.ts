import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { assertOwnership } from '../../../jira-azure/implementation-continuation/intent';
import type { DependencyStores } from '../../pipeline/dependencies';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { ownerCompletionCheckout } from './checkout';
import { closingPull } from './closing-pull';
import { localProof } from './local-proof';

function original(job: TicketJob) {
    return ['blocked','interrupted'].includes(job.status) && job.stage === 'implement' && /^GH-[1-9]\d*$/.test(job.key) &&
        !job.pr && !job.existingPR && !!job.worktree && !!job.stop;
}

export async function retireStartedImplementations(delivery: GitHubDelivery,
    stores: () => DependencyStores = () => new Map([[delivery.store.project.id, delivery.store]])) {
    const {store} = delivery;
    for (const job of delivery.jobs.filter(original)) {
        if (store.state.paused || store.state.draining || !delivery.jobs.includes(job) || !original(job)) continue;
        const prior = structuredClone(job), current = () => !store.state.paused && !store.state.draining &&
            delivery.jobs.includes(job) && original(job) && isDeepStrictEqual(job, prior);
        try {
            const pull = await closingPull(delivery, job);
            if (!current()) continue;
            if (!pull) {
                if (job.ownerCompletionWait) store.transaction(() => {
                    delete job.ownerCompletionWait;
                    store.emit('owner-completion-withdrawn', job.key + ' is open again.', 'pm', job.key);
                });
                continue;
            }
            const proof = localProof(delivery, job, pull, stores);
            const candidate = { head: job.candidateBase!, branch: job.branch, worktree: job.worktree };
            await assertOwnership(job.key, delivery.engine.implementationOwnership);
            const first = await ownerCompletionCheckout(delivery, job, candidate);
            if (!isDeepStrictEqual(pull, await closingPull(delivery, job))) throw new Error('Issue ownership or closing PR changed during read-back.');
            await assertOwnership(job.key, delivery.engine.implementationOwnership);
            const last = await ownerCompletionCheckout(delivery, job, candidate);
            if (!current() || last.target !== first.target) continue;
            store.transaction(() => {
                if (!isDeepStrictEqual(proof, localProof(delivery, job, pull, stores))) throw new Error('Original attempts or Effects changed during read-back.');
                const historical = proof.attempts.some(a => 'source' in a.refusal);
                const priorReceipt = historical ?
                    {id:prior.id, key:prior.key, stage:prior.stage, status:prior.status, stop:{kind:prior.stop!.kind, at:prior.stop!.at}} : prior;
                job.status = 'cancelled';
                delete job.ownerCompletionWait;
                job.updatedAt = store.clock.now().toISOString();
                job.detail = `PR #${pull.pr} merged by ${pull.merger} closed ${job.key}. Retired the original Office implementation and retained its checkout and attempts.`;
                if (historical) {
                    const alert = store.state.outbox.find(item => item.id === 'ticket-job:' + job.id);
                    if (alert) alert.detail = job.detail;
                }
                job.steps.push({ stage:'external-delivery-readback', result:{ outcome:'passed', summary:job.detail, commit:'', evidence:[], findings:[],
                    receipts:[{id:'external-delivery:' + job.id, action:'external-delivery-readback', target:pull.issue, verified:true, uncertain:false,
                        detail:JSON.stringify({prior:priorReceipt, pull, candidate, publication:last, attempts:proof.attempts,
                            effects:proof.effects.map(e => ({id:e.id, status:e.status})), observedAt:job.updatedAt})}],
                    previewUrl:'', worktree:job.worktree, branch:job.branch, prId:pull.pr, qaRunDir:'', paidRuns:0, blocker:'' } });
                store.emit('github-delivery-retired', job.detail, 'pm', job.key);
            });
        } catch (error) {
            if (!current()) continue;
            const detail = (error instanceof Error ? error.message : String(error)).slice(0, 2400);
            const wait = { stopAt: job.stop!.at, detail };
            if (!isDeepStrictEqual(job.ownerCompletionWait, wait)) store.transaction(() => {
                job.ownerCompletionWait = wait;
                store.emit('owner-completion-wait', job.key + ': ' + detail, 'pm', job.key);
            });
        }
    }
}
