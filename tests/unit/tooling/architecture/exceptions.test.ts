import { expect, test } from 'vitest';
import { audit } from '../../../../scripts/architecture/audit';
import { indirectTests } from '../../../../scripts/architecture/exceptions';

test('indirect evidence must name an existing test and stay necessary', () => {
    const path = 'server/qa/read.ts', testPath = 'tests/unit/qa/feature.test.ts';
    const data = audit(new Map([
        [path, 'export const read = () => 3'],
        ['server/qa/feature.ts', "export {read} from './read'"],
        [testPath, "import {read} from '../../../server/qa/feature'; test('feature', () => expect(read()).toBe(3))"],
        ['tests/unit/unrelated.test.ts', "test('unrelated', () => expect(1).toBe(1))"],
    ]));
    const reason = (test: string, why: string) => JSON.stringify({ [path]: { test, reason: why } });
    const evidence = reason(testPath, 'Exercises the reader through the public feature command.');
    expect(indirectTests(evidence, data).has(path)).toBe(true);
    expect(() => indirectTests(reason('no.test.ts', 'Indirect'), data)).toThrow('Missing indirect');
    expect(() => indirectTests(reason(testPath, '  '), data)).toThrow();
    expect(() => indirectTests(reason('tests/unit/unrelated.test.ts', 'No reachability'), data)).toThrow('no import path');
    data.tested.add(path);
    expect(() => indirectTests(evidence, data)).toThrow('stale');
});
