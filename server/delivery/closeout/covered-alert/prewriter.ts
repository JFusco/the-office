import type { DependabotAlertIssue, TicketJob } from '../../../../src/shared';
import { workKey } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { conflictingAlertAdmissionClaim } from '../../intake/dependabot/admission-only-claim';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { unstartedDelivery } from '../../recovery/retire-unstarted-delivery';
import { readRepo } from '../../intake/dependabot/qualify';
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

export async function prewriterOwner(delivery: GitHubDelivery, record: DependabotAlertIssue, hint: FixedObservation) {
    const { store, execute } = delivery,
        a = await readRepo(store, execute, 'dependabot/alerts/' + record.alert);
    const manifest = a.dependency?.manifest_path;
    if (
        a.state !== 'fixed' ||
        !matchesFixedObservation(hint, a.fixed_at) ||
        a.number !== record.alert ||
        a.dependency?.package?.name !== record.package ||
        typeof manifest !== 'string' ||
        !/^(?:[\w.-]+\/)*pnpm-lock\.yaml$/.test(manifest) ||
        manifest.split('/').includes('..')
    )
        throw new Error('Prewriter fix observation changed.');
    const ref = (await readRepo(store, execute, 'git/ref/heads/' + encodeURIComponent(store.project.target))).object;
    if (ref?.type !== 'commit' || !/^[a-f0-9]{40}$/.test(ref.sha)) throw new Error('Target read unavailable.');
    const history = (
        await execute(
            'git',
            ['log', '--first-parent', '--full-history', '-m', '--no-patch', '-n', '200', '--format=%H', ref.sha, '--', manifest],
            { cwd: store.project.repo, readOnly: true, timeout: 30000 }
        )
    )
        .trim()
        .split(/\s+/);
    const candidates = delivery.jobs.filter(
        (j) => j.status === 'completed' && j.pr && j.mergeCommit && history.includes(j.mergeCommit)
    );
    // Only positively proven owners are leads. The origin independently verifies the one accepted PR again before writing.
    const fixes: TicketJob[] = [];
    for (const candidate of candidates) {
        try {
            await landedFix(delivery, record, candidate, '', false, a.fixed_at);
            fixes.push(candidate);
        } catch (e) {
            if (e instanceof MergeAfterAlertFix) continue;
            if (!(e instanceof Error) || e.message !== 'This pull has no surviving fix for the exact alert.') throw e;
        }
    }
    if (fixes.length !== 1) throw new Error('No unique Office delivery accounts for the prewriter fix.');
    return { owner: fixes[0], fixedAt: String(a.fixed_at) };
}
