import { easternDay } from '../../office/clock';

export const policy = { version: 1, zone: 'America/New_York', latest: 5, days: 30, weeks: 12, months: 12 } as const;

export interface DatedBackup {
    operation: string;
    at: string;
    layout: string;
    deployed: boolean;
}

// Convert local dates to calendar ordinals. A local day can contain 23 or 25 hours.
// Thursday Jan 1 1970 is three days after the Monday that starts its week.
function period(now: number) {
    const date = new Date(easternDay(now));
    const days = date.getTime() / 86400000;
    return { days, weeks: Math.floor((days + 3) / 7), months: date.getUTCFullYear() * 12 + date.getUTCMonth() };
}

/** Return every keep reason. An unsuccessful operation cannot replace a successful representative. */
export function keepPeriods(sets: readonly DatedBackup[], now: Date) {
    const current = period(now.getTime()), retained = new Map<string, string[]>(), seen = new Set<string>();
    const hold = (id: string, reason: string) => retained.set(id, [...(retained.get(id) || []), reason]);
    const ordered = [...sets].sort((a, b) => Date.parse(b.at) - Date.parse(a.at) ||
        (b.operation < a.operation ? -1 : b.operation > a.operation ? 1 : 0));
    let successful = 0;
    for (const [index, set] of ordered.entries()) {
        const previous = ordered[index - 1];
        if (previous && previous.layout !== set.layout) {
            hold(previous.operation, 'layout-change');
            hold(set.operation, 'layout-change');
        }
        if (!set.deployed) {
            hold(set.operation, 'deployment-unverified');
            continue;
        }
        const time = Date.parse(set.at);
        if (time > now.getTime()) {
            hold(set.operation, 'future');
            continue;
        }
        if (successful++ < policy.latest) hold(set.operation, 'latest');
        const calendars = period(time);
        for (const unit of ['days', 'weeks', 'months'] as const) {
            const key = unit + '/' + calendars[unit];
            if (current[unit] - calendars[unit] < policy[unit] && !seen.has(key)) {
                hold(set.operation, unit);
                seen.add(key);
            }
        }
    }
    // A failed deploy at a boundary cannot be the sole copy of a retired layout.
    const layouts = new Set<string>();
    for (const set of ordered) {
        if (!set.deployed || Date.parse(set.at) > now.getTime() || layouts.has(set.layout)) continue;
        hold(set.operation, 'last-of-layout');
        layouts.add(set.layout);
    }
    return retained;
}
