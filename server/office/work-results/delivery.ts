import { validTicket } from '../ticket-key';
import { commit, hash, type Member } from './contract';
import { group } from './group';
import { jobTimes } from './chronology';
import { jobMembers } from './repair';
import { workerHistory, type WorkerLog } from './worker';
import { limitFindings, type Transition } from './transitions';
import type { ResultsWindow } from './window';
import type { observations } from './checks';
import type { ExaminedJob } from './scan';

const reviewStages = new Set(['review', 'lead-pr', 'review-refused', 'repair-diagnosis']);
type FindingStatus = Member['findings'][number]['status'];

export function delivery(w: ResultsWindow, job: ExaminedJob, log: WorkerLog, lookup: ReturnType<typeof observations>) {
    const incidentId = w.ref('delivery', job.id), members: Member[] = [];
    const dates = jobTimes(w, job);
    const opened = new Map<string, { at: string; member: Member | null }>();
    const transitions: Transition[] = [];

    const history = workerHistory(w, job, dates, log);
    for (const { step, result, status, at, visible, fallback } of history.reports) {
        const byId = new Map<string, FindingStatus | null>();
        for (const finding of step.findings ?? []) {
            if (typeof finding?.id !== 'string' || !finding.id || finding.id.length > 256 ||
                !['open', 'fixed', 'verified'].includes(finding.status)) {
                if (visible) w.invalid();
                continue;
            }
            const prior = byId.get(finding.id);
            if (prior === null) continue;
            if (prior && prior !== finding.status) {
                byId.set(finding.id, null);
                if (visible) w.invalid();
            } else byId.set(finding.id, finding.status);
        }

        const member: Member | null = visible ? {
            source: reviewStages.has(step.stage) ? 'review' : 'worker', status, at, findings: [], fallback,
        } : null;
        if (member && commit.safeParse(result.commit).success) member.commit = result.commit;
        for (const [id, findingStatus] of byId) {
            const ref = hash(incidentId, id);
            if (!findingStatus) { opened.delete(ref); continue; }
            member?.findings.push({ ref, status: findingStatus });
            if (findingStatus === 'open') {
                opened.set(ref, { at, member });
                continue;
            }
            const opening = opened.get(ref);
            if (opening && member && status === 'passed') {
                if (opening.at > at) w.invalid();
                else transitions.push({ ref, opening: opening.member, closing: member });
            }
            opened.delete(ref);
        }
        if (member) members.push(member);
    }

    const openings = limitFindings(w, members, transitions);
    const current = group(w, 'delivery', incidentId, members, jobMembers(w, job, dates, log, history), openings);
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
