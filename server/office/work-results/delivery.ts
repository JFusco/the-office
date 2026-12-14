import type { WorkTime } from '../../../src/shared';
import { validTicket } from '../ticket-key';
import { commit, hash, type Member } from './contract';
import { group } from './group';
import { limitFindings, type Transition } from './transitions';
import type { ResultsWindow } from './window';
import type { observations } from './checks';
import type { ExaminedJob } from './scan';

const reviewStages = new Set(['review', 'lead-pr', 'review-refused', 'repair-diagnosis']);
type FindingStatus = Member['findings'][number]['status'];

function boundRetry(w: ResultsWindow, job: ExaminedJob) {
    const retry = job.retry, binding = retry?.binding;
    if (!binding) return false;
    if (binding.job === job.id && binding.stop === job.stop?.at && w.date(binding.stop, Infinity) &&
        typeof binding.stage === 'string' && binding.stage && binding.stage === retry.stage && binding.stage === job.stage &&
        binding.head === retry.head && binding.head === job.head && commit.safeParse(binding.head).success) return true;
    return w.invalid();
}

export function delivery(w: ResultsWindow, job: ExaminedJob, log: Map<string, WorkTime | null>, lookup: ReturnType<typeof observations>) {
    const incidentId = w.ref('delivery', job.id), members: Member[] = [];
    const start = w.date(job.requestedAt);
    const fallback = start && w.date(job.updatedAt || job.requestedAt);
    // A null opening is dated history that can support a repair but cannot be emitted.
    const opened = new Map<string, Member | null>();
    const transitions: Transition[] = [];

    // The scan visits newest first. Compare findings in recorded attempt order.
    for (let i = job.steps.length - 1; i >= 0; i--) {
        const step = job.steps[i], result = step.result;
        const worker = step.workerId ? log.get(step.workerId) : undefined;
        const linked = worker && worker.ticket === job.key && worker.requestId === job.id ? worker : undefined;
        if (step.workerId === null || (step.workerId && !linked)) w.invalid();
        if (linked && !linked.endedAt && linked.startedAt !== undefined && !w.date(linked.startedAt)) { w.invalid(); continue; }
        const at = linked?.endedAt ? w.date(linked.endedAt) : fallback;
        if (!result || !['blocked', 'reroute', 'passed', 'failed'].includes(result.outcome)) { w.invalid(); continue; }
        let status: Member['status'] = result.outcome;
        if (linked && !linked.completionAccepted && (linked.status === 'failed' || linked.status === 'blocked' || linked.status === 'interrupted')) status = linked.status;
        if (linked && status === 'passed' && linked.status !== 'completed' && !linked.completionAccepted) { w.invalid(); continue; }
        if (!at) {
            w.invalid();
            if (!w.date(linked?.endedAt, Infinity)) continue;
        }

        const byId = new Map<string, FindingStatus | null>();
        for (const finding of step.findings) {
            if (typeof finding.id !== 'string' || !finding.id || finding.id.length > 256 ||
                !['open', 'fixed', 'verified'].includes(finding.status)) {
                if (at) w.invalid();
                continue;
            }
            const prior = byId.get(finding.id);
            if (prior === null) continue;
            if (prior && prior !== finding.status) {
                byId.set(finding.id, null);
                if (at) w.invalid();
            } else byId.set(finding.id, finding.status);
        }

        const member: Member | null = at ? {
            source: reviewStages.has(step.stage) ? 'review' : 'worker', status, at, findings: [], fallback: !linked?.endedAt,
        } : null;
        if (member && commit.safeParse(result.commit).success) member.commit = result.commit;
        for (const [id, findingStatus] of byId) {
            const ref = hash(incidentId, id);
            if (!findingStatus) { opened.delete(ref); continue; }
            member?.findings.push({ ref, status: findingStatus });
            if (findingStatus === 'open') {
                opened.set(ref, member);
                continue;
            }
            const opening = opened.get(ref);
            if (opening !== undefined && member && status === 'passed') transitions.push({ ref, opening, closing: member });
            opened.delete(ref);
        }
        if (member) members.push(member);
    }

    const openings = limitFindings(w, members, transitions);
    const retry = boundRetry(w, job);
    const stopStatus = job.status === 'blocked' || job.status === 'interrupted' ? job.status : undefined;
    const stopAt = job.stop?.at;
    const jobMembers: Member[] = [];
    for (const status of [stopStatus, job.repair || retry ? 'repair' : undefined] as const) {
        if (!status) continue;
        if (!fallback || (status !== 'repair' && stopAt !== undefined && !w.date(stopAt))) { w.invalid(); continue; }
        jobMembers.push({ source: 'worker', status, at: fallback, fallback: true, findings: [] });
    }
    const current = group(w, 'delivery', incidentId, members, jobMembers, openings);
    if (!current) return;
    if (typeof job.key === 'string' && job.key.length <= 256 && validTicket({ id: w.project, provider: 'github' }, job.key)) {
        current.ticketRef = w.ref('ticket', job.key);
    }
    if (Number.isSafeInteger(job.pr) && job.pr > 0 && commit.safeParse(job.head).success) {
        current.pr = job.pr;
        current.head = job.head;
        current.checks = lookup(job.pr, job.head);
    } else if (job.pr !== undefined && job.pr !== 0 && w.coverage.github === 'fresh') {
        w.coverage.github = 'partial';
    }
    return current;
}
