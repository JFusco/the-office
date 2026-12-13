import { existsSync, lstatSync, mkdtempSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { fixture } from './repair-session-fixture';
import { repairSession } from '../../../server/overlord/repair-session';

test.each(['complete', 'interrupted'])('an injected %s session uses and cleans only its private candidate TMPDIR', async outcome => {
    const { input, execute, invoke } = fixture();
    const temporary = mkdtempSync(join(dirname(input.dir), 'candidate-'));
    vi.stubEnv('TMPDIR', temporary);
    let scratch = '', mode = -1;
    execute.mockImplementation(async (...args) => {
        if (args[2]?.input) {
            scratch = dirname(args[2].cwd!);
            mode = lstatSync(scratch).mode & 0o777;
            if (outcome === 'interrupted') throw Error('Interrupted');
        }
        return invoke(...args);
    });
    const run = repairSession(input, execute);
    if (outcome === 'interrupted') await expect(run).rejects.toThrow('held');
    else await expect(run).resolves.toMatchObject({ provider: 'codex' });
    expect(dirname(scratch)).toBe(temporary);
    expect(mode).toBe(0o700);
    for (const [, args, options] of execute.mock.calls) {
        expect(options?.replaceEnv?.TMPDIR).toBe(scratch);
        expect(args[1]).toContain('(subpath ' + JSON.stringify(scratch) + ')');
        expect(args[1]).not.toContain('(subpath ' + JSON.stringify(temporary) + ')');
    }
    expect(readdirSync(temporary)).toEqual([]);
});

test.each(['claude', 'codex'] as const)('%s proposals get only a schema, strict profile, prompt and scratch workspace', async provider => {
    const { input, execute } = fixture({ stage: 'repair', risk: 'isolated' });
    input.policy.allowed = [provider];
    vi.stubEnv('GH_TOKEN', 'fixture-secret');
    vi.stubEnv('OPENAI_API_KEY', 'fixture-secret');
    vi.stubEnv('ANTHROPIC_API_KEY', 'fixture-secret');
    await expect(repairSession(input, execute)).resolves.toMatchObject({ provider, result: { value: 'OK' } });
    for (const [program, args, options] of execute.mock.calls) {
        expect(program).toBe('/usr/bin/sandbox-exec');
        expect(args[0]).toBe('-p');
        expect(args[1]).toContain('deny process-fork process-exec');
        expect(args[1]).toContain('file-read-data (literal "/")');
        if (provider === 'codex') {
            expect(options?.replaceEnv?.CODEX_HOME).toBe(options?.replaceEnv?.TMPDIR + '/codex');
            expect(args[1]).not.toContain('.codex/sessions');
            expect(options?.replaceEnv?.CODEX_CA_CERTIFICATE).toBe('/etc/ssl/cert.pem');
            expect(args[1]).not.toContain('mds.lock');
        }
        expect(args[2]).toBe(input.qualification.executables[provider]);
        expect(options?.readOnly).toBe(true);
        expect(options?.timeout).toBeGreaterThan(0);
        expect(options?.replaceEnv?.PATH).toBe('/usr/bin:/bin');
        expect(options?.env).toBeUndefined();
        expect(options?.checkLaunch).toBeTypeOf('function');
        expect(existsSync(options!.cwd!)).toBe(false);
        expect(JSON.stringify([args, options])).not.toContain(input.dir);
        expect(JSON.stringify(options?.replaceEnv)).not.toContain('fixture-secret');
    }
    const [, args, opts] = execute.mock.calls.at(-1)!;
    expect(opts!.input).toBe(input.prompt);
    expect(args).not.toContain(input.prompt);
    if (provider === 'claude') {
        expect(args[args.indexOf('--tools') + 1]).toBe('');
        expect(args[args.indexOf('--permission-mode') + 1]).toBe('plan');
        expect(args).toEqual(expect.arrayContaining(['--strict-mcp-config', '--no-session-persistence', '--safe-mode']));
    } else {
        expect(args).not.toContain('workspace-write');
        expect(args).toEqual(expect.arrayContaining(['read-only', 'features.shell_tool=false', '--ignore-user-config', 'web_search="disabled"']));
    }
});
