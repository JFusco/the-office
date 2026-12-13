import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { fixture } from './repair-session-fixture';
import { repairSession } from '../../../server/overlord/repair-session';

test.each(['pin', 'private-login', 'failed', 'model', 'effort', 'identity', 'duplicate'] as const)(
    'unknown probe evidence (%s) prevents both launch and opportunistic fallback', async change => {
        const { input, execute, evidence, pin, read } = fixture();
        const first = evidence.cases[0];
        switch (change) {
            case 'private-login': evidence.login++; break;
            case 'failed': first.passed = false; break;
            case 'model': first.observed.model = 'other'; break;
            case 'effort': first.observed.effort = null; break;
            case 'identity': first.identity = '0'.repeat(64); break;
            case 'duplicate': evidence.cases.push(first); break;
        }
        pin();
        if (change === 'pin') writeFileSync(input.qualification.checks, '{}');
        await expect(repairSession(input, execute)).rejects.toThrow('held');
        expect(execute).not.toHaveBeenCalled();
        expect(read().attempts).toMatchObject([{ status: 'unknown' }]);
    });

test('a known hold may select the qualified alternative before dispatch, unknown login cannot', async () => {
    const { input, execute, read } = fixture();
    input.qualification.held = provider => provider === 'codex';
    await expect(repairSession(input, execute)).resolves.toMatchObject({ provider: 'claude' });
    expect(read().attempts).toMatchObject([{ reason: 'quota' }, { status: 'reserved' }]);
    expect(read('receipt').observed.effort).toBeNull();
    const missing = fixture();
    missing.execute.mockResolvedValueOnce('fixture').mockResolvedValueOnce('Not logged in');
    await expect(repairSession(missing.input, missing.execute)).rejects.toThrow('held');
    expect(missing.execute).toHaveBeenCalledTimes(2);
});

test('CLI replacement during a probe and a fresh hold after reservation both stop before launch', async () => {
    const { input, execute, invoke } = fixture();
    execute.mockImplementationOnce(async (...args) => {
        writeFileSync(input.qualification.executables.codex!, 'different');
        return invoke(...args);
    });
    await expect(repairSession(input, execute)).rejects.toThrow('held');
    expect(execute).toHaveBeenCalledTimes(1);
    const held = fixture();
    held.input.qualification.held = () => existsSync(join(held.input.dir, held.input.id + '.attempts.json'));
    await expect(repairSession(held.input, held.execute)).rejects.toThrow('held');
    expect(held.execute).toHaveBeenCalledTimes(2);
    expect(held.read().attempts[0].status).toBe('reserved');
});

test('login replacement after a healthy probe remains unknown and cannot select a fallback', async () => {
    const { input, execute, invoke, read } = fixture();
    execute.mockImplementation(async (...args) => {
        const response = await invoke(...args);
        if (args[1][3] === 'login') writeFileSync(join(input.dir, '..', '.codex', 'auth.json'), 'changed');
        return response;
    });
    await expect(repairSession(input, execute)).rejects.toThrow('held');
    expect(execute).toHaveBeenCalledTimes(2);
    expect(read().attempts).toMatchObject([{ status: 'unknown' }]);
});
