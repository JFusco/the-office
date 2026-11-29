import { BATTERY_CASES, type BatteryCase } from './cases';
import { REQUIREMENTS, requirementKey, type Requirement } from './requirements';
import { rowResult, type BatteryRecord, type RowResult } from './row-results';

/**
 * The battery's requirement results (#808): `not-met` when a required observation failed, `gap` when
 * one is missing or a part of the requirement stays outstanding offline, and `met` only for complete
 * support. An omitted or duplicated record makes the record set incomplete, which is an error, not a
 * result: a planned case that could not run must still be recorded, as missing, with its reason.
 */

export type RequirementResult = { readonly key: string; readonly result: 'met' | 'not-met' | 'gap'; readonly because: readonly string[] };

export function recordSetFaults(records: readonly BatteryRecord[], cases: readonly BatteryCase[] = BATTERY_CASES): string[] {
    const faults: string[] = [], known = new Set(cases.map(item => item.key)), counts = new Map<string, number>();
    for (const record of records) {
        if (!known.has(record.key)) faults.push(`unknown record ${record.key}`);
        counts.set(record.key, (counts.get(record.key) ?? 0) + 1);
    }
    for (const item of cases) {
        const count = counts.get(item.key) ?? 0;
        if (count === 0) faults.push(`omitted record ${item.key}`);
        if (count > 1) faults.push(`duplicate record ${item.key}`);
    }
    return faults;
}

export function rowResults(records: readonly BatteryRecord[], cases: readonly BatteryCase[] = BATTERY_CASES): RowResult[] {
    const faults = recordSetFaults(records, cases);
    if (faults.length) throw new Error(`the battery record set is incomplete: ${faults.join('; ')}`);
    return cases.map(item => rowResult(item, records.find(record => record.key === item.key)!));
}

export function requirementResults(rows: readonly RowResult[], requirements: readonly Requirement[] = REQUIREMENTS): RequirementResult[] {
    const byKey = new Map(rows.map(row => [row.key, row]));
    return requirements.map(item => {
        const required = item.observations.map(key => {
            const row = byKey.get(key);
            if (!row) throw new Error(`requirement ${requirementKey(item)} has no row ${key}`);
            return row;
        });
        const failed = required.filter(row => row.result === 'fail'), missing = required.filter(row => row.result === 'missing');
        if (failed.length) return { key: requirementKey(item), result: 'not-met', because: failed.map(row => `${row.key} failed at ${'field' in row ? row.field : ''}`) };
        const because = [...missing.map(row => `${row.key} is missing ${'field' in row ? row.field : ''}`), ...(item.gap ? [item.gap] : [])];
        if (because.length) return { key: requirementKey(item), result: 'gap', because };
        return { key: requirementKey(item), result: 'met', because: [] };
    });
}
