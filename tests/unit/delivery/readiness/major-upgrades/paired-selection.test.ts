import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test.each([
    ['unsupported runner', { environment: 'jest' }], ['different runner', { environment: 'vitest' }],
    ['alias', { path: 'nested/./usage.test.ts' }], ['traversal', { path: '../usage.test.ts' }],
    ['duplicate', { summary: 'supports usage' }], ['blank', { summary: ' ' }], ['padded', { summary: ' negative' }],
    ['multiline', { summary: 'a\nb' }], ['escape', { summary: 'a\u001bb' }], ['wrong head', { commit: 'b'.repeat(40) }],
] as const)('a %s selection cannot start either sandbox command', async (mode, patch) => {
    const f = majorFixture(evidence => {
        Object.assign(evidence[1], patch);
        if (mode === 'unsupported runner') Object.assign(evidence[0], patch);
    });
    const execute = f.delivery.execute, commands: string[] = [];
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/sandbox-exec') commands.push(program);
        return execute(program, args, options);
    };
    await f.gate();
    await expect(f.step()).rejects.toThrow(/regression|runner|negative control/);
    expect(commands).toEqual([]);
    expect(f.job.steps).toEqual([]);
});
