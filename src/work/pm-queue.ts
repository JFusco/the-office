import { failedCheckDetail } from './failed-check-link';
import { officeTime } from '../contracts/office-time';
import { compareDeliveryJobs } from '../contracts/ticket-progress';
import { activeImplementRefusal, refusalDetail } from './implement-refusal';
import { ownerCompletionDetail } from './owner-completion-detail';
import { subjectLabel } from '../office/without-identifiers';
import type { WriterRecoveryView } from '../contracts/writer-restart';
import type { OfficeSnapshot, AssignmentReview, TicketJob } from '../shared';
import { waitingForCIRepair, deliveryLabel, readinessWait, maintenanceIssue, parkedProviderWait } from './work-summary';
import { joinSentences, readableBlocker, readableCause, readablePreview } from './readable-blocker';
import { deliveryAction, intakeAction, maintenanceAction } from './recorded-action';
import { localJiraStop } from './jira-stop-announcement';
import { parkPickup } from './park-pickup';
export function prerequisiteKeys(review: AssignmentReview) {
    const targets = new Map((review.prerequisites || []).map(dependency => [`${dependency.target.kind}:${dependency.target.id}`, dependency.target]));
    const labels = [...targets.values()].map(target => target.kind === 'issue' && /^\d+$/.test(target.id) ? `GH-${target.id}` : target.kind === 'pr' && /^\d+$/.test(target.id) ? `PR #${target.id}` : subjectLabel(target.id, target.kind));
    // Distinct prerequisites that share a label (two deliveries without ticket keys) stay countable.
    return [...new Set(labels)].map(label => { const count = labels.filter(item => item === label).length; return count > 1 ? `${label} ×${count}` : label; });
}
export interface PMQueueItem {
    id: string;
    blockedBy?: string[];
    waitingOnPrerequisite?: boolean;
    project: string;
    projectName: string;
    key: string;
    title: string;
    phase: string;
    writerRecovery?: WriterRecoveryView;
    /** The cause, once. For a stopped or waiting row, the next action lives in `next`, never here. */
    detail: string;
    /** The next action the Office recorded for a stopped or waiting row, without its owner; empty when none is recorded. */
    next?: string;
    at: string;
    pr: number;
    prUrl: string;
    paused: boolean;
    group: 'active' | 'queued' | 'waiting' | 'stopped';
}
export function waitingOnlyOnPrerequisites(rows: PMQueueItem[]) {
    return rows.length > 0 && rows.every(row => row.blockedBy?.length || row.waitingOnPrerequisite);
}

