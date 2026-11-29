import { expect, test } from 'vitest';
import { BATTERY_CASES, CASE_KEYS } from '../../../../../server/overseer/guest/battery/cases';
import { recordSetFaults, requirementResults, rowResults } from '../../../../../server/overseer/guest/battery/requirement-results';
import { REQUIREMENTS, requirementFaults, requirementKey, type Requirement } from '../../../../../server/overseer/guest/battery/requirements';
import type { BatteryRecord } from '../../../../../server/overseer/guest/battery/row-results';
import { passingRecords } from './battery-world';

const passing = passingRecords;
const resultOf = (results: ReturnType<typeof requirementResults>, key: string) => results.find(item => item.key === key)!;

test('the inventory is sound and covers both readers and every case', () => {
    expect(requirementFaults(REQUIREMENTS, CASE_KEYS)).toEqual([]);
    const keys = REQUIREMENTS.map(requirementKey);
    for (const id of ['RDR-DIGEST', 'RDR-INVOCATION', 'RDR-SETTINGS', 'RDR-AUTH']) {
        expect(keys).toContain(`${id}:claude`);
        expect(keys).toContain(`${id}:codex`);
    }
    expect(keys).toContain('RDR-CODEX-SANDBOX:codex');
    expect(keys).toContain('RDR-CODEX-MODEL-COMMAND:codex');
    const used = new Set(REQUIREMENTS.flatMap(item => item.observations));
    expect(BATTERY_CASES.map(item => item.key).filter(key => !used.has(key))).toEqual(['build:battery']);
});

test('the inventory validator refuses a duplicate, an unknown case and an entry with nothing', () => {
    const base: Requirement = { id: 'X', provider: null, area: 'boundary', statement: 's', prior: [], observations: ['boundary:devices'], gap: null };
    expect(requirementFaults([base, base], CASE_KEYS)).toEqual(['duplicate requirement X']);
    expect(requirementFaults([{ ...base, observations: ['boundary:nope'] }], CASE_KEYS)).toEqual(['X names unknown case boundary:nope']);
    expect(requirementFaults([{ ...base, observations: [] }], CASE_KEYS)).toEqual(['X has no evidence, observation or gap']);
    expect(requirementFaults([{ ...base, observations: ['boundary:devices', 'boundary:devices'] }], CASE_KEYS)).toEqual(['X names a case twice']);
    expect(requirementFaults([{ ...base, statement: ' ' }], CASE_KEYS)).toEqual(['X has no statement']);
});

test('all passing rows meet only the requirements without an outstanding part', () => {
    const results = requirementResults(rowResults(passing()));
    for (const item of REQUIREMENTS) {
        const result = resultOf(results, requirementKey(item));
        expect(result.result).toBe(item.gap ? 'gap' : 'met');
        if (item.gap) expect(result.because).toContain(item.gap);
    }
    expect(resultOf(results, 'RDR-CODEX-SANDBOX:codex')).toMatchObject({ result: 'gap', because: [expect.stringContaining('#811')] });
    expect(resultOf(results, 'RDR-AUTH:claude')).toMatchObject({ result: 'gap' });
    expect(resultOf(results, 'TDN-KILL')).toEqual({ key: 'TDN-KILL', result: 'met', because: [] });
});

test('a failed row makes its requirement not-met, a missing row a gap', () => {
    const records = passing().map(item => item.key === 'teardown:kill' ? { ...item, observed: { ...item.observed, 'live.absentAfter': false } }
        : item.key === 'retire:teardown:deadline' ? { ...item, missing: 'the listing failed' } : item);
    const results = requirementResults(rowResults(records));
    expect(resultOf(results, 'TDN-KILL')).toEqual({ key: 'TDN-KILL', result: 'not-met', because: ['teardown:kill failed at live.absentAfter'] });
    expect(resultOf(results, 'TDN-SCRATCH')).toMatchObject({ result: 'gap', because: ['retire:teardown:deadline is missing the listing failed'] });
    expect(resultOf(results, 'TDN-DEADLINE')).toMatchObject({ result: 'met' });
});

test('an omitted, duplicated or unknown record makes the set incomplete', () => {
    const records = passing();
    expect(recordSetFaults(records)).toEqual([]);
    expect(recordSetFaults(records.slice(1))).toEqual([`omitted record ${records[0].key}`]);
    expect(recordSetFaults([...records, records[3]])).toEqual([`duplicate record ${records[3].key}`]);
    expect(recordSetFaults([...records, { key: 'boundary:extra', observed: {} }])).toEqual(['unknown record boundary:extra']);
    expect(() => rowResults(records.slice(1))).toThrow(/incomplete/);
});
