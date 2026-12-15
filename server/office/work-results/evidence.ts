import { undated } from './chronology';
import type { Member } from './contract';
import type { ExaminedRun } from './scan';
import type { ResultsWindow } from './window';

function interval(w: ResultsWindow, run: ExaminedRun) {
    const requested = w.date(run.requestedAt, Infinity);
    const start = undated(run.startedAt) ? requested : w.date(run.startedAt, Infinity);
    if (!start || (run.requestedAt !== undefined && (!requested || requested > start))) return;
    const end = w.date(run.endedAt, Infinity);
    if (end) {
        if (!['completed', 'blocked', 'interrupted'].includes(run.status)) return;
        return start <= end ? { start, end } : undefined;
    }
    // Maintenance queues a started run again between stage claims.
    const betweenClaims = run.status === 'queued' && !undated(run.startedAt);
    if (undated(run.endedAt) && (betweenClaims || run.status === 'working')) return { start, end: undefined };
}

// Collect visible and historical evidence from the same interval. Apply exclusions
// only after the run's ancestry is resolved, so an invalid root is counted once.
export function runEvidence(w: ResultsWindow, run: ExaminedRun) {
    const times = interval(w, run);
    const ended = times && w.date(times.start) ? times.end : undefined;
    const stopped = run.status === 'blocked' || run.status === 'interrupted' ? run.status : undefined;
    const members: Member[] = [];
    let recovery: Member | undefined, failureEnd = stopped ? times?.end : undefined;
    let excluded = 0, failedStep = false, missingCompletion = false;
    for (const step of run.steps) {
        const fallback = undated(step.at), status = step.result?.outcome;
        const at = fallback ? times?.end : w.date(step.at, Infinity);
        if (!times || !at || at < times.start || (times.end && at > times.end) ||
            (status !== 'passed' && status !== 'blocked' && status !== 'reroute')) {
            excluded++;
            continue;
        }
        // Even an expired failure needs a known end before another run can recover it.
        if (status !== 'passed') failureEnd = times.end;
        if (fallback ? !ended : !w.date(at)) { excluded++; continue; }
        const member: Member = { source: 'maintenance', status, at, fallback, findings: [] };
        members.push(member);
        if (status !== 'passed') failedStep = true;
        else if (!stopped && !fallback && (!recovery || at > recovery.at)) recovery = member;
    }
    if (stopped || run.status === 'completed') {
        if (ended) {
            const member: Member = { source: 'maintenance', at: ended, status: stopped ?? 'passed', findings: [], fallback: true };
            if (!stopped) recovery = member;
            members.push(member);
        } else if (stopped || failedStep) excluded++;
        else missingCompletion = true;
    }
    return { start: times?.start, failureEnd, members, recovery, excluded, missingCompletion };
}