export function pmQueueItems(snapshot: OfficeSnapshot) {
    const reviews = new Map((snapshot.pmQueue || []).map(r => [`${r.project}:${r.review.key}`, r]));
    const jobs = new Map((snapshot.teamQueue || []).filter(r => r.job.status !== 'cancelled')
        .sort((a, b) => compareDeliveryJobs(a.job, b.job))
        .map(r => [`${r.project}:${r.job.key}`, r]));
    const rows: PMQueueItem[] = [];
    const queueDetail = (job: TicketJob, repository: string | undefined, project: string) =>
        failedCheckDetail(job, repository ?? (project === snapshot.project?.id ? snapshot.project.repository : undefined), ownerCompletionDetail(job));
    const paused = (project: string) => !!snapshot.projects?.find(p => p.id === project)?.paused;
    // Only the current project's pickup is in the snapshot; another project's lane is not named.
    const pickupOf = (project: string) => project === snapshot.project?.id ? parkPickup(snapshot) : undefined;
    for (const [identity, { project, projectName, repository, job }] of jobs) {
        if (job.status === 'completed' && (!jobs.get(identity)?.progress || jobs.get(identity)?.progress?.state === 'passed'))
            continue;
        const retry = job.retry?.nextAt, wait = job.status === 'watching' && !job.mergeCommit ? readinessWait(job) : undefined;
        const next = deliveryAction(job, undefined, pickupOf(project));
        const ciRepair = waitingForCIRepair(job);
        const unmet = job.prerequisites?.some(dependency => !(snapshot.teamQueue || []).some(row =>
            row.project === dependency.target.projectId && (row.job.id === dependency.target.id || row.job.key === dependency.target.id) && row.job.status === 'completed'));
        rows.push({ id: `delivery:${job.id}`, project, projectName, key: job.key, title: reviews.get(identity)?.review.summary || (project === snapshot.project?.id ? snapshot.tickets.find(t => t.key === job.key)?.summary : '') || `PR #${job.pr} delivery`, phase: wait ? wait.phase : retry ? 'Read retry scheduled' : deliveryLabel(job), detail: wait ? readableCause([wait.summary], 240, wait.next) : job.status === 'working' ? `The team is working on ${deliveryLabel(job).replace(/^Working on /, '')}.` : readablePreview(queueDetail(job, repository, project), 480, next), next, at: job.requestedAt || '', pr: job.pr, prUrl: job.prUrl, paused: paused(project), blockedBy: ciRepair ? [ciRepair] : job.dependsOnPR ? [(snapshot.teamQueue || []).find(row => row.project === project && row.job.pr === job.dependsOnPR)?.job.key || ''].filter(Boolean) : [], waitingOnPrerequisite: !!(job.dependsOnPR || unmet), group: unmet ? 'waiting' : wait ? 'stopped' : retry ? 'queued' : ['working', 'watching'].includes(job.status) ? 'active' : job.status === 'queued' ? 'queued' : 'stopped' });
    }
    for (const [identity, { project, projectName, review: r }] of reviews) {
        // Delivery owns the current state, including completed delivery. An old intake
        // decision cannot become a second queue card for that project-qualified issue.
        const dependencies = prerequisiteKeys(r);
        if (dependencies.length && !jobs.has(identity)) {
            rows.push({ id: `intake:${r.id}`, project, projectName, key: r.key, title: r.summary, phase: `Blocked by ${dependencies.join(', ')}`, detail: readablePreview(r.detail, 480), at: r.queuedAt, pr: 0, prUrl: '', paused: paused(project), group: 'waiting', blockedBy: dependencies });
            continue;
        }
        if (jobs.has(identity) || !['queued', 'working', 'blocked', 'interrupted'].includes(r.status) || r.status !== 'working' && !r.workRequested)
            continue;
        const retry = r.retry?.nextAt, next = intakeAction(r);
        rows.push({ id: `intake:${r.id}`, project, projectName, key: r.key, title: r.summary, phase: retry ? 'Read retry scheduled' : r.status === 'working' ? r.workRequested ? 'Morgan is checking ownership' : 'Morgan is reporting on this assignment' : r.status === 'queued' ? 'Queued for Morgan’s ownership check' : 'Intake stopped · needs team follow-up', detail: readablePreview(r.detail, 480, next), next, at: r.queuedAt, pr: 0, prUrl: '', paused: paused(project), group: retry ? 'queued' : r.status === 'working' ? 'active' : r.status === 'queued' ? 'queued' : 'stopped' });
    }
    const maintenance = snapshot.maintenance?.runs.at(-1), project = snapshot.project;
    if (maintenance?.blockerFollowup && project) {
        const f = maintenance.blockerFollowup, key = maintenanceIssue(maintenance, project.repository);
        if (key && !rows.some(r => r.project === project.id && r.key === key))
            rows.push({ id: `maintenance:${maintenance.id}`, project: project.id, projectName: project.name, key, title: snapshot.github?.issues.find(i => i.key === key)?.title || 'Project maintenance', phase: f.status === 'completed' ? `Refresh waiting on GH-${f.issue}` : f.status === 'working' ? 'Morgan is routing the source repair' : f.status === 'queued' ? 'Source repair handoff queued' : 'Source repair assignment unconfirmed', detail: readablePreview(f.detail, 480), at: maintenance.endedAt, pr: 0, prUrl: '', paused: paused(project.id), group: f.status === 'completed' ? 'waiting' : f.status === 'working' ? 'active' : f.status === 'queued' ? 'queued' : 'stopped', blockedBy: f.issue ? [`GH-${f.issue}`] : [] });
    }
    else if (maintenance && !maintenance.retirement && project && ['blocked', 'interrupted'].includes(maintenance.status)) {
        const key = maintenanceIssue(maintenance, project.repository);
        if (key && !rows.some(r => r.project === project.id && r.key === key)) {
            const next = maintenanceAction(maintenance, snapshot.workLog);
            rows.push({ id: `maintenance:${maintenance.id}`, project: project.id, projectName: project.name, key, title: snapshot.github?.issues.find(i => i.key === key)?.title || 'Project maintenance', phase: next ? 'Maintenance check pending' : 'Maintenance stopped', detail: readablePreview(maintenance.steps.at(-1)?.result.summary || maintenance.error, 480, next), next, at: maintenance.endedAt, pr: 0, prUrl: '', paused: paused(project.id), group: next ? 'queued' : 'stopped' });
        }
    }
    const rank = { active: 0, queued: 1, waiting: 2, stopped: 3 };
    for (const row of rows) {
        const kind = row.id.startsWith('delivery:') ? 'delivery' : row.id.startsWith('intake:') ? 'intake' : undefined;
        const deliveryRow = kind === 'delivery' ? jobs.get(`${row.project}:${row.key}`) : undefined;
        const delivery = deliveryRow?.job;
        if (delivery && parkedProviderWait(delivery)) {
            row.phase = 'Blocked on board · upstream wait';
            row.next = deliveryAction(delivery, undefined, pickupOf(row.project));
            row.detail = `Saved blocker (${officeTime(delivery.parked!.at, 'second')}): ${readableCause([delivery.parked!.reason], 480, row.next)}`;
            row.group = 'stopped';
            continue;
        }
        const item = snapshot.progression?.find(item => item.work.projectId === row.project && item.work.kind === kind && item.work.id === row.id.slice(row.id.indexOf(':') + 1));
        const writer = deliveryRow?.writerRecovery;
        const state = item?.eligibility.state;
        const dependency = item ? item.eligibility.cause === 'dependency' : row.waitingOnPrerequisite;
        if (writer && !dependency && !row.blockedBy?.length && !delivery?.retry?.nextAt &&
            (writer.queuedWait ? state === 'waiting' : !state || state === 'blocked')) {
            row.writerRecovery = writer;
            row.waitingOnPrerequisite = false;
            row.phase = writer.phase;
            row.detail = readableCause([writer.detail], Number.POSITIVE_INFINITY, writer.next);
            row.next = writer.next;
            row.group = writer.queuedWait ? 'waiting' : 'stopped';
            continue;
        }
        if (!item)
            continue;
        row.group = item.eligibility.state === 'running' ? 'active' : item.eligibility.state === 'runnable' ? 'queued' : item.eligibility.state === 'waiting' ? 'waiting' : 'stopped';
        if (delivery)
            row.waitingOnPrerequisite = !!(delivery.dependsOnPR || item.eligibility.cause === 'dependency' ||
                (delivery.prerequisites?.length && item.eligibility.state === 'waiting' && item.eligibility.nextCheckAt));
        if (['blocked', 'waiting'].includes(item.eligibility.state)) {
            const job = kind === 'delivery' ? jobs.get(`${row.project}:${row.key}`)?.job : undefined;
            // Compare the saved originals, not a preview, so a scheduler copy cut at 240 characters always meets its whole sentence.
            const review = kind === 'intake' ? reviews.get(`${row.project}:${row.key}`)?.review : undefined;
            const blocker = job && ['blocked', 'interrupted'].includes(job.status) ? job.parked?.reason || queueDetail(job, deliveryRow?.repository, row.project) : review?.detail ?? row.detail;
            const readable = readableBlocker({ causes: [blocker, item.eligibility.reason], owner: item.eligibility.owner, next: row.next });
            row.detail = readable.cause;
            row.next = readable.action;
        }
    }
    for (const row of rows) {
        const delivery = jobs.get(row.project + ':' + row.key);
        const progress = delivery?.progress;
        if (!delivery || !progress || row.id !== 'delivery:' + delivery.job.id) continue;
        row.group = progress.state === 'working' ? 'active' : progress.state === 'queued' ? 'queued' :
            progress.state === 'waiting' ? 'waiting' : 'stopped';
        row.phase = progress.phase;
        if (delivery.writerRecovery && delivery.writerRecovery.phase === progress.phase)
            row.writerRecovery = delivery.writerRecovery;
        row.next = progress.next;
        const detail = delivery.job.status === 'completed' ? progress.cause :
            delivery.job.status === 'working' && progress.state !== 'working' ? '' : row.detail;
        row.detail = progress.cause
            ? joinSentences([readableCause([progress.cause, detail], Number.POSITIVE_INFINITY, progress.next), progress.operation])
            : [detail, progress.operation].filter(Boolean).join(' ');
    }
    // Keep the originating blocker alongside the current dependency or read-back action.
    for (const row of rows) {
        const job = jobs.get(`${row.project}:${row.key}`)?.job;
        const step = job && row.id === `delivery:${job.id}` && activeImplementRefusal(job);
        if (!step || !job) continue;
        if (job.parked?.published) {
            const readable = readableBlocker({ causes: [refusalDetail(step)], next: job.parked.instruction });
            row.detail = readable.cause;
            row.next = readable.action;
            continue;
        }
        const writer = jobs.get(`${row.project}:${row.key}`)?.writerRecovery;
        const progression = snapshot.progression?.find(item => item.work.projectId === row.project &&
            item.work.kind === 'delivery' && item.work.id === job.id)?.eligibility;
        const current = progression && ['blocked', 'waiting'].includes(progression.state);
        const readable = readableBlocker({ causes: [refusalDetail(step, job.detail), writer?.detail, current && progression.reason],
            next: writer?.next || row.next });
        row.detail = readable.cause;
        row.next = readable.action;
    }
    // A local Jira/Azure ticket's own stop is the cause its progress shows (ticket-progress.ts); its intake card keeps it too.
    for (const row of rows) {
        const ticket = localJiraStop(snapshot, row);
        if (ticket) row.detail = readableCause([ticket.blocker, row.detail], Number.POSITIVE_INFINITY, row.next);
    }
    for (const jira of snapshot.jiraQueueProgress || []) {
        const previous = rows.findIndex(row => row.project === jira.project && row.key === jira.key);
        if (previous >= 0) rows.splice(previous, 1);
        const {state, phase, next, cause} = jira.progress;
        if (state === 'passed') continue;
        rows.push({id: 'jira:' + jira.key, project: jira.project, projectName: jira.projectName, key: jira.key,
            title: jira.title, phase, detail: cause ?? next, ...(cause !== undefined && next ? {next} : {}),
            at: jira.at, pr: 0, prUrl: '', paused: paused(jira.project),
            group: state === 'working' ? 'active' : state === 'blocked' ? 'stopped' : state === 'queued' ? 'queued' : 'waiting'});
    }
    return rows.sort((a, b) => rank[a.group] - rank[b.group] || (a.at || '').localeCompare(b.at || ''));
}
