import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { assertOwnership } from '../../../jira-azure/implementation-continuation/intent';
import { currentOutbox } from '../../../conversations/current-outbox';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { WorkflowCacheDisposition } from '../../../../src/contracts/workflow-cache-disposition';
import type { NativeRoots } from '../workflow-audit/original-evidence';
import { approvedDecision, cache, decision, matchesDecision, subject } from './decision';
import { originalJob } from './original';
import { historyInventory } from './inventory';
import { outstandingObligation } from './obligations';
import { deliveryReads } from './delivered';
import { verifyRetainedWorker } from './retained';

const command = z.object({ action: z.literal('end-workflow-cache-investigation'), key: z.literal(subject.key),
    workflowDisposition: z.object({ job: z.literal(subject.job), audit: z.string(), stopAt: z.string().datetime() }).strict() }).strict();

export async function endCacheInvestigation(delivery: GitHubDelivery, body: unknown, project: string | null, fenced: () => boolean,
    roots?: NativeRoots) {
    const { store } = delivery, packet = command.parse(body).workflowDisposition, authority = approvedDecision();
    if (project !== subject.project || store.project.provider !== 'github' || store.project.id !== project ||
        store.project.repository !== subject.repository || packet.audit !== authority.audit || packet.stopAt !== authority.stopAt)
        throw new Error('Only Joe’s named December 2 decision can be applied');
    function previous() {
        const saved = store.state.workflowCacheDisposition;
        if (!saved) return;
        const job = store.state.coordination?.jobs?.find(j => j.id === subject.job);
        if (!matchesDecision(saved, authority, job?.mergeCommit)) throw new Error('A conflicting historical disposition is already saved');
        return structuredClone(saved);
    }
    const saved = previous();
    if (saved) return saved;
    function check(board?: WorkflowCacheDisposition['delivery']) {
        if (fenced()) throw new Error('The Office deployment fence is held');
        const { job, audit } = originalJob(store, authority);
        const wider = authority.cacheRuns.find(run => run !== subject.run);
        if (wider) throw new Error('Avery must validate the separate cache read for workflow run ' + wider + '. PM follow-up and the ticket-job alert remain open.');
        if (authority.cacheRuns.length !== 1 || historyInventory(store, job) !== authority.inventoryDigest)
            throw new Error('Original workers, claims, requests or Effects differ from the accepted inventory');
        verifyRetainedWorker(store, job, audit, authority.filesDigest, roots);
        const reason = outstandingObligation(store, job, board);
        if (reason) throw new Error(reason);
        return job;
    }
    const job = check();
    const ownership = () => assertOwnership(subject.key, delivery.engine.implementationOwnership);
    const observe = deliveryReads(store, delivery.execute);
    await ownership();
    const first = await observe(job.mergeCommit!);
    await ownership();
    const last = await observe(job.mergeCommit!);
    if (!isDeepStrictEqual(first, last)) throw new Error('The external delivery changed during observation');
    await ownership();
    return store.transaction(() => {
        const prior = previous();
        if (prior) return prior;
        check(last);
        const appliedAt = store.clock.now().toISOString(), id = 'ticket-job:' + job.id;
        const alerts = currentOutbox(store).filter(a => a.id === id);
        if (alerts.length !== 1 || alerts[0].status !== 'open' || alerts[0].ticket !== job.key || alerts[0].role !== 'pm')
            throw new Error('The original open PM outbox action is required');
        if (!store.state.outbox.some(a => a.id === id)) store.state.outbox.push(alerts[0]);
        const receipt: WorkflowCacheDisposition = { version: 1, project: subject.project, repository: subject.repository, job: job.id,
            key: job.key, run: subject.run, audit: authority.audit, stopAt: authority.stopAt, jobDigest: authority.jobDigest,
            inventoryDigest: authority.inventoryDigest, cache, ...decision, appliedAt, delivery: last };
        store.state.workflowCacheDisposition = receipt;
        store.emit('workflow-cache-investigation-ended', decision.summary, 'cto', job.key);
        return structuredClone(receipt);
    });
}
