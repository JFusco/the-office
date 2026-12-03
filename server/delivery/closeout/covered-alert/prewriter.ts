import { isDeepStrictEqual } from 'node:util';
import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import { workKey } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { conflictingAlertAdmissionClaim } from '../../intake/dependabot/admission-only-claim';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { unstartedDelivery } from '../../recovery/retire-unstarted-delivery';
import { isSha } from '../../publication/original-git';
import { HistoryRefusal } from './history-budget';
import type { HistoryPin } from './history-pin';
import type { HistorySource } from './history-source';
import { NoSurvivingFix } from './lockfile';
import { landedFix, MergeAfterAlertFix } from './landed-fix';
import { originalWorkers } from './original-claims';

type FixedObservation = NonNullable<TicketJob['dependabotWriterObservation']>;

export function fixedHandoffObservation(store: Pick<Store, 'project' | 'clock' | 'db' | 'state'>, job: TicketJob, record: DependabotAlertIssue) {
    const hint = job.dependabotWriterObservation;
    if (
        hint?.state !== 'fixed' ||
        job.dependabotWriterWait?.fixedHandoff !== true ||
        hint.projectId !== store.project.id ||
        hint.repository !== store.project.repository ||
        hint.jobId !== job.id ||
        hint.issue !== record.issue ||
        hint.trackingId !== record.id ||
        hint.alert !== record.alert ||
        conflictingAlertAdmissionClaim(store, job) ||
        !Number.isFinite(Date.parse(hint.observedAt)) ||
        Date.parse(hint.observedAt) > store.clock.now().getTime() ||
        (hint.fixedAt !== null && !(Date.parse(hint.observedAt) >= Date.parse(hint.fixedAt)))
    )
        return;
    return hint;
}

/** #1059 owns the observation and admission. No worker or candidate can be adopted by this path. */
export function fixedPrewriter(delivery: GitHubDelivery, job: TicketJob, record: DependabotAlertIssue) {
    const { store } = delivery;
    const hint = fixedHandoffObservation(store, job, record);
    if (
        !hint ||
        job.status !== 'queued' ||
        job.stage !== 'implement' ||
        !unstartedDelivery(store, job) ||
        originalWorkers(store, job).length ||
        job.branch ||
        job.existingPR ||
        job.pr ||
        store.activeClaims().some((c) => c.work.id === job.id) ||
        store.db
            .prepare("SELECT 1 FROM work_claims WHERE work_key=? AND status NOT IN ('completed','interrupted') LIMIT 1")
            .get(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id }))
    )
        return;
    return hint;
}

export function matchesFixedObservation(hint: FixedObservation, fixedAt: string): boolean {
    return Date.parse(fixedAt) <= Date.parse(hint.observedAt) && (hint.fixedAt === null || fixedAt === hint.fixedAt);
}

function completedDeliveries(delivery: GitHubDelivery) {
    return delivery.jobs
        .filter(job => job.status === 'completed' && (job.pr || job.prUrl || job.mergeCommit))
        .map(({ id, key, pr, prUrl, branch, head, mergeCommit, status }) => ({ id, key, pr, prUrl, branch, head, mergeCommit, status }))
        .sort((a, b) => a.id.localeCompare(b.id));
}

type OwnerInventory = ReturnType<typeof completedDeliveries>;

export function assertOwnerInventory(delivery: GitHubDelivery, inventory: OwnerInventory) {
    if (!isDeepStrictEqual(inventory, completedDeliveries(delivery)))
        throw new HistoryRefusal('The completed covering-pull inventory changed. A fresh observation is required.');
}

export async function prewriterOwner(
    delivery: GitHubDelivery, record: DependabotAlertIssue, hint: FixedObservation, history: HistorySource,
    readPin: () => Promise<HistoryPin>,
) {
    // Capture the full relevant local inventory before the first asynchronous discovery read.
    const inventory = completedDeliveries(delivery);
    if (!inventory.length) throw new HistoryRefusal('No completed Office delivery can account for the prewriter fix.');
    const pin = await readPin();
    if (!matchesFixedObservation(hint, pin.episode.fixedAt))
        throw new HistoryRefusal('Prewriter fix observation changed.');
    if (new Set(inventory.map(job => job.id)).size !== inventory.length)
        throw new HistoryRefusal('Completed delivery identity is ambiguous.');

    let listing: string;
    try {
        const git = await history.git(pin);
        listing = (await git(['log', '--first-parent', '--full-history', '--diff-merges=first-parent',
            '--no-patch', '--no-show-signature', '-n', '201', '--format=%H', pin.oid, '--', pin.episode.manifest])).trimEnd();
    } catch (error) {
        if (error instanceof HistoryRefusal) throw error;
        throw new HistoryRefusal('The manifest history for owner discovery could not be read completely.');
    }
    const leads = listing ? listing.split('\n') : [];
    if (leads.length > 201 || !leads.every(isSha) || new Set(leads).size !== leads.length)
        throw new HistoryRefusal('Incomplete manifest history during owner discovery.');
    // An exhausted lead window only affects ordering. Every remaining completed delivery still needs a verdict.
    const rank = new Map(leads.slice(0, 200).map((oid, index) => [oid, index]));
    const ordered = [...inventory].sort((a, b) => (rank.get(a.mergeCommit ?? '') ?? 200) - (rank.get(b.mergeCommit ?? '') ?? 200));
    const fixes: string[] = [];
    for (const candidate of ordered) {
        try {
            await landedFix(delivery, record, candidate, '', false, history, pin);
            fixes.push(candidate.id);
        } catch (error) {
            if (error instanceof MergeAfterAlertFix || error instanceof NoSurvivingFix) continue;
            throw error;
        }
    }
    assertOwnerInventory(delivery, inventory);
    const owner = fixes.length === 1 && delivery.jobs.find(job => job.id === fixes[0]);
    if (!owner) throw new HistoryRefusal('No unique Office delivery accounts for the prewriter fix.');
    return { owner, inventory, pin, fixedAt: pin.episode.fixedAt };
}
