import { initiativeFacts } from '../initiative/view';
import type { OfficeEntry } from '../scheduling/scheduled-work';
import { goalEvidenceFingerprint, projectPRFacts } from './goal-reporting';
import { answersGoalEvidenceRequest } from './goal-evidence-answer';
import { uncertainEvidenceNotice } from './uncertain-evidence-notice';
import { boundedIntake, boundedJobs, boundedMaintenance, boundedTime, goalReferences } from './fact-bounds';
export function collectCTOFacts(entries: OfficeEntry[], collectedAt: string) {
    return { collectedAt, projects: entries.map(({ store, engine }) => ({
            projectId: store.project.id, project: store.project.name, paused: store.state.paused, draining: !!store.state.draining,
            sourceVersion: store.state.revision, providerObservedAt: (store.project.provider === 'github' ? store.state.github : store.state.azure)?.observedAt || '',
            providerError: (store.project.provider === 'github' ? store.state.github : store.state.azure)?.error || '',
            pullRequests: projectPRFacts(store), goalEvidenceInputFingerprint: goalEvidenceFingerprint(store),
            deliveryUpdates: store.state.messages.filter(message => ['pm', 'developer', 'lead', 'qa'].includes(message.from) && message.status === 'answered' && !message.error && (!message.contextProject || message.contextProject === store.project.id) && (message.receipts.every(receipt => receipt.verified && !receipt.uncertain) || answersGoalEvidenceRequest(store, message))).sort((a, b) => Number(!!a.goalReport) - Number(!!b.goalReport)).slice(-20).map(({ id, from, ticket, createdAt, body, goalReport, receipts }) => ({ id, from, ticket, createdAt, body: (uncertainEvidenceNotice(receipts) + body).slice(0, 4000), goalReport })),
            employeeInitiative: initiativeFacts(store),
            goals: store.state.goals || [], assignments: store.state.coordination?.listener.assigned || [],
            intake: boundedIntake(store.state.coordination?.listener.reviews || []),
            jobs: boundedJobs(store.state.coordination?.jobs || [], goalReferences(store.state.goals || [], store.project.id)),
            tickets: store.state.tickets.map(({ key, summary, stage, activity, blocker, updated, commit, results }) => ({ key, summary, stage, activity, blocker, version: updated, head: commit, acceptance: results['staging-qa'] || null })),
            maintenance: boundedMaintenance(store.state.maintenance?.runs || [], goalReferences(store.state.goals || [], store.project.id)),
            latestCompletedMaintenance: store.state.maintenance?.runs.filter(run => run.status === 'completed').at(-1)?.id || '',
            operationalInformation: 'Time, assignment and general health gaps are operational context; only goal-specific functional impediments belong in goal blockers.',
            health: { workers: store.state.workLog?.filter(work => ['running', 'stopping'].includes(work.status)).map(({ id, role, status, lastHeartbeatAt }) => ({ id, role, status, lastHeartbeatAt })) || [], busy: engine.busy, it: store.state.it?.reports.at(-1) || null },
            time: { entries: boundedTime(store.state.coordination?.time?.entries || [], collectedAt), pending: store.state.coordination?.time?.publications?.filter(publication => !['verified', 'not-landed'].includes(publication.status)) || [] },
            evidenceGaps: [!(store.project.provider === 'github' ? store.state.github : store.state.azure)?.observedAt ? 'No confirmed provider observation' : '', store.state.coordination?.listener.error || ''].filter(Boolean),
        })) };
}
