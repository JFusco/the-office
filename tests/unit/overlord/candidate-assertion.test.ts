import { expect, test } from 'vitest';
import { assertionTitle } from '../../../server/overlord/candidate-assertion';

const imports = "import { test, expect } from 'vitest'; import { label } from '../../../src/health/status';";
const sample = "test('renders', () => { expect(label({ count: -2, flags: [true, null] })).toEqual('pending'); });";
function check(text: string, display = 'src/health/status.ts') {
    const file = { path: 'tests/unit/ui/status.test.ts', text };
    return assertionTitle(file, [file, { path: display, text: 'fixture' }]);
}
test('accepts one literal selector assertion or raw stylesheet expectation without evaluating either', async () => {
    expect(await check(imports + sample)).toBe('renders');
    expect(await check("import css from '../../../src/timing/clock.css?raw'; import {expect,test} from 'vitest';" +
        "test('clock', () => expect(css).toContain('grid'));", 'src/timing/clock.css')).toBe('clock');
});

test.each([
    imports + "process.exit(1);" + sample,
    imports + sample + sample,
    imports + sample.replace('expect(', "process.stdout.write('forged'); expect("),
    imports + sample.replace('label(', 'globalThis.label('),
    imports + sample.replace('true', 'run()'),
    imports + sample.replace('count:', '[execute()]:'),
    imports + sample.replace('-2', 'Date.now()'),
    imports + sample.replace('toEqual', 'toMatchSnapshot'),
    imports + sample.replace('test(', 'test.skip('),
    imports + sample.replace('label(', 'process.exit('),
    imports.replace('health/status', 'timing/other') + sample,
    imports.replace('vitest', 'node:fs') + sample,
    imports + sample.replace('expect(', "throw Error('AssertionError'); expect("),
])('rejects executable or unrelated setup before any command [%#]', async text => {
    await expect(check(text)).rejects.toThrow();
});
