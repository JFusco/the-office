import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { fixture, review } from './repair-session-fixture';
import { repairSession } from '../../../server/overlord/repair-session';

test('one exclusive reservation survives concurrent callers and replay after a lost response', async () => {
    const { input, execute, read, invoke } = fixture();
    let launches = 0;
    execute.mockImplementation(async (...args) => {
        if (!args[2]?.input) return invoke(...args);
        launches++;
        expect(read().attempts[0]).toMatchObject({ status: 'reserved', decisionId: input.id, head: input.head });
        throw Error('secret provider diagnostic');
    });
    const run = () => expect(repairSession(input, execute)).rejects.toThrow(/^Repair session held\./);
    await Promise.all([run(), run()]);
    await run();
    expect(launches).toBe(1);
    expect(read().attempts).toHaveLength(1);
    expect(() => read('receipt')).toThrow();
});

test('partial reservation, stale ownership, deterministic checks and conflicting policy never reach the CLI', async () => {
    const { input, execute } = fixture();
    for (const change of [
        { task: { stage: 'check' as const } },
        { policy: { allowed: [], proof: 'either' as const } },
        { current: () => false }, { id: '../escape' },
        { prompt: 'x'.repeat(192 * 1024 + 1) }, { prompt: 'secret=example' }, { prompt: input.dir },
        { schema: { type: 'object', additionalProperties: true } },
    ]) await expect(repairSession({ ...input, ...change }, execute)).rejects.toThrow('held');
    writeFileSync(join(input.dir, input.id + '.attempts.json'), '{');
    await expect(repairSession(input, execute)).rejects.toThrow('held');
    expect(execute).not.toHaveBeenCalled();
});

test('only a matching high effort reviewer binds the original head and actual new native session', async () => {
    const { input, execute, read, session, result } = fixture(review);
    await expect(repairSession({ ...input, head: 'c'.repeat(40) }, execute)).rejects.toThrow('held');
    expect(execute).not.toHaveBeenCalled();
    await expect(repairSession(input, execute)).resolves.toEqual({ session, result, provider: 'codex',
        model: 'gpt-6.2-astra', effort: 'high' });
    const attempt = read().attempts[0];
    expect(attempt.route).toMatchObject({ effort: 'high', readOnly: true });
    expect(read('receipt')).toMatchObject({ started: { attemptId: attempt.id, session }, head: input.head,
        observed: { effort: 'high', model: attempt.route.model } });
    expect(JSON.stringify(read('receipt'))).not.toContain(input.prompt);
    await expect(repairSession(input, execute)).rejects.toThrow('held');
    expect(execute).toHaveBeenCalledTimes(3);
});

test.each([false, true])('a paired Codex review verifies the native writer exclusion before saving approval (reused %s)', async reused => {
    if (review.stage !== 'review') throw Error('Expected a review fixture');
    const task = { ...review, allowSameProvider: true, writer: { ...review.writer,
        provider: 'codex' as const, model: 'gpt-6.2-sol', effort: 'medium' } };
    const { input, execute, read, session } = fixture(task);
    input.policy.allowed = ['codex'];
    if (reused) task.writer.session = session;
    const run = repairSession(input, execute);
    if (reused) {
        await expect(run).rejects.toThrow('held');
        expect(() => read('receipt')).toThrow();
    } else {
        await expect(run).resolves.toMatchObject({ session, model: 'gpt-6.2-astra', effort: 'high' });
    }
    expect(read().attempts).toMatchObject([{ status: 'reserved', writerSession: task.writer.session,
        writerModel: 'gpt-6.2-sol', writerEffort: 'medium' }]);
    expect(execute).toHaveBeenCalledTimes(3);
});

test('ownership lost while the CLI runs cannot record a completed response', async () => {
    const { input, execute, invoke, read } = fixture();
    let owned = true;
    input.current = () => owned;
    execute.mockImplementation(async (...args) => {
        const response = await invoke(...args);
        if (args[2]?.input) owned = false;
        return response;
    });
    await expect(repairSession(input, execute)).rejects.toThrow('held');
    expect(read().attempts[0].status).toBe('reserved');
    expect(() => read('receipt')).toThrow();
});
