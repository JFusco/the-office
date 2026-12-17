import { createHash } from 'node:crypto';
import { hasCurrentGoalReview } from './goal-reviews';
import { initiativeFacts } from '../initiative/view';
import type { OfficeEntry } from '../scheduling/scheduled-work';
import { goalEvidenceFingerprint, projectPRFacts } from './goal-reporting';
import { answersGoalEvidenceRequest } from './goal-evidence-answer';
import { uncertainEvidenceNotice } from './uncertain-evidence-notice';
import { boundedIntake, boundedJobs, boundedMaintenance, boundedTime, goalReferences } from './fact-bounds';
export function collectCTOFacts(entries: OfficeEntry[], collectedAt: string) {
    return { collectedAt, projects: entries.map(({ store, engine }) => {
        const pullRequests = projectPRFacts(store), goals = store.state.goals || [], refs = goalReferences(goals, store.project.id);
        const intakeRows = store.state.coordination?.listener.reviews || [];
        const jobRows = store.state.coordination?.jobs || [];
        const maintenanceRows = store.state.maintenance?.runs || [];
        const updates = store.state.messages.filter(message => ['pm', 'developer', 'lead', 'qa'].includes(message.from) && message.status === 'answered' && !message.error && (!message.contextProject || message.contextProject === store.project.id) && (message.receipts.every(receipt => receipt.verified && !receipt.uncertain) || answersGoalEvidenceRequest(store, message))).sort((a, b) => Number(!!a.goalReport) - Number(!!b.goalReport)).slice(-20);
        const facts = {
            projectId: store.project.id, project: store.project.name, paused: store.state.paused, draining: !!store.state.draining,
            sourceVersion: store.state.revision, providerObservedAt: pullRequests.observedAt, providerError: pullRequests.error,
            pullRequests, goalEvidenceInputFingerprint: goalEvidenceFingerprint(store, pullRequests),
            deliveryUpdates: updates.map(({ id, from, ticket, createdAt, body, goalReport, receipts }) => ({ id, from, ticket, createdAt, body: (uncertainEvidenceNotice(receipts) + body).slice(0, 4000), goalReport })),
            employeeInitiative: initiativeFacts(store),
            goals, assignments: store.state.coordination?.listener.assigned || [],
            intake: boundedIntake(intakeRows),
            jobs: boundedJobs(jobRows, refs),
            tickets: store.state.tickets.map(({ key, summary, stage, activity, blocker, updated, commit, results }) => ({ key, summary, stage, activity, blocker, version: updated, head: commit, acceptance: results['staging-qa'] || null })),
            maintenance: boundedMaintenance(maintenanceRows, refs),
            latestCompletedMaintenance: maintenanceRows.filter(run => run.status === 'completed').at(-1)?.id || '',
            operationalInformation: 'Time, assignment and general health gaps are operational context; only goal-specific functional impediments belong in goal blockers.',
            health: { workers: store.state.workLog?.filter(work => ['running', 'stopping'].includes(work.status)).map(({ id, role, status, lastHeartbeatAt }) => ({ id, role, status, lastHeartbeatAt })) || [], busy: engine.busy, it: store.state.it?.reports.at(-1) || null },
            time: { entries: boundedTime(store.state.coordination?.time?.entries || [], collectedAt), pending: store.state.coordination?.time?.publications?.filter(publication => !['verified', 'not-landed'].includes(publication.status)) || [] },
            evidenceGaps: [!pullRequests.observedAt ? 'No confirmed provider observation' : '', store.state.coordination?.listener.error || ''].filter(Boolean),
        };
        // PM request deduplication intentionally excludes PM answers. A repeat review must also
        // account for those answers and delivery evidence, without hashing poll or clock churn.
        const age = Date.parse(collectedAt) - Date.parse(pullRequests.observedAt);
        const intakeById = new Map(intakeRows.map(row => [row.id, row.detail || '']));
        const jobsById = new Map(jobRows.map(row => [row.id, row.detail || '']));
        const maintenanceById = new Map(maintenanceRows.map(row => [row.id, row]));
        const clippedWork = facts.intake.some(row => row.detail !== intakeById.get(row.id)) ||
            facts.jobs.some(row => row.detail !== jobsById.get(row.id)) ||
            facts.maintenance.some(row => {
                const source = maintenanceById.get(row.id)!;
                return row.error !== (source.error || '') ||
                    (row.latestResult?.ledger || '') !== (source.steps.at(-1)?.result?.ledger || '');
            });
        const visiblePRs = new Set(pullRequests.prs.map(pr => String(pr.id)));
        const citedPRs = new Set(refs.filter(ref => ref.kind === 'pr').map(ref => ref.id));
        const omittedCitation = store.project.provider === 'azure' &&
            store.state.azure.prs.some(pr => citedPRs.has(String(pr.id)) && !visiblePRs.has(String(pr.id)));
        const complete = age >= 0 && age <= 150000 && !facts.evidenceGaps.length && !pullRequests.error &&
            !(store.project.provider === 'github' && store.state.github?.observationFailure) &&
            !pullRequests.gaps?.length && !pullRequests.prs.some(pr => pr.descriptionTruncated) &&
            !pullRequests.deployed?.some(item => item.stale) && !pullRequests.documents?.some(doc => doc.stale || doc.error || doc.truncated) &&
            !updates.some(message => message.body.length > 4000 || uncertainEvidenceNotice(message.receipts)) &&
            !clippedWork && !omittedCitation;
        const { goalEvidenceInputFingerprint, deliveryUpdates, employeeInitiative, assignments, intake, jobs, tickets, maintenance, latestCompletedMaintenance, paused, draining } = facts;
        const reviewFingerprint = complete ? createHash('sha256').update(JSON.stringify({
            goalEvidenceInputFingerprint, deliveryUpdates, employeeInitiative, assignments, intake, jobs, tickets, maintenance, latestCompletedMaintenance, paused, draining,
        })).digest('hex') : '';
        const unchangedGoalIds = goals.filter(goal => hasCurrentGoalReview(store, goal, reviewFingerprint)).map(goal => goal.id);
        return { ...facts, reviewFingerprint, unchangedGoalIds };
    }) };
}
