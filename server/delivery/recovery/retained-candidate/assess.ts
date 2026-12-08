import { z } from 'zod';
import { realpathSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../../store/readback-evidence';
import { assessDeliveryEligibility, incompleteDeliveryWriters } from '../../harness/delivery-authority';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { publishedOwnership } from '../published-target/ownership';
import { originalGit, localGitRunner } from '../../publication/original-git';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { remoteRefs } from '../../publication/marker-publication';
import { assertDraftLane, draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { readRetainedFinalBoard } from './final-board';
import { retainedEpisode } from './episode';
import { retainedWriter } from './writer';
import { inspectRetainedEffects, retainedEffects } from './effects';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

const packet = z.object({ job: z.string().uuid(), head: z.string().regex(/^[a-f0-9]{40}$/) }).strict();
interface Observation {
    writer?: ReturnType<typeof retainedWriter>['info'];
    published?: { head: string; effect: string; pr: number };
    retained?: { head: string; parents: string[] };
    target?: string;
    currentRefs?: { candidate: string; target: string };
    owner?: string;
    reviewClaim?: string;
    independentReview?: 'required';
    effects?: { total: number; unsettled: string[] };
}

/** Evidence for Morgan. No assessment changes a stage, admits a claim, or calls a model or publisher. */
export async function inspectRetainedCandidate(delivery: GitHubDelivery, key: string, value: unknown) {
    const { store, execute } = delivery, input = packet.parse(value), facts: Observation = {};
    const report = (route: 'parked' | 'original-writer' | 'writer-readback' | 'independent-review', reason: string) =>
        ({ job: input.job, key, requestedHead: input.head, route, reason, ...facts });
    const jobs = () => delivery.jobs.filter(j => j.key === key && j.status !== 'cancelled');
    const [job] = jobs();
    if (jobs().length !== 1 || job.id !== input.job) throw new Error('One exact original job is required.');
    const guard = (originalFailedWorker?: string) => {
        if (jobs().length !== 1 || jobs()[0] !== job || !['blocked','interrupted'].includes(job.status) ||
            job.parked || job.prMetadataRepair || job.repairCycle || job.mergeAttempt || job.mergeApprovalRequired ||
            job.prerequisites?.length || job.dependsOnPR || delivery.jobs.some(other => other !== job &&
                !['completed','cancelled'].includes(other.status) && (other.worktree === job.worktree || other.branch === job.branch || job.pr && other.pr === job.pr)) ||
            store.state.coordination?.requests?.some(r => r.key === key && ['queued','working'].includes(r.status)))
            throw new Error('The stopped subject or its recovery ownership changed.');
        const incomplete = incompleteDeliveryWriters(store, job);
        const originalOnly = incomplete.length === 1 && incomplete[0].id === originalFailedWorker;
        const blockers = assessDeliveryEligibility(store, job).blockers.filter(b => !originalOnly || b !== 'Original incomplete worker needs readback');
        const now = store.clock.now();
        if (blockers.length || repairFreeze(store.state, {kind: 'delivery', id: job.id}, now, freezeReads(store, now)))
            throw new Error('Delivery is held: ' + (blockers.join(', ') || 'repair wait'));
    };
    try {
        if (job.unsentDraftRecovery) {
            guard();
            const board = await readRetainedFinalBoard(delivery, job, input.head, guard);
            return { ...report('parked', 'The reviewed head’s original In review write is verified. The original draft owner still owns continuation.'), board };
        }
        if (job.stage === 'implement' && !job.pr && !job.steps.length) {
            const last = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-implement').at(-1);
            const writer = retainedWriter(store, job, 'implement', last?.claimId);
            facts.writer = writer.info;
            if (writer.failure === 'Error: The original worker PR proposal filename is required' && job.detail === writer.failure)
                return report('parked', 'Alex must supply the original worker PR proposal and its native result. Coverage by other PRs cannot complete this job.');
            return report('parked', 'No accepted original implementation proposal is bound to this job.');
        }
        const { episode, writer, accepted, reviewClaim } = retainedEpisode(store, job, input.head);
        const grant = episode.input;
        facts.writer = writer.info;
        facts.published = { head: grant.published, effect: grant.push, pr: grant.pr };
        facts.target = grant.target;
        facts.independentReview = 'required';
        if (reviewClaim) facts.reviewClaim = reviewClaim.id;
        const originalFailedWorker = writer.failure ? writer.info.id : undefined;
        guard(originalFailedWorker);
        const before = digest(job);
        const stable = () => {
            guard(originalFailedWorker);
            if (digest(job) !== before || retainedEpisode(store, job, input.head).writer.fingerprint !== writer.fingerprint)
                throw new Error('The original job, claim or worker evidence changed during inspection.');
        };
        const ledger = retainedEffects(store, job, input.head);
        const effectSummary = (rows: typeof ledger) => ({ total: rows.length,
            unsettled: rows.filter(e => ['prepared','dispatching','uncertain'].includes(e.status)).map(e => e.id) });
        facts.effects = effectSummary(ledger);
        const git = originalGit(execute, job.worktree);
        if (realpathSync(job.worktree) === realpathSync(store.project.repo) ||
            realpathSync((await git(['rev-parse','--show-toplevel'])).trim()) !== realpathSync(job.worktree))
            throw new Error('The retained checkout root changed.');
        await verifyRepairCandidate(store.project, { ...job, head: input.head }, localGitRunner(execute));
        const parents = (await git(['show','-s','--format=%P',input.head,'--'])).trim().split(' ');
        facts.retained = {head: input.head, parents};
        if (!isDeepStrictEqual(parents, [grant.baseline, grant.target])) throw new Error('The retained merge parents changed.');
        await git(['merge-base','--is-ancestor',grant.published,input.head]);
        facts.currentRefs = await remoteRefs(execute, job, store.project.target);
        const { pr, fingerprint } = await publishedOwnership(store, job, execute, grant.owner);
        stable();
        if (fingerprint !== episode.ownership) throw new Error('The admitted issue or PR ownership changed.');
        facts.owner = grant.owner;
        if (episode.supersededAt || pr.head.sha !== grant.published || ![grant.target, grant.snapshot].includes(pr.base?.sha) ||
            facts.currentRefs.candidate !== grant.published || facts.currentRefs.target !== grant.target)
            throw new Error('Current refs differ from the admitted episode. Morgan must reassess the target before any continuation.');
        if (!isDeepStrictEqual(ledger, retainedEffects(store, job, input.head))) throw new Error('The subject Effects changed during inspection.');
        const settled = inspectRetainedEffects(store, job, input.head);
        facts.effects = effectSummary(settled);
        if (draftLaneReceipt(store, job, true).revision !== grant.revision) throw new Error('The original returned issue revision changed.');
        await assertDraftLane(store, job, execute, true);
        await verifyRepairCandidate(store.project, { ...job, head: input.head }, localGitRunner(execute));
        const current = await remoteRefs(execute, job, store.project.target);
        if (!isDeepStrictEqual(facts.currentRefs, current)) {
            facts.currentRefs = current;
            throw new Error('The provider refs changed during inspection.');
        }
        const finalOwnership = await publishedOwnership(store, job, execute, grant.owner);
        if (finalOwnership.fingerprint !== fingerprint || finalOwnership.pr.head.sha !== pr.head.sha ||
            ![grant.target, grant.snapshot].includes(finalOwnership.pr.base?.sha)) throw new Error('The admitted owner or PR changed during inspection.');
        stable();
        if (!isDeepStrictEqual(settled, retainedEffects(store, job, input.head))) throw new Error('The subject Effects changed during inspection.');
        if (accepted) return report('independent-review', 'Sam must independently review this accepted writer head and its sealed check receipts. Any spent review claim requires original read-back.');
        if (writer.result) return report('writer-readback', 'Morgan must verify the unaccepted original native result and exact-head checks through the original acceptance owner before Sam reviews.');
        return report('original-writer', 'Alex must supply the original attributed native result and exact-head check receipts. Sam must independently review the unpublished head.');
    } catch (error) {
        return report('parked', error instanceof Error ? error.message : String(error));
    }
}
