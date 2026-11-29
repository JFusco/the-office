import { isDeepStrictEqual } from 'node:util';
import type { BatteryCase, Json, Match } from './cases';

/**
 * One battery observation evaluated against its case (#808). `pass` needs every expectation met;
 * the first measured contradiction of a claim is `fail`; an absent field, a failed control or an
 * observation the fixture recorded as missing is `missing`. Pure: no clock, no host.
 */

export interface BatteryRecord {
    readonly key: string;
    /** Set when the planned case could not run or could not be read; names the reason. */
    readonly missing?: string;
    readonly boots?: readonly { readonly run: string; readonly packetSha256: string }[];
    readonly observed: Readonly<Record<string, Json>>;
}

export type RowResult =
    | { readonly key: string; readonly result: 'pass' }
    | { readonly key: string; readonly result: 'fail' | 'missing'; readonly field: string };

export function matches(value: Json, match: Match): boolean {
    if ('eq' in match) return isDeepStrictEqual(value, match.eq);
    if ('oneOf' in match) return match.oneOf.some(option => isDeepStrictEqual(value, option));
    return typeof value === 'number' && Number.isFinite(value) && value >= match.atLeast;
}

export function rowResult(item: BatteryCase, record: BatteryRecord): RowResult {
    if (record.key !== item.key) throw new Error(`record ${record.key} is not case ${item.key}`);
    if (typeof record.missing === 'string') return { key: item.key, result: 'missing', field: record.missing || 'missing' };
    for (const { role, field, match } of item.expect) {
        if (role === 'requires' && (!Object.hasOwn(record.observed, field) || !matches(record.observed[field], match)))
            return { key: item.key, result: 'missing', field };
    }
    let missing: string | null = null;
    for (const expectation of item.expect) {
        if (!Object.hasOwn(record.observed, expectation.field)) { missing ??= expectation.field; continue; }
        if (matches(record.observed[expectation.field], expectation.match)) continue;
        if (expectation.role === 'claim') return { key: item.key, result: 'fail', field: expectation.field };
        missing ??= expectation.field;
    }
    return missing === null ? { key: item.key, result: 'pass' } : { key: item.key, result: 'missing', field: missing };
}
