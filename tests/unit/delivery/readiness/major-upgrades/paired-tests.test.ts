import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test.each(['missing', 'skipped', 'failed'])('a %s negative control on the new version cannot pass', async outcome => {
    const f = majorFixture(), execute = f.delivery.execute;
    const commands: string[][] = [];
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/sandbox-exec' && args.includes('--test')) {
            expect(args[1]).toContain('(deny default)');
            expect(args[1]).not.toContain('network-outbound');
            expect(Object.keys(options!.replaceEnv!).sort()).toEqual(['CI', 'HOME', 'HUSKY', 'PATH', 'TMPDIR']);
            commands.push(args.slice(3));
            if (commands.length === 2) {
                if (outcome === 'failed') throw Error('failed');
                return 'ok 1 - supports usage\n' + (outcome === 'skipped' ? 'ok 2 - rejects invalid # SKIP' : '');
            }
        }
        return execute(program, args, options);
    };
    await f.gate();
    await expect(f.step()).rejects.toThrow(/negative control|failed/);
    expect(commands).toHaveLength(2);
    expect(commands[1]).toEqual(commands[0]);
    expect(f.job.steps).toHaveLength(0);
});
