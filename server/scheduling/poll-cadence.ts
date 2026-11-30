export type PollCadence = 'active' | 'idle' | 'unknown';

/** The refresh timer's selected cadence, with the last transition before the window retained. */
export class PollCadenceHistory {
    private changes: { at: number; cadence: PollCadence }[] = [];

    observe(at: number, cadence: PollCadence, from: number) {
        this.trim(from);
        if ((this.changes.at(-1)?.cadence ?? 'unknown') !== cadence)
            this.changes.push({ at, cadence });
    }

    minutes(from: number, to: number) {
        this.trim(from);
        const minutes = { active: 0, idle: 0, unknown: 0 };
        let cursor = from, cadence: PollCadence = 'unknown';
        for (const change of this.changes) {
            const at = Math.min(to, Math.max(cursor, change.at));
            minutes[cadence] += (at - cursor) / 60_000;
            cursor = at;
            cadence = change.cadence;
        }
        minutes[cadence] += (to - cursor) / 60_000;
        return minutes;
    }

    private trim(from: number) {
        while (this.changes.length > 1 && this.changes[1].at <= from) this.changes.shift();
    }
}
