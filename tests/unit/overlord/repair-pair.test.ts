import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test, vi } from 'vitest';
import type { RepairRoute } from '../../../server/telemetry/repair-routes';
import type { FollowPolicy } from '../../../server/overlord/follow-policy';
import { accountHeld, reviewTask } from '../../../server/overlord/follow-worker';
import { repairPairReady } from '../../../server/overlord/repair-pair';
import { repairSession } from '../../../server/overlord/repair-session';
import { fixture } from './repair-session-fixture';

function pair(claude = false) {
    const { input, execute, invoke, evidence, pin, read } = fixture();
    const data = dirname(input.dir);
    const db = new DatabaseSync(join(data, 'office-control.sqlite'));
    try { db.exec('CREATE TABLE claude_quota_observations(until TEXT)'); } finally { db.close(); }
    const [sol, opus] = evidence.cases;
    const requested = { model: 'gpt-6.2-astra', effort: 'high' as const };
    evidence.cases.push({ ...sol, stage: 'repair', readOnly: false }, { ...opus, stage: 'repair', readOnly: false },
        { ...sol, stage: 'review', requested, observed: { ...requested } });
    const { checks, executables } = input.qualification;
    const config: FollowPolicy = { mode: 'deliver', version: 1, repo: '/synthetic/source', checks, sha256: '', repositoryId: 1,
        hook: 'a'.repeat(64), executables: claude ? executables : { codex: executables.codex },
        grant: { claim: input.id, source: input.head, bindings: [], files: ['src/health/display.ts'], test: 'tests/unit/ui/display.test.ts' } };
    const current = vi.fn(() => true);
    const ready = () => {
        pin();
        config.sha256 = input.qualification.sha256;
        return repairPairReady(config, data, current, execute);
    };
    return { config, ready, execute, invoke, data, current, evidence, dir: input.dir, input, read };
}

test('Codex-only delivery needs explicit distinct-model approval and probes each stage without reserving or launching', async () => {
    const { config, ready, execute, dir } = pair();
    expect(await ready()).toBe(false);
    config.review = 'cross-provider';
    expect(await ready()).toBe(false);
    execute.mockClear();
    config.review = 'distinct-model';
    expect(await ready()).toBe(true);
    expect(execute.mock.calls.map(([, args]) => args.slice(3))).toEqual(
        Array.from({ length: 3 }, () => [['--version'], ['login', 'status']]).flat());
    for (const [program, args, options] of execute.mock.calls) {
        expect(program).toBe('/usr/bin/sandbox-exec');
        expect(args[2]).toBe(config.executables.codex);
        expect(options?.readOnly).toBe(true);
        expect(options?.input).toBeUndefined();
        expect(existsSync(options!.replaceEnv!.TMPDIR)).toBe(false);
    }
    expect(readdirSync(dir)).toEqual([]);
});

test('the default pairs a qualified Claude writer with Codex review and never falls back on an unknown login', async () => {
    const f = pair(true);
    expect(await f.ready()).toBe(true);
    const { codex, claude } = f.config.executables;
    expect(f.execute.mock.calls.map(([, args]) => args[2])).toEqual([codex, codex, claude, claude, codex, codex]);
    f.execute.mockClear();
    f.config.review = 'distinct-model';
    f.execute.mockImplementation(async (...args) => args[1][3] === 'auth' ? '{}' : f.invoke(...args));
    expect(await f.ready()).toBe(false);
    expect(f.execute).toHaveBeenCalledTimes(4);
});

test.each(['qualified', 'writer held after preflight', 'writer held during reviewer probe'] as const)(
    'proposal launch requires a qualified reviewer for the selected writer (%s)', async state => {
        const { config, ready, execute, invoke, data, input, read } = pair(true);
        expect(await ready()).toBe(true);
        const hold = () => {
            const db = new DatabaseSync(join(data, 'office-control.sqlite'));
            try { db.exec("INSERT INTO claude_quota_observations VALUES ('2999-01-01T00:00:00.000Z')"); }
            finally { db.close(); }
        };
        if (state === 'writer held after preflight') hold();
        let launches = 0;
        execute.mockImplementation(async (...args) => {
            if (args[2]?.input) launches++;
            const response = await invoke(...args);
            if (state === 'writer held during reviewer probe' && args[1][3] === 'login') hold();
            return response;
        });
        const proposal = { ...input, task: { stage: 'repair', risk: 'isolated' } as const,
            qualification: { ...input.qualification, held: (provider: 'claude' | 'codex') => accountHeld(data, provider) },
            reviewFor: (writer: RepairRoute) =>
                reviewTask(config, { ...writer, session: input.id }, input.head) };
        if (state === 'qualified') {
            await expect(repairSession(proposal, execute)).resolves.toMatchObject({ provider: 'claude' });
            expect(read().attempts).toMatchObject([{ status: 'reserved', route: { provider: 'claude' } }]);
            await expect(repairSession(proposal, execute)).rejects.toThrow('held');
            expect(launches).toBe(1);
        } else {
            await expect(repairSession(proposal, execute)).rejects.toThrow('held');
            expect(launches).toBe(0);
            if (state === 'writer held after preflight')
                expect(read().attempts).toMatchObject([{ status: 'unavailable', route: { provider: 'claude' } },
                    { status: 'unknown', route: { provider: 'codex' } }]);
        }
    });

test.each(['no-grant', 'diagnose', 'stale', 'missing-stage', 'wrong-effort', 'duplicate', 'login-changed', 'lost'])(
    'preflight refuses %s and leaves no model attempts', async fault => {
        const { config, ready, evidence, execute, invoke, current, data, dir } = pair();
        config.review = 'distinct-model';
        const reviewer = evidence.cases.at(-1)!;
        if (fault === 'no-grant') delete config.grant;
        if (fault === 'diagnose') config.mode = 'diagnose';
        if (fault === 'stale') current.mockReturnValue(false);
        if (fault === 'missing-stage') evidence.cases.splice(2, 1);
        if (fault === 'wrong-effort') reviewer.observed.effort = 'medium';
        if (fault === 'duplicate') evidence.cases.push(reviewer);
        execute.mockImplementation(async (...args) => {
            const reply = await invoke(...args);
            if (execute.mock.calls.length === 6) {
                if (fault === 'login-changed') writeFileSync(join(data, '.codex', 'auth.json'), 'changed');
                if (fault === 'lost') current.mockReturnValue(false);
            }
            return reply;
        });
        expect(await ready()).toBe(false);
        if (['diagnose', 'no-grant', 'stale'].includes(fault)) expect(execute).not.toHaveBeenCalled();
        expect(readdirSync(dir)).toEqual([]);
    });
