import { createHash } from 'node:crypto';
import type { Provider } from './battery/cases';
import { requirementResults, rowResults, type RequirementResult } from './battery/requirement-results';
import type { BatteryRecord } from './battery/row-results';
import { appliesToReader } from './qualification-evidence';

export const RETAINED_BATTERY_SHA256 = '44fee75b1a29f7d43a1a7ef1059de49fd6e83eca432d511b260902a31795470b';

/** Replay the named historical fixture without creating a qualification receipt. */
export function replayRetainedBattery(bytes: Uint8Array, provider: Provider) {
    const snapshot = Buffer.from(bytes);
    if (createHash('sha256').update(snapshot).digest('hex') !== RETAINED_BATTERY_SHA256) return null;
    const { records } = JSON.parse(snapshot.toString('utf8')) as { records: BatteryRecord[] };
    const scores: readonly RequirementResult[] = requirementResults(rowResults(records));
    return {
        eligible: false as const,
        reason: 'offline-battery' as const,
        scores,
        requirements: scores.filter(item => appliesToReader(item.key, provider)),
    };
}
