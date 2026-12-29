import type { TimeEntry, TimeLedgerState, TimePublication } from '../../src/shared';
import type { Store } from '../store/store';
import { clearUnsent, unsentDay } from './unsent-time';

type Board = { key: string; boardId: string; itemId: string; fieldId: string; current: number | null };
const total = (baseline: number, seconds: number) => Number((baseline + seconds / 3600).toFixed(4));
const sameRevision = (day: TimeEntry, row: TimePublication['covered'][number]) =>
    day.id === row.id && (day.revision ?? 1) === row.revision && day.seconds === row.seconds;

function coverageSeconds(covered: TimePublication['covered']) {
    if (!Array.isArray(covered) || !covered.length ||
        !covered.every(row => typeof row?.id === 'string' && row.id.trim() && Number.isSafeInteger(row.revision) && row.revision > 0 &&
            Number.isSafeInteger(row.seconds) && row.seconds >= 0) || new Set(covered.map(row => row.id)).size !== covered.length)
        throw Error('Board hours require unique, complete day revisions');
    const seconds = covered.reduce((sum, row) => sum + row.seconds, 0);
    if (!Number.isSafeInteger(seconds)) throw Error('Board hours total is invalid');
    return seconds;
}

/** The number sent and the evidence retained must describe the same snapshot. */
export function boardHours(ledger: TimeLedgerState, key: string, baseline: number) {
    const covered = ledger.entries.filter(day => day.key === key)
        .map(day => ({ id: day.id, revision: day.revision ?? 1, seconds: day.seconds }));
    const hours = total(baseline, coverageSeconds(covered));
    return { covered, hours };
}

function sameTarget(store: Store, board: Board, publication: TimePublication) {
    const saved = store.state.coordination?.time?.baselines?.[board.key];
    const payload = publication.payload as { project?: string; item?: string; field?: string; hours?: number } | null;
    return publication.provider === 'github' && publication.projectId === store.project.id && publication.key === board.key
        && !!board.itemId && !!board.fieldId && !!board.boardId && publication.itemId === board.itemId && publication.fieldId === board.fieldId
        && !!saved && saved.itemId === board.itemId && Number.isFinite(saved.baseline) && publication.baseline === saved.baseline
        && (payload?.project === undefined || payload.project === board.boardId)
        && (payload?.item === undefined || payload.item === board.itemId)
        && (payload?.field === undefined || payload.field === board.fieldId)
        && (payload?.hours === undefined || payload.hours === publication.intendedValue);
}

function fullReceipt(publication: TimePublication, board: Board) {
    const payload = publication.payload as Record<string, unknown> | null;
    return payload?.project === board.boardId && payload.item === board.itemId &&
        payload.field === board.fieldId && payload.hours === publication.intendedValue;
}

/** A matching number can complete an old build's unfinished settlement or a late first write only with its full receipt. */
export function settlePreviousHours(store: Store, entry: TimeEntry, board: Board) {
    const ledger = store.state.coordination!.time!;
    const last = ledger.publications?.filter(row => row.key === board.key).at(-1);
    if (!last) return false;
    if (!sameTarget(store, board, last)) throw Error('Board hours changed outside the Office; reconcile before overwriting');
    if (board.current !== last.intendedValue || !fullReceipt(last, board)) return false;
    const missed = (last as TimePublication & { notLanded?: { by: string } }).notLanded;
    const late = last.status === 'not-landed' && missed?.by === 'office' && last.previousValue !== board.current;
    if (!late && !(last.status === 'verified' && (entry.status === 'pending' || unsentDay(ledger, entry)) &&
        last.covered?.some(row => row && sameRevision(entry, row)))) return false;
    settleBoardHours(store, board, last);
    return true;
}

/** Confirm one attempted absolute total. Never project the board value onto a newer revision or another ticket. */
export function settleBoardHours(store: Store, board: Board, publication: TimePublication) {
    const ledger = store.state.coordination!.time!, saved = ledger.baselines?.[board.key];
    const { covered, intendedValue, status } = publication;
    const previous = status === 'verified' ? intendedValue : publication.previousValue;
    if (!sameTarget(store, board, publication) || !saved || saved.lastWritten !== previous || intendedValue !== board.current ||
        !publication.id || ledger.publications?.filter(row => row.id === publication.id).length !== 1 ||
        ledger.publications.filter(row => row.key === board.key).at(-1) !== publication)
        throw Error('Frozen board hours evidence is incomplete or has changed');
    const seconds = coverageSeconds(covered);
    // Some single-day records predate the full GraphQL payload. Never infer multi-day ownership from those.
    if (covered.length > 1 && !fullReceipt(publication, board)) throw Error('Board hours payload is incomplete');
    const days = new Map(ledger.entries.filter(day => day.key === board.key).map(day => [day.id, day]));
    if (total(saved.baseline, seconds) !== intendedValue || covered.some(row => !days.has(row.id)))
        throw Error('Frozen board hours coverage does not match the attempted total');

    const posted = status === 'dispatching';
    const detail = posted
        ? `${seconds}s of measured Office work attributed to Joe; board total ${intendedValue}h. Baseline ${saved.baseline}h preserved.`
        : `Exact attempted board value ${intendedValue}h verified by read-back; no write repeated.`;
    store.transaction(() => {
        saved.lastWritten = intendedValue;
        publication.status = 'verified';
        for (const row of covered) {
            const day = days.get(row.id)!;
            if (day.status === 'excluded' || day.status === 'posted') continue;
            if (!sameRevision(day, row)) {
                if (day.status === 'posting' && posted || day.status === 'uncertain' && status === 'uncertain') {
                    day.status = 'pending';
                    day.detail = 'Newer measured work is pending board hours sync.';
                }
                continue;
            }
            Object.assign(day, { status: 'posted', detail, url: store.project.githubProject!.url });
            clearUnsent(day);
        }
        if (posted) store.emit('time-posted', `${board.key}: ${intendedValue} hours verified on the project board.`, 'pm', board.key);
        else store.emit('time-reconciled', detail, 'pm', board.key);
    });
}
