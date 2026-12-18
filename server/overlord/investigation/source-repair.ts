import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
import { assessDeliveryEligibility } from '../../delivery/harness/delivery-authority';
import { githubRepairEligible, reserveRepair } from '../../delivery/repairs/delivery-repairs';
import { prepareSourceRepair } from '../../delivery/repairs/queue-repairs';
import { deliveryEffectsSettled } from '../../delivery/recovery/delivery-effects-settled';
import { competingPlanWork } from '../../incidents/action-planning';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { jobMayRun } from '../../triage/work-authority';
import { readArtifact, ownedPath, sha, digest } from '../../store/readback-evidence';
import { lastControl } from '../cases/pause';
import { isInvestigationClaim } from './claim';
import type { Store } from '../../store/store';
import type { GitHubDelivery } from '../../delivery/pipeline/github-delivery';
import type { Lead } from './sources';
import type { Entry } from './journal';
import { draftLaneReceipt } from '../../delivery/stopped-card/lane-receipt';
import { stoppedAt } from '../../delivery/stopped-card/eligible';
import { experiment } from './workspace';

/** Only an existing, authorized set of unresolved findings can fund a source change.
 * Overlord determines the fix in its own checkout. The assigned writer verifies it. */
export function sourceRepair(store: Store, lead: Lead, last: Entry | undefined, claim: string) {
    const { coordination } = store.state;
    if (lead.work.kind !== 'delivery' || lead.work.projectId !== store.project.id || lead.owner !== 'clear' ||
        lead.awaitingProof || store.project.provider !== 'github' || !coordination?.enabled || last?.state === 'working' ||
        !store.activeClaims().some(c => c.id === claim && c.status === 'running' && isInvestigationClaim(c, store.project.id))) return;
    const reservation = store.db.prepare('SELECT body FROM investigation_log WHERE thread=? ORDER BY sequence DESC LIMIT 1').get(lead.id);
    const active: Entry | undefined = reservation && JSON.parse(String(reservation.body));
    if (active?.claim !== claim || active.state !== 'working' || active.evidence !== lead.evidence) return;
    const job = coordination.jobs?.find(j => j.id === lead.work.id && j.key === lead.key);
    const step = job?.steps.at(-1);
    if (!job || job.status !== 'blocked' || !step || step.stage !== job.stage || !job.head || step.result.commit !== job.head ||
        !job.worktree || job.branch === store.project.target || !job.branch || job.parked || job.prerequisites?.length ||
        job.dependsOnPR || job.repairCycle?.phase === 'diagnosis' ||
        !jobMayRun(coordination, job) || competingPlanWork(store, job) ||
        coordination.requests?.some(r => r.key === job.key && ['queued','working'].includes(r.status)) ||
        !assessDeliveryEligibility(store, job).eligible || !deliveryEffectsSettled(store, job.id)) return;
    if (job.stoppedCard && job.stoppedCard.phase !== 'released') {
        if (job.stoppedCard.stop !== stoppedAt(job)) return;
        try { draftLaneReceipt(store, job, false); } catch { return; }
    }
    const now = store.clock.now(), control = lastControl(store, lead.id);
    if (control?.paused || repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now))) return;
    const ids = githubRepairEligible(job, step.result, true);
    if (!ids || reserveRepair(job.repairCycle, ids, job.stage, job.head).phase !== 'repair') return;
    const revision = digest([store.project.id, store.project.repository, lead.id, lead.episode, lead.evidence, control?.sequence, job]);
    if (store.db.prepare("SELECT 1 FROM investigation_log WHERE thread=? AND json_extract(body,'$.intervention.action')='repair' AND json_extract(body,'$.intervention.episode')=? LIMIT 1")
        .get(lead.id, lead.episode)) return;
    return { action: 'repair' as const, job, revision, result: step.result,
        reason: 'Develop and check a patch in project/ for these original findings only: ' + ids.join(', ') +
            '. Leave the working diff against HEAD for the writer to validate before fresh review.' };
}
export type SourceRepair = NonNullable<ReturnType<typeof sourceRepair>>;

/** Never execute workspace Git or apply its diff on the host. Hand off only bounded,
 * untrusted text, with a digest checked by the original writer assignment. */
export async function preparePatch(delivery: GitHubDelivery, tool: SourceRepair, cwd: string, current: () => boolean,
    run = experiment, prepare = prepareSourceRepair) {
    if (!current()) return;
    try {
        const diff = await run(cwd, 'cd project && git diff --no-ext-diff --no-textconv --check HEAD && git diff --no-ext-diff --no-textconv HEAD --');
        if (!current() || !diff.startsWith('diff --git ') || Buffer.byteLength(diff) > 48000 || diff.includes('\0')) return;
        const { job, revision } = tool, root = join(delivery.store.dataRoot, 'ticket-work', job.id);
        ownedPath(delivery.store, root);
        const prepared = await prepare(delivery, job, structuredClone(tool.result), root, { ownsJob: current });
        if (!current() || !prepared.apply) return;
        const hash = sha(diff), file = join(root, 'overlord-' + hash + '.diff');
        try { writeFileSync(file, diff, { flag: 'wx', mode: 0o600 }); }
        catch (error) {
            if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
        }
        return { revision, apply(fresh: SourceRepair) {
            if (fresh.job !== job || fresh.revision !== revision || !current()) throw Error('Original repair evidence changed');
            if (readArtifact(delivery.store, file).file.sha256 !== hash) throw Error('Proposal changed before admission');
            prepared.apply();
            const cycle = job.repairCycle!;
            cycle.proposal = { head: job.head, round: cycle.attempts, hash };
            delivery.store.save();
            return digest([revision, hash]);
        } };
    } catch { return; }
}
