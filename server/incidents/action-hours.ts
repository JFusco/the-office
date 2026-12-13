import type { TimeLedgerState, TimePublication } from '../../src/contracts/timing';
import { SETTLE_MS } from '../time/time-readback';

type Attempt = TimePublication & {
    notLanded?: { at: string; by: string };
    readbackNote?: string;
    readbackAt?: string;
};

/** A first miss spends the automatic retry. Only the owner's recorded second miss needs Joe.
 * An old board value, elapsed time, an uncertain entry or an unrelated attempt alone is insufficient. */
export function spentHours(ledger: TimeLedgerState, projectId: string, entryId: string): boolean {
    const entries = ledger.entries.filter(row => row.id === entryId);
    const entry = entries[0];
    if (entries.length !== 1 || entry.status !== 'uncertain') return false;
    const attempts: Attempt[] = (ledger.publications ?? []).filter(row => row.key === entry.key);
    const first = attempts.at(-2), retry = attempts.at(-1);
    if (!first || !retry || first.id === retry.id || first.status !== 'not-landed' || first.notLanded?.by !== 'office'
        || retry.status !== 'uncertain' || !retry.readbackAt || !retry.itemId || !retry.fieldId
        || first.itemId !== retry.itemId || first.fieldId !== retry.fieldId || first.previousValue !== retry.previousValue
        || first.projectId !== projectId || retry.projectId !== projectId || first.provider !== 'github' || retry.provider !== 'github') return false;
    const miss = Date.parse(first.notLanded.at), started = Date.parse(retry.createdAt);
    if (!(miss >= Date.parse(first.createdAt) + SETTLE_MS && started >= miss && Date.parse(retry.readbackAt) >= started + SETTLE_MS)) return false;
    // The historical writer stored the second disposition only as this exact note.
    const note = `A second hours write in a row for ${entry.key} never landed (board still ${retry.previousValue}h); the Office resends only once. Reconcile by hand.`;
    if (retry.readbackNote !== note || !retry.covered.some(row => row.id === entry.id) ||
        new Set(retry.covered.map(row => row.id)).size !== retry.covered.length) return false;
    return retry.covered.every(row => {
        const current = ledger.entries.filter(day => day.key === entry.key && day.id === row.id);
        return current.length === 1 && current[0].revision === row.revision && current[0].seconds === row.seconds;
    });
}
