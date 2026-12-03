import type { EffectIntent, WorkClaim } from '../../../src/contracts/work';
import { admissionJournalMarker, admissionsSince } from '../../store/admission-journal';
import type { Store } from '../../store/store';
import { instant } from './receipt';

/** An admission is evidence of work even when a current-state projection no longer contains it. */
export function verifyAdmissionInventory(store: Store, from: string, effects: EffectIntent[], claims: WorkClaim[]) {
    const recorded = {
        effect: recordsById(effects, row => row.createdAt),
        claim: recordsById(claims, row => row.claimedAt),
        request: recordsById(store.state.coordination?.requests ?? [], row => row.requestedAt),
        delivery: recordsById(store.state.deliveryQueue ?? [], row => row.requestedAt),
    };
    const seen = new Set<string>();
    const admissions = admissionsSince(store.db, 0);
    const latest = store.db.prepare("SELECT seq FROM sqlite_sequence WHERE name='admissions'").get()?.seq ?? 0;
    const marker = admissionJournalMarker(store.db);
    if (!marker || marker.discontinuous || marker.sequence !== latest || admissions.length !== latest ||
        admissions.some((row, index) => row.seq !== index + 1))
        throw Error('The retained admission journal has an unexplained sequence gap');
    for (const { kind, ref, at } of admissions) {
        if (!instant.safeParse(at).success || !ref || !Object.hasOwn(recorded, kind))
            throw Error('A retained admission is unreadable');
        if (at < from) continue;
        const key = `${kind}:${ref}`;
        if (seen.has(key) || recorded[kind].get(ref) !== at)
            throw Error(`A retained ${kind} admission has no unique matching work record`);
        seen.add(key);
    }
}

function recordsById<T extends { id: string }>(rows: T[], time: (row: T) => string) {
    const matches = new Map<string, string | null>();
    for (const row of rows)
        matches.set(row.id, matches.has(row.id) ? null : time(row));
    return matches;
}
