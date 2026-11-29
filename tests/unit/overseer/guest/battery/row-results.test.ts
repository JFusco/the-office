import { expect, test } from 'vitest';
import { BATTERY_CASES, caseByKey, type BatteryCase, type Json } from '../../../../../server/overseer/guest/battery/cases';
import { passingObservation } from './battery-world';
import { matches, rowResult, type BatteryRecord } from '../../../../../server/overseer/guest/battery/row-results';

const record = (item: BatteryCase, change: Record<string, Json> = {}, drop: string[] = []): BatteryRecord => {
    const observed = { ...passingObservation(item), ...change };
    for (const field of drop) delete observed[field];
    return { key: item.key, observed };
};

test('every case passes on its own expectations', () => {
    for (const item of BATTERY_CASES) expect(rowResult(item, record(item))).toEqual({ key: item.key, result: 'pass' });
});

test('a contradicted claim fails at that field; a broken control or absent field is missing', () => {
    const network = caseByKey('boundary:network')!;
    expect(rowResult(network, record(network, { 'guest.net': ['eth0', 'lo'] }))).toEqual({ key: network.key, result: 'fail', field: 'guest.net' });
    expect(rowResult(network, record(network, { 'guest.connect': { '10.0.2.2:53': 'ok', '192.0.2.1:443': 'ENETUNREACH', '192.168.64.1:22': 'ENETUNREACH' } })))
        .toMatchObject({ result: 'fail', field: 'guest.connect' });
    expect(rowResult(network, record(network, {}, ['guest.dnsFailed']))).toEqual({ key: network.key, result: 'missing', field: 'guest.dnsFailed' });

    const channel = caseByKey('boundary:channel')!;
    expect(rowResult(channel, record(channel, { 'open.verdict.write': 'ok' }))).toMatchObject({ result: 'fail', field: 'open.verdict.write' });
    expect(rowResult(channel, record(channel, { 'control.childKill': 'EPERM' }))).toMatchObject({ result: 'missing', field: 'control.childKill' });
    // A failed control earlier in the list does not hide a later contradiction.
    expect(rowResult(channel, record(channel, { 'control.devNullWrite': 'EACCES', 'pid1.term': 'ok' }))).toMatchObject({ result: 'fail', field: 'pid1.term' });
});

test('teardown and retirement refusals', () => {
    const kill = caseByKey('teardown:kill')!;
    expect(rowResult(kill, record(kill, { 'live.absentAfter': false }))).toMatchObject({ result: 'fail', field: 'live.absentAfter' });
    expect(rowResult(kill, record(kill, { 'live.identity': false }))).toMatchObject({ result: 'missing', field: 'live.identity' });
    expect(rowResult(kill, record(kill, { 'signals.sent': ['SIGTERM'] }))).toMatchObject({ result: 'fail', field: 'signals.sent' });
    const retire = caseByKey('retire:teardown:kill')!;
    expect(rowResult(retire, record(retire, { 'holders.others': 1 }))).toMatchObject({ result: 'fail', field: 'holders.others' });
    expect(rowResult(retire, record(retire, { 'holders.controlSeesBoth': false }))).toMatchObject({ result: 'missing', field: 'holders.controlSeesBoth' });
    expect(rowResult(retire, record(retire, { 'removal.absent': false }))).toMatchObject({ result: 'fail', field: 'removal.absent' });
});

test('pristine and sandbox refusals', () => {
    const pristine = caseByKey('pristine:pair')!;
    expect(rowResult(pristine, record(pristine, { 'b.sentinel': 'ok' }))).toMatchObject({ result: 'fail', field: 'b.sentinel' });
    expect(rowResult(pristine, record(pristine, { 'a.readBack': false }))).toMatchObject({ result: 'missing', field: 'a.readBack' });
    expect(rowResult(pristine, record(pristine, { 'root.published': false }))).toMatchObject({ result: 'fail', field: 'root.published' });
    const sandbox = caseByKey('pinned:codex-sandbox')!;
    expect(rowResult(sandbox, record(sandbox, { 'inside.write': 'ok' }))).toMatchObject({ result: 'fail', field: 'inside.write' });
    expect(rowResult(sandbox, record(sandbox, { 'helper.observed': false }))).toMatchObject({ result: 'missing', field: 'helper.observed' });
    expect(rowResult(sandbox, record(sandbox, { 'helper.match': false }))).toMatchObject({ result: 'fail', field: 'helper.match' });
});

test('a recorded missing case keeps its reason, and a record for another case is refused', () => {
    const devices = caseByKey('boundary:devices')!;
    expect(rowResult(devices, { key: devices.key, missing: 'the boot did not reach Running', observed: {} }))
        .toEqual({ key: devices.key, result: 'missing', field: 'the boot did not reach Running' });
    expect(() => rowResult(devices, { key: 'boundary:network', observed: {} })).toThrow(/not case/);
});

test('matchers compare exactly', () => {
    expect(matches([1, 2], { eq: [1, 2] })).toBe(true);
    expect(matches([2, 1], { eq: [1, 2] })).toBe(false);
    expect(matches('EROFS', { oneOf: ['EROFS', 'EACCES'] })).toBe(true);
    expect(matches('EPERM', { oneOf: ['EROFS', 'EACCES'] })).toBe(false);
    expect(matches(3, { atLeast: 3 })).toBe(true);
    expect(matches(2, { atLeast: 3 })).toBe(false);
    expect(matches('3', { atLeast: 3 })).toBe(false);
    expect(matches(Number.NaN, { atLeast: 0 })).toBe(false);
});

test('all 28 cases have a decisive synthetic refusal', () => {
    expect(BATTERY_CASES).toHaveLength(28);
    for (const item of BATTERY_CASES) {
        const claim = item.expect.find(expectation => expectation.role === 'claim')!;
        expect(rowResult(item, record(item, { [claim.field]: { contradicted: true } }))).toEqual({ key: item.key, result: 'fail', field: claim.field });
    }
});

test('a boot that never ran or a fixture stop that failed preempts downstream contradictions', () => {
    const kill = caseByKey('teardown:kill')!;
    expect(rowResult(kill, record(kill, { 'kill.stopped': false, 'signals.sent': [], 'exit.code': 71 })))
        .toEqual({ key: kill.key, result: 'missing', field: 'kill.stopped' });
    for (const key of ['teardown:deadline', 'output:overflow']) {
        const item = caseByKey(key)!;
        expect(rowResult(item, record(item, { 'launcher.running': false, 'outcome.status': 'refused', 'exit.code': 90 })))
            .toEqual({ key, result: 'missing', field: 'launcher.running' });
    }
});
