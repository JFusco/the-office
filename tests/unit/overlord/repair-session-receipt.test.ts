import { readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { fixture, review } from './repair-session-fixture';
import { repairSession } from '../../../server/overlord/repair-session';
import { sessionReceipt } from '../../../server/overlord/repair-session-receipt';

test.each(['existing', 'writer', 'model', 'effort', 'cwd', 'tools', 'message', 'schema', 'turn'] as const)(
    'a mismatched Codex response (%s) cannot complete an independent decision', async mismatch => {
        const f = fixture(structuredClone(review));
        const { input, execute, invoke, result, read, session } = f;
        if (mismatch === 'existing') writeFileSync(f.path, '');
        if (mismatch === 'writer' && input.task.stage === 'review') input.task.writer.session = session;
        if (mismatch === 'schema') Object.assign(result, { extra: true });
        execute.mockImplementation(async (...args) => {
            const raw = await invoke(...args);
            if (!args[2]?.input) return raw;
            if (mismatch === 'tools') return raw.replace('agent_message', 'command_execution');
            if (mismatch === 'turn') return raw.replace('turn.completed', 'turn.failed');
            const path = f.path;
            const text = readFileSync(path, 'utf8');
            if (mismatch === 'effort') writeFileSync(path, text.replace('high', 'medium'));
            if (mismatch === 'model') writeFileSync(path, text.replace('gpt-6.2-astra', 'other'));
            if (mismatch === 'cwd') writeFileSync(path, text.replace(args[2].cwd!, '/unowned'));
            if (mismatch === 'message') writeFileSync(path, text.replace('OK', 'other'));
            return raw;
        });
        await expect(repairSession(input, execute)).rejects.toThrow('held');
        expect(read().attempts[0].status).toBe('reserved');
        expect(execute).toHaveBeenCalledTimes(3);
        expect(() => read('receipt')).toThrow();
    });

test.each(['assistant', 'model', 'session', 'tools', 'terminal'] as const)('Claude %s mismatch cannot select a fallback or accept a proposal', async mismatch => {
    const { input, execute, invoke, read, evidence } = fixture({ stage: 'repair', risk: 'isolated' });
    const selected = evidence.cases[0].requested.model;
    execute.mockImplementation(async (...args) => {
        const raw = await invoke(...args);
        if (!args[2]?.input) return raw;
        if (mismatch === 'assistant') return raw.replace(selected, 'other');
        if (mismatch === 'model') return raw.replaceAll(selected, 'other');
        if (mismatch === 'session') return raw.replace('"session_id":"', '"session_id":"other');
        if (mismatch === 'tools') return raw.replace('"model":', '"content":[{"type":"tool_use","name":"Bash"}],"model":');
        return raw + '\n' + raw;
    });
    await expect(repairSession(input, execute)).rejects.toThrow('held');
    expect(execute).toHaveBeenCalledTimes(3);
    expect(read().attempts).toMatchObject([{ status: 'reserved', route: { provider: 'claude', model: selected } }]);
    expect(() => read('receipt')).toThrow();
});

test('a valid Claude stream proves only the selected model and leaves observed effort unknown', async () => {
    const { input, execute, read } = fixture({ stage: 'repair', risk: 'isolated' });
    await expect(repairSession(input, execute)).resolves.toMatchObject({ provider: 'claude' });
    const [attempt] = read().attempts;
    expect(read('receipt').observed).toMatchObject({ model: attempt.route.model, effort: null });
    const raw = await execute.mock.results.at(-1)!.value;
    const changed = { ...attempt, route: { ...attempt.route, model: 'another-qualified-model' } };
    expect(() => sessionReceipt(changed, input.dir, raw, new Set(), '')).toThrow('inconsistent independent session proof');
});

test.each(['additional_tools', 'function_call', 'tool_result', 'other'])(
    'a tool definition is metadata while actual calls and unknown records fail closed (%s)', async type => {
        const f = fixture();
        f.execute.mockImplementation(async (...args) => {
            const raw = await f.invoke(...args);
            if (args[2]?.input) writeFileSync(f.path, JSON.stringify({ type: 'response_item', payload: {
                type, id: 'one', role: 'developer', tools: [] } }) + '\n' + readFileSync(f.path, 'utf8'));
            return raw;
        });
        const run = repairSession(f.input, f.execute);
        if (type === 'additional_tools') await expect(run).resolves.toMatchObject({ provider: 'codex' });
        else await expect(run).rejects.toThrow('held');
    });
