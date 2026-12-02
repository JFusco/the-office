import { expect, test } from 'vitest';
import { fixingDelta, resolvedVersions } from '../../../../../server/delivery/closeout/covered-alert/lockfile';

function lock(...versions: string[]) {
    const entries = (peer: boolean) => versions.map((v) => `  'dep@${v}${peer ? '(peer@1.0.0)' : ''}': {}`).join('\n');
    return `lockfileVersion: '9.0'\npackages:\n${entries(false)}\nsnapshots:\n${entries(true)}\n`;
}
test('attributes removal of the exact vulnerable resolution and checks every landing and target version', () => {
    const old = lock('1.0.0', '2.0.0'),
        fixed = lock('1.0.1', '2.0.0');
    const read = (a: string, b: string, c: string) => fixingDelta('dep', '1.0.0', '>= 1.0.0, < 1.0.1', [a, b, c]);
    expect(read(old, fixed, fixed).before).toEqual(['1.0.0', '2.0.0']);
    expect(() => read(old, old, fixed)).toThrow();
    expect(() => read(fixed, fixed, fixed)).toThrow();
    expect(() => read(old, fixed, old)).toThrow();
    expect(() => read(old, lock('1.0.0', '1.0.1'), fixed)).toThrow();
    expect(() => resolvedVersions("lockfileVersion: '6.0'", 'dep')).toThrow();
    expect(() => fixingDelta('dep', '', '< 1.0.1,', [old, fixed, fixed])).toThrow();
});
