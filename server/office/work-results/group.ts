import type { Member, Incident } from './contract';
import type { limitFindings } from './transitions';
import type { ResultsWindow } from './window';

const memberLimit = 16;

export function group(
    w: ResultsWindow, source: Incident['source'], incidentId: string, rows: Member[],
    required: Member[] = [], findings?: ReturnType<typeof limitFindings>,
): Incident | undefined {
    rows.push(...required);
    if (!rows.some(row => row.status !== 'passed')) return;
    rows.sort((a, b) => {
        const byTime = b.at.localeCompare(a.at);
        if (byTime || source === 'delivery') return byTime;
        return a.status.localeCompare(b.status) || Number(a.fallback) - Number(b.fallback);
    });
    let members = rows;
    const partial = new Map<Member, Member>();
    if (rows.length > memberLimit) {
        w.coverage.limited = true;
        const keep = new Set(required);
        const failure = rows.find(row => !keep.has(row) && row.status !== 'passed' && row.status !== 'repair');
        if (failure) keep.add(failure);

        function retainRepair(row: Member, direct: Iterable<Member> | undefined) {
            // Set iteration visits newly added openings. Reserve the chain only if it fits.
            const needed = new Set([row]);
            for (const member of needed) {
                const support = member === row ? direct : findings?.openings.get(member);
                for (const opening of support ?? []) {
                    if (keep.has(opening) || needed.has(opening)) continue;
                    if (keep.size + needed.size === memberLimit) return false;
                    needed.add(opening);
                }
            }
            for (const member of needed) keep.add(member);
            return true;
        }
        for (const row of rows) {
            if (keep.size === memberLimit) break;
            if (row.status !== 'repair' || keep.has(row)) continue;
            const openings = findings?.openings.get(row);
            if (!retainRepair(row, openings) && openings && openings.size > 1) {
                // Retry in closing order, keeping the chosen opening's full dependencies.
                for (const opening of openings) {
                    if (!retainRepair(row, [opening])) continue;
                    partial.set(row, opening);
                    break;
                }
            }
            if (source === 'maintenance') break;
        }
        for (const row of rows) {
            if (keep.size === memberLimit) break;
            if (source === 'delivery' && row.status === 'repair') continue;
            keep.add(row);
        }
        members = rows.filter(row => keep.has(row));
    }
    findings?.apply(members, partial);
    return { source, incidentId, at: rows[0].at, members, checks: [] };
}
