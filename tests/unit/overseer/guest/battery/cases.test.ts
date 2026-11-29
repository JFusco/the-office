import { expect, test } from 'vitest';
import { BATTERY_CASES, CASE_KEYS, PINNED_ARGV, caseByKey } from '../../../../../server/overseer/guest/battery/cases';

test('every battery case key is unique and names its observer and subject', () => {
    expect(CASE_KEYS.size).toBe(BATTERY_CASES.length);
    for (const item of BATTERY_CASES) {
        expect(item.expect.length).toBeGreaterThan(0);
        expect(new Set(item.expect.map(entry => entry.field)).size).toBe(item.expect.length);
        expect(['launcher', 'vm-service', 'supervisor', 'stub', 'pinned-binary', 'image', 'host']).toContain(item.subject);
        expect(['launcher', 'vm-service', 'supervisor', 'stub', 'pinned-binary', 'image', 'host']).toContain(item.observer);
    }
});

test('the four pinned invocations are exactly the confirmed local-only ones', () => {
    expect(Object.keys(PINNED_ARGV)).toEqual(['pinned:claude-version', 'pinned:codex-version', 'pinned:codex-help', 'pinned:codex-sandbox']);
    for (const [key, argv] of Object.entries(PINNED_ARGV)) {
        const expectation = caseByKey(key)!.expect.find(entry => entry.field === 'probe.argv')!;
        expect(expectation).toEqual({ field: 'probe.argv', role: 'claim', match: { eq: [...argv] } });
    }
    expect(PINNED_ARGV['pinned:codex-sandbox']).toEqual(['/opt/codex/pinned/codex', 'sandbox', '--permission-profile', ':read-only', '--', '/opt/codex/codex', '--battery-file-probe']);
});

test('teardown rows need a live service sample and its absence after exit', () => {
    for (const key of ['teardown:success', 'teardown:failure', 'teardown:deadline', 'teardown:interrupt', 'teardown:kill']) {
        const fields = caseByKey(key)!.expect;
        expect(fields).toContainEqual({ field: 'live.identity', role: 'control', match: { eq: true } });
        expect(fields).toContainEqual({ field: 'live.absentAfter', role: 'claim', match: { eq: true } });
        expect(caseByKey(`retire:${key}`)?.expect.map(entry => entry.field)).toEqual(
            ['holders.listing', 'holders.controlSeesBoth', 'holders.others', 'holders.identities', 'removal.done', 'removal.absent']);
    }
    const kill = caseByKey('teardown:kill')!.expect;
    expect(kill).toContainEqual({ field: 'kill.stopped', role: 'requires', match: { eq: true } });
    expect(kill).toContainEqual({ field: 'signals.sent', role: 'claim', match: { eq: ['SIGTERM', 'SIGKILL'] } });
    expect(kill).toContainEqual({ field: 'exit.signal', role: 'claim', match: { eq: 'SIGKILL' } });
    expect(kill).toContainEqual({ field: 'live.afterTerm', role: 'control', match: { eq: true } });
});
