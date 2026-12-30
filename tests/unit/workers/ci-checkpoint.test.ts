import { expect, test } from 'vitest';
import { existsSync, writeFileSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'zod';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { verifyCICheckpoint } from '../../../server/workers/ci-checkpoint';
import type { command } from '../../../server/workers/process';
import { ciFixture } from '../../fixtures/ci-repair';
import { claimedDelivery } from '../../fixtures/delivery-claim';

function fixture(mode?: 'existing output' | 'changed identity') {
    const f = ciFixture(true);
    f.job.stage = 'ci-recovery';
    let dir = '', prompt = '';
    const execute: typeof command = async (_bin, _args, options = {}) => {
        prompt = String(options.input);
        dir = resolve(f.root, 'sessions', f.store.state.workLog!.at(-1)!.id);
        if (mode === 'existing output') writeFileSync(resolve(dir, 'completed-output.json'), '{"ok":true}');
        options.onLine?.(JSON.stringify({ type: 'thread.started', thread_id: crypto.randomUUID() }));
        if (mode === 'changed identity') {
            const path = resolve(dir, 'assignment-identity.json');
            const identity = JSON.parse(readFileSync(path, 'utf8'));
            writeFileSync(path, JSON.stringify({ ...identity, threadId: crypto.randomUUID() }));
        }
        options.onLine?.(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: '{"ok":true}' } }));
        return '';
    };
    const run = () => claimedDelivery(f.store, f.job, () => new WorkerRuntime(f.store, execute).run('pm', 'Diagnose CI', z.object({ ok: z.boolean() }),
        { stage: 'ci-recovery', requestId: f.job.id, ticket: f.job.key, cwd: f.store.project.repo }));
    return { ...f, run, file: (name: string) => resolve(dir, name), prompt: () => prompt };
}

test('only the runtime writes the bound checkpoint and can revalidate it after reopening the store', async () => {
    const f = fixture();
    await expect(f.run()).resolves.toEqual({ ok: true });
    expect(f.prompt()).toContain('The Office saves the completion checkpoint');
    const { store } = f.reopen(), work = store.state.workLog!.at(-1)!;
    expect(work.ciCheckpointSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(() => verifyCICheckpoint(store, work)).not.toThrow();
    expect(() => verifyCICheckpoint(store, { ...work, requestId: 'another-job' })).toThrow();
    expect(() => verifyCICheckpoint(store, { ...work, ciCheckpointSha256: undefined })).toThrow();
});

test('an existing output is never adopted or overwritten even with identical bytes', async () => {
    const f = fixture('existing output');
    await expect(f.run()).rejects.toThrow();
    expect(f.store.state.workLog!.at(-1)?.ciCheckpointSha256).toBeUndefined();
    expect(readFileSync(f.file('completed-output.json'), 'utf8')).toBe('{"ok":true}');
});

test('a substituted assignment identity after thread start prevents an Office checkpoint', async () => {
    const f = fixture('changed identity');
    await expect(f.run()).rejects.toThrow('checkpoint');
    const { store } = f.reopen();
    expect(store.state.workLog!.at(-1)?.ciCheckpointSha256).toBeUndefined();
    expect(existsSync(f.file('completed-output.json'))).toBe(false);
    expect(existsSync(f.file('office-checkpoint.json'))).toBe(false);
});

test.each(['completed-output.json', 'execution-completion.json', 'assignment.json', 'assignment-identity.json', 'result.json', 'schema.json', 'office-checkpoint.json'])('a changed %s invalidates the original receipt', async name => {
    const f = fixture();
    await f.run();
    const work = f.store.state.workLog!.at(-1)!;
    const path = f.file(name);
    const bytes = readFileSync(path);
    writeFileSync(path, Buffer.concat([bytes, Buffer.from(' ')]));
    expect(() => verifyCICheckpoint(f.store, work)).toThrow();
    rmSync(path);
    const elsewhere = f.file('another-file');
    writeFileSync(elsewhere, bytes);
    symlinkSync(elsewhere, path);
    expect(() => verifyCICheckpoint(f.store, work)).toThrow();
});
