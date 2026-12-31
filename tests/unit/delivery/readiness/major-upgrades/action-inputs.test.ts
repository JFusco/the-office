import { existsSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { actionInputs, changedAction } from '../../../../../server/delivery/readiness/major-upgrades/action-inputs';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture, supplementalFixture } from './fixture';

afterEach(cleanupFakes);
const before = 'a'.repeat(40), after = 'b'.repeat(40);
function workflow(root: string, side: string, spec: string) {
    const dir = resolve(root, side, '.github/workflows');
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'test.yml'), '    - uses: ' + spec + '\n');
}

test.each(['foreign/action@' + after, 'actions/download-artifact@main', 'actions/download-artifact@' + after + '/suffix',
    'actions/download-artifact@' + before])('no source acquisition on %s', async spec => {
    const scratch = mkdtempSync(resolve(majorFixture().root, 'pair-')), execute = vi.fn();
    workflow(scratch, 'before', 'actions/download-artifact@' + before);
    workflow(scratch, 'after', spec);
    expect(await actionInputs(execute, scratch)).toBeUndefined();
    expect(execute).not.toHaveBeenCalled();
});

test.each(['verified', 'link', 'changed'])('a %s public action bundle for offline supplemental tests', async mode => {
    const f = await supplementalFixture(), execute = f.delivery.execute;
    const seen: string[] = [];
    f.delivery.execute = async (program, args, options) => {
        const op = args[2], root = options!.cwd!;
        if (root.endsWith('/action-source')) {
            expect(options!.replaceEnv).toMatchObject({ GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' });
            if (program === '/usr/bin/tar') {
                const side = args.at(-1)!;
                mkdirSync(resolve(root, side, 'dist'), { recursive: true });
                for (const file of ['action.yml', 'dist/index.js', 'package.json']) writeFileSync(resolve(root, side, file), side);
                return '';
            }
            expect(program).toBe('/usr/bin/git');
            if (op === 'fetch') expect(args.slice(-3)).toEqual(['https://github.com/actions/download-artifact.git', before, after]);
            if (op === 'rev-parse') return args.at(-1)!.slice(0, 40);
            if (op === 'ls-tree') return args.slice(-3).map(file =>
                (mode === 'link' ? '120000' : '100644') + ' blob ' + after + '   6\t' + file).join('\n');
            return '';
        }
        const output = await execute(program, args, options);
        if (program === '/usr/bin/tar') {
            const side = args.at(-1)!;
            workflow(root, side, 'actions/download-artifact@' + (side === 'before' ? before : after) + ' # pinned');
            if (side === 'after') expect(changedAction(root)).toEqual({ repository: 'actions/download-artifact', before, after });
        }
        if (args.includes('install')) expect(options!.replaceEnv!.OFFICE_QA_ACTION).toBeUndefined();
        if (args.includes('--test')) {
            const path = options!.replaceEnv!.OFFICE_QA_ACTION;
            expect(existsSync(resolve(path, 'offline-download.cjs'))).toBe(true);
            expect(args[1]).not.toContain('network-outbound');
            seen.push(path.split('/').at(-1)!);
            if (mode === 'changed') writeFileSync(resolve(path, 'dist/index.js'), 'other');
        }
        return output;
    };
    if (mode !== 'verified') {
        await expect(f.step()).rejects.toThrow(mode === 'link' ? /regular action bundle/ : /Action inputs changed/);
        return;
    }
    await f.step();
    expect(seen).toEqual(['before', 'after']);
    expect(f.live.tasks.at(-1)).toContain('OFFICE_QA_ZIP');
    expect(f.job.stage).toBe('lead-pr');
});
