import { isDeepStrictEqual } from 'node:util';
import type { DailyCTOReport, DailyCTOResult, DailyGoalUpdate, ProjectGoal } from '../../src/shared';
import type { OfficeEntry } from '../scheduling/scheduled-work';
import { collectCTOFacts } from './cto-collector';

function repeats(goal: ProjectGoal, update: DailyGoalUpdate) {
    const saved = goal.progress;
    return saved && update.expectedUpdatedAt === goal.updatedAt && (!update.status || update.status === goal.status) &&
        update.progress === saved.note && isDeepStrictEqual(update.blockers, saved.blockers) &&
        isDeepStrictEqual(update.evidence, saved.evidence) && isDeepStrictEqual(update.linkedWork, saved.linkedWork);
}

/** Run before any PM request or goal application, including replay of a saved assessment. */
export function dailyGoalCoverage(report: DailyCTOReport, result: DailyCTOResult, entries: OfficeEntry[]) {
    const proposals = new Map<string, DailyGoalUpdate>(), unchanged = new Set<string>(), fingerprints = new Map<string, string>();
    for (const update of result.updates) {
        const key = `${update.projectId}:${update.goalId}`;
        if (proposals.has(key)) throw new Error('Duplicate goal proposal');
        proposals.set(key, update);
    }
    for (const project of (report.facts as ReturnType<typeof collectCTOFacts>).projects) {
        let current: typeof project | undefined;
        for (const goal of project.goals) {
            if (goal.mapping !== 'mapped' || goal.projectId !== project.projectId) continue;
            const key = `${project.projectId}:${goal.id}`, update = proposals.get(key);
            const needsEvidence = result.evidenceRequests?.some(request => request?.projectId === project.projectId &&
                Array.isArray(request.goals) && request.goals.some(item => item?.goalId === goal.id));
            if (project.reviewFingerprint && !needsEvidence) {
                fingerprints.set(key, project.reviewFingerprint);
                if (project.unchangedGoalIds?.includes(goal.id) && (!update || repeats(goal, update))) {
                    const entry = entries.find(entry => entry.store.project.id === project.projectId);
                    if (entry) current ??= collectCTOFacts([entry], entry.store.clock.now().toISOString()).projects[0];
                    if (current?.reviewFingerprint === project.reviewFingerprint && current.unchangedGoalIds.includes(goal.id) &&
                        isDeepStrictEqual(current.goals.find(item => item.id === goal.id), goal)) unchanged.add(key);
                }
            }
            if (!update && !unchanged.has(key))
                throw new Error(`Daily assessment omitted goal ${key}; include an evidence-gap update when progress is unknown`);
        }
    }
    return { unchanged, fingerprints };
}
