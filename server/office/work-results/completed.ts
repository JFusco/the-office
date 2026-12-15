import { commit } from './contract';
import type { ExaminedJob } from './scan';
import type { WorkerHistory } from './worker';

// The harness saves a report before accepting its commit. Require the resulting
// head and stage advancement, and bind an update to the PR candidate it followed.
export function acceptedWriter(job: ExaminedJob, history: WorkerHistory) {
    if (!job.stage || !commit.safeParse(job.head).success) return;
    const validated = new Map(history.reports.map(report => [report.step, report]));
    // Snapshots are newest first. A later review proves stage advancement even
    // when another handoff has already returned the job to the writer.
    const advanced = new Set<ExaminedJob['steps'][number]>();
    let acceptedAt: string | undefined;
    for (const step of job.steps) {
        const report = validated.get(step);
        if (step.stage === 'review' || step.stage === 'lead-pr') {
            if (report?.visible && report.status === 'passed' && report.result.commit === job.head)
                acceptedAt = report.at;
        } else if (step.stage === 'update-base' || step.stage === 'implement') {
            if (acceptedAt && report && report.at <= acceptedAt) advanced.add(step);
            acceptedAt = undefined;
        }
    }
    let reviewed: WorkerHistory['reports'][number] | undefined;
    for (let i = job.steps.length - 1; i >= 0; i--) {
        const step = job.steps[i], report = validated.get(step);
        // A missing or incompatible worker breaks the chain to an older PR.
        if (step.stage === 'lead-pr') reviewed = report;
        if (!report) continue;
        const { result, status, visible, at, start } = report;
        if (report.fallback || !visible || status !== 'passed' || result.commit !== job.head ||
            (step.stage === job.stage && !advanced.has(step)) ||
            (step.stage !== 'implement' && step.stage !== 'update-base')) continue;
        const from = step.stage === 'implement' ? job.candidateBase : reviewed?.result.commit;
        const reviewedAt = step.stage === 'update-base' && reviewed && !reviewed.fallback ? reviewed.at : undefined;
        return { stage: step.stage, from, reviewedAt, at, start };
    }
}

export function completedAfter(writer: ReturnType<typeof acceptedWriter>, stage: string, from: string, at: string) {
    return writer && writer.stage === stage && writer.from === from && writer.at > at &&
        (!writer.start || writer.start >= at) && (!writer.reviewedAt || writer.reviewedAt <= at);
}
