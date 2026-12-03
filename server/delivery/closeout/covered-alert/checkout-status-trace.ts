import { isDeepStrictEqual } from 'node:util';
import { HistoryRefusal } from './history-budget';

type TraceEvent = { event: string; sid: string; argv?: unknown; name?: unknown; code?: unknown; evt?: unknown };

const passive = new Set(['cmd_ancestry', 'def_repo', 'cmd_mode', 'region_enter', 'region_leave', 'data', 'data_json',
    'thread_start', 'thread_exit']);

/** A zero exit alone is insufficient. Git may fall back after an optional helper cannot start. */
export function assertCompleteStatusTrace(stderr: string, argv: readonly string[]) {
    const incomplete = () => new HistoryRefusal('Candidate status did not establish complete helper-free cleanliness.');
    if (!stderr.endsWith('\n') || stderr.includes('\ufffd')) throw incomplete();
    let events: TraceEvent[];
    try {
        events = stderr.slice(0, -1).split('\n').map(line => JSON.parse(line));
    } catch { throw incomplete(); }
    if (events.some(row => !row || typeof row.event !== 'string' || typeof row.sid !== 'string' || !row.sid))
        throw incomplete();
    if (events.some(row => /^(?:child_|exec)/.test(row.event)))
        throw new HistoryRefusal('Candidate status attempted a subprocess. Checkout cleanliness is unverified.');
    const [version, start] = events, end = events.at(-1);
    const exitIndex = events.findIndex(row => row.event === 'exit');
    if (version?.event !== 'version' || (version.evt !== '2' && version.evt !== '3') || start?.event !== 'start' ||
        !isDeepStrictEqual(start.argv, argv) || exitIndex < 3 || events[exitIndex].code !== 0 ||
        end?.event !== 'atexit' || end.code !== 0 || events.some(row => row.sid !== version.sid)) throw incomplete();
    // Apple Git's v3 emits one passive JSON telemetry record during exit handling.
    const epilogue = events.slice(exitIndex + 1, -1);
    if (epilogue.length > 1 || epilogue.some(row => version.evt !== '3' || row.event !== 'data_json')) throw incomplete();
    const body = events.slice(2, exitIndex);
    if (body.filter(row => row.event === 'cmd_name' && row.name === 'status').length !== 1 ||
        body.some(row => !passive.has(row.event) && !(row.event === 'cmd_name' && row.name === 'status')))
        throw incomplete();
}
