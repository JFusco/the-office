import { afterEach, expect, test } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { cleanupFakes } from '../../support/fake-github';
import { assessOriginal } from '../../../../../server/delivery/closeout/covered-alert/assessment';
import { nativeFixture } from './native-fixture';
afterEach(cleanupFakes);
test('only the registered independent signature on all actions and the current subject qualifies', () => {
    const f = nativeFixture(),
        other = nativeFixture(116),
        original = f.assess();
    const read = (keys = [f.authority]) => assessOriginal(f.store, f.job, f.record, original, keys);
    expect(read().assessor).toBe(f.authority.assessor);
    expect(() => read([])).toThrow();
    expect(() => read([other.authority])).toThrow(/signature/);
    const saved = readFileSync(f.assessmentPath, 'utf8');
    writeFileSync(f.assessmentPath, saved.replace('clean checkout', 'dirty checkout'));
    expect(read).toThrow();
    for (const field of ['project', 'job', 'head', 'worker', 'stop', 'session', 'pr', 'native', 'result', 'artifacts']) {
        f.assess((p) => {
            p.subject[field] = 'changed';
        });
        expect(read).toThrow();
    }
    for (const corrupt of [
        (p: any) => p.actions.pop(),
        (p: any) => p.actions.push(p.actions[0]),
        (p: any) => (p.actions[0].evidence = []),
        (p: any) => p.obligations.push('unsettled external write'),
        (p: any) => (p.actions[0].disposition = 'uncertain'),
        (p: any) => (p.assessor = f.work.id)
    ]) {
        f.assess(corrupt);
        expect(read).toThrow();
    }
});
