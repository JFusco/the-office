import { mkdtempSync, readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { workerContract } from '../../../server/workers/request-contract';
import { CommandFailure } from '../../../server/workers/process';
import { claudeArguments, DEVELOPER_MODEL } from '../../../server/workers/claude';
import { codexArguments } from '../../../server/workers/codex';
import { workerFailures } from '../../../server/incidents/sources/worker-failures';
import { investigationCandidates } from '../../../server/it/investigations/candidates';
import { projectById } from '../../../server/office/projects';
import { Store } from '../../../server/store/store';
import { strictVendorRejectionHint } from '../../../src/contracts/vendor-review-readback';
import { observe } from '../incidents/incident-fixture';

const roots: string[] = [], stores: Store[] = [];
function open(root = mkdtempSync(join(tmpdir(), 'office-contract-'))) {
    if (!roots.includes(root)) roots.push(root);
    const store = new Store(join(root, 'office.sqlite'), projectById('cms-field-vocabulary'), root);
    stores.push(store);
    return store;
}
afterEach(() => {
    vi.unstubAllEnvs();
    stores.splice(0).forEach(store => store.close());
    roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true }));
});
const schema = z.strictObject({ ok: z.boolean() });
const wire = z.toJSONSchema(schema, { target: 'draft-7' });
const privateMarkers = ['Private provider diagnostic', '/private/contract-echo/schema.json'];
const refused = (writer = false) => {
    const prefix = writer ? 'output_config.format.schema: Invalid schema' :
        "codex exited 1: Invalid schema for response_format 'codex_output_schema': keyword not allowed in strict schemas";
    return Object.assign(new CommandFailure(prefix + ' ' + privateMarkers.join(' '), writer ? 'uncertain-effect' : 'other', true),
        { nativeExitCode: 1, schemaRefused: true as const });
};
const success = (text: string, type = 'item.completed') => JSON.stringify({ type, item: { type: 'agent_message', text } });
const opts = { stage: 'conversation-readback', readOnly: true };

async function expectPrivateRefusal(store: Store, role: 'pm' | 'developer', rejected: Promise<unknown>, id: string) {
    const work = store.state.workLog!.at(-1)!;
    const outcome = store.state.agents.find(agent => agent.id === role)?.lastOutcome;
    const incidents = workerFailures(observe(store));
    await expect(rejected).rejects.toThrow('Contract reference ' + id);
    expect(work.failure).toMatchObject({ contractId: id, dispatched: true, detail: expect.stringContaining(id) });
    if (role === 'pm') expect(strictVendorRejectionHint(work.failure?.detail)).toBe(true);
    expect(outcome?.summary).toContain(id);
    const privateError = readFileSync(join(store.dataRoot, 'sessions', work.id, 'error.json'), 'utf8');
    for (const marker of privateMarkers) {
        await expect(rejected).rejects.not.toThrow(marker);
        expect(JSON.stringify([work.failure, outcome, incidents])).not.toContain(marker);
        expect(privateError).toContain(marker);
    }
}

test('both adapter boundaries reject known-invalid schemas without calling the provider', async () => {
    const store = open(), execute = vi.fn(async () => { throw new Error('Unexpected dispatch'); });
    const runtime = new WorkerRuntime(store, execute);
    const change = z.discriminatedUnion('enabled', [z.strictObject({ enabled: z.literal(true) }), z.strictObject({ enabled: z.literal(false) })]);
    const invalid = z.strictObject({ pickupChange: change.nullable() });
    for (let i = 0; i < 2; i++) await expect(runtime.run('pm', 'Test', invalid, opts)).rejects.toThrow('oneOf');
    await expect(runtime.run('developer', 'Test', z.array(z.string()), opts)).rejects.toThrow('root object');
    expect(execute).not.toHaveBeenCalled();
    expect(store.state.workerContracts?.map(row => [row.provider, row.category, row.dispatched])).toEqual([
        ['codex', 'invalid-schema', false], ['claude', 'invalid-schema', false],
    ]);
});

test('the investigation size limit applies to the fully assembled input, distinct from a schema rejection', async () => {
    const store = open(), execute = vi.fn(async () => success('{"ok":true}'));
    const runtime = new WorkerRuntime(store, execute);
    const investigation = { stage: 'it-investigation', readOnly: true };
    await expect(runtime.run('it', 'Investigate\n' + 'X'.repeat(1_049_424), schema, investigation)).rejects.toThrow('character limit');
    expect(execute).not.toHaveBeenCalled();
    expect(store.state.workerContracts?.[0]).toMatchObject({ category: 'input-limit', dispatched: false });
    await expect(runtime.run('it', 'Investigate', schema, investigation)).resolves.toEqual({ ok: true });
    expect(execute).toHaveBeenCalledTimes(1);
});

test('one confirmed rejection survives reopening and changing prompts, a corrected schema can run', async () => {
    const first = open(), execute = vi.fn(async () => { throw refused(); });
    const rejected = new WorkerRuntime(first, execute).run('pm', 'Private prompt', schema, opts);
    await expect(rejected).rejects.toBeInstanceOf(CommandFailure);
    const key = first.state.workerContracts![0];
    await expect(rejected).rejects.toMatchObject({ contractId: key.id, dispatched: true, nativeExitCode: 1, schemaRefused: true });
    expect(key).toMatchObject({ category: 'schema-refused', provider: 'codex', dispatched: true, stage: opts.stage,
        model: expect.any(String), schemaSha256: expect.stringMatching(/^[a-f0-9]{64}$/), evidence: expect.stringMatching(/^worker:/) });
    expect(JSON.stringify(key)).not.toContain('Private');
    await expectPrivateRefusal(first, 'pm', rejected, key.id);
    stores.pop()!.close();
    const next = open(first.dataRoot);
    const runtime = new WorkerRuntime(next, execute);
    await expect(runtime.run('pm', 'Unrelated prompt', schema, opts)).rejects.toMatchObject({ dispatched: false, contractId: key.id });
    expect(execute).toHaveBeenCalledTimes(1);
    expect(next.state.workerContracts).toEqual([key]);
    expect(workerFailures(observe(next))).toMatchObject([{ cause: { author: 'harness', kind: 'request-contract' } }]);
    expect(investigationCandidates(next.project.id, next.state)).toEqual([]);
    await expect(new WorkerRuntime(next, async () => success('{"fixed":true}')).run('pm', 'Test',
        z.strictObject({ fixed: z.boolean() }), opts)).resolves.toEqual({ fixed: true });
});

test('the Claude wire and Codex schema file must match the bytes checked at admission', () => {
    const store = open(), path = join(store.dataRoot, 'schema.json');
    const claude = workerContract(store, 'claude', 'review', wire, 'worker', DEVELOPER_MODEL);
    expect(() => claude.before(claudeArguments({}, 'session', true, []), '', path)).toThrow('no longer matches');
    const codex = workerContract(store, 'codex', 'review', wire, 'worker', null);
    writeFileSync(path, '{}');
    expect(() => codex.before(codexArguments(path, store.dataRoot, true), '', path)).toThrow('no longer matches');
    expect(store.state.workerContracts).toBeUndefined();
    for (const kind of ['provider-limit', 'authentication', 'ownership', 'invalid-output', 'uncertain-effect'] as const)
        expect(codex.refused(new CommandFailure('Invalid schema', kind, true))).toBe(false);
});

test('the Claude refusal leaves writer uncertainty intact and only the matching contract is held', async () => {
    const store = open(), execute = vi.fn(async () => { throw refused(true); });
    const runtime = new WorkerRuntime(store, execute);
    const run = () => runtime.run('developer', 'Test', schema, { stage: 'proposal' });
    const rejected = run();
    await expect(rejected).rejects.toMatchObject({ category: 'uncertain-effect', dispatched: true });
    const { id } = store.state.workerContracts![0];
    await expectPrivateRefusal(store, 'developer', rejected, id);
    expect(workerFailures(observe(store))).toEqual(expect.arrayContaining([
        expect.objectContaining({ cause: expect.objectContaining({ kind: 'uncertain-effect' }), evidence: expect.stringContaining(id) }),
    ]));
    await expect(run()).rejects.toMatchObject({ dispatched: false, contractId: id });
    expect(execute).toHaveBeenCalledTimes(1);
    const original = store.state.workLog![0];
    expect(investigationCandidates(store.project.id, store.state).some(source => source.id === original.id)).toBe(true);
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '0');
    await expect(runtime.run('pm', 'Test', z.strictObject({ key: z.string().optional() }), opts)).rejects.toThrow('required must include');
    expect(store.state.workerContracts![0].compatible).toBeUndefined();
    expect(original.failure).toMatchObject({ category: 'uncertain-effect', dispatched: true });
});

test('a presentation correction cannot prove compatibility, a direct persisted result for that schema can', async () => {
    const store = open();
    await expect(new WorkerRuntime(store, async () => { throw refused(); }).run('pm', 'Test', schema, opts)).rejects.toThrow();
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '0');
    const raw = '{"ok":true}', fence = String.fromCharCode(96).repeat(3);
    await new WorkerRuntime(store, async () => success(fence + 'json\n' + raw + '\n' + fence)).run('pm', 'Test', schema, opts);
    expect(store.state.workerContracts![0].compatible).toBeUndefined();
    await new WorkerRuntime(store, async () => success(raw)).run('pm', 'Test', schema, opts);
    expect(store.state.workerContracts![0].compatible?.worker).toBe(store.state.workLog!.at(-1)!.id);
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '1');
    await expect(new WorkerRuntime(store, async () => success(raw)).run('pm', 'Test', schema, opts)).resolves.toEqual({ ok: true });
});

test('a Codex usage reporting failure preserves the completed answer', async () => {
    const store = open(), emit = store.emit.bind(store);
    let usageFailed = false;
    vi.spyOn(store, 'emit').mockImplementation((kind, ...args) => {
        if (kind === 'usage' && !usageFailed) {
            usageFailed = true;
            throw new Error('Fixture usage reporting failure');
        }
        return emit(kind, ...args);
    });
    const runtime = new WorkerRuntime(store, async (_, __, options) => {
        const answer = success('{"ok":true}');
        const usage = JSON.stringify({ type: 'turn.completed', usage: { input_tokens: 3, output_tokens: 2 } });
        options?.onLine?.(answer);
        options?.onLine?.(usage);
        return [answer, usage, ''].join('\n');
    });
    await expect(runtime.run('pm', 'Test', schema, opts)).resolves.toEqual({ ok: true });
    expect(usageFailed).toBe(true);
});

test('the last Codex answer must be complete even without a trailing newline', async () => {
    const store = open(), first = success('{"ok":true}');
    const run = (last: string) => new WorkerRuntime(store, async (_, __, options) => {
        options?.onLine?.(first);
        return first + '\n' + last;
    }).run('pm', 'Test', schema, opts);
    await expect(run(success('{"ok":false}'))).resolves.toEqual({ ok: false });
    await expect(run(success('{"ok":false}', 'item.started'))).rejects.toThrow('final answer');
    expect(store.state.workLog!.at(-1)!.executionStatus).not.toBe('completed');
    await expect(run(success('{"ok":false}').slice(0, -1))).rejects.toThrow('final answer');
});

test('only a completed Codex agent message can release a saved refusal', async () => {
    const first = open();
    await expect(new WorkerRuntime(first, async () => { throw refused(); }).run('pm', 'Test', schema, opts)).rejects.toThrow();
    stores.pop()!.close();
    const store = open(first.dataRoot), raw = '{"ok":true}';
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '0');
    for (const type of ['item.started', 'item.updated']) {
        await expect(new WorkerRuntime(store, async () => success(raw, type)).run('pm', 'Test', schema, opts)).rejects.toThrow('final answer');
        expect(store.state.workerContracts![0].compatible).toBeUndefined();
    }
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '1');
    const execute = vi.fn(async () => success(raw));
    await expect(new WorkerRuntime(store, execute).run('pm', 'Test', schema, opts)).rejects.toMatchObject({ dispatched: false });
    expect(execute).not.toHaveBeenCalled();
});

test('a refusal is keyed to the versioned executable resolved at the dispatch check', () => {
    const store = open(), first = join(store.dataRoot, '1.2.3'), next = join(store.dataRoot, '4.5.6');
    const bin = join(store.dataRoot, 'claude'), args = claudeArguments(wire, 'session', true, []);
    for (const path of [first, next]) writeFileSync(path, 'fixture', { mode: 0o700 });
    symlinkSync(first, bin);
    vi.stubEnv('PATH', store.dataRoot);
    const contract = () => workerContract(store, 'claude', 'review', wire, 'worker', DEVELOPER_MODEL);
    const prepared = contract();
    unlinkSync(bin);
    symlinkSync(next, bin);
    prepared.before(args, '', '');
    unlinkSync(bin);
    symlinkSync(first, bin);
    const diagnostic = prepared.refused(refused());
    const row = store.state.workerContracts![0];
    expect(row).toMatchObject({ cliVersion: '4.5.6', category: 'schema-refused' });
    expect(diagnostic).toMatchObject({ contractId: row.id });
    expect(() => contract().before(args, '', '')).not.toThrow();
    unlinkSync(bin);
    symlinkSync(next, bin);
    expect(() => contract().before(args, '', '')).toThrow('Reference ' + row.id);
});

test('a byte mismatch is refused even when UTF-8 decoding produces the same schema text', () => {
    const store = open(), path = join(store.dataRoot, 'schema.json');
    const emitted = z.toJSONSchema(z.strictObject({ key: z.literal('\uFFFD') }), { target: 'draft-7' });
    const original = JSON.stringify(emitted), args = codexArguments(path, store.dataRoot, true);
    const contract = () => workerContract(store, 'codex', 'review', emitted, 'worker', null);
    writeFileSync(path, original);
    const checked = contract();
    expect(() => checked.before(args, '', path)).not.toThrow();
    expect(checked.refused(refused())).toBeInstanceOf(CommandFailure);

    const [prefix, suffix] = original.split('\uFFFD');
    const corrupted = Buffer.concat([Buffer.from(prefix), Buffer.from([0xFF]), Buffer.from(suffix)]);
    expect(corrupted.toString('utf8')).toBe(original);
    writeFileSync(path, corrupted);
    expect(() => contract().before(args, '', path)).toThrow(expect.objectContaining({ category: 'ownership', dispatched: false }));
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '0');
    const rollback = contract();
    rollback.before(args, '', path);
    rollback.compatible();
    expect(store.state.workerContracts![0].compatible).toBeUndefined();
});

test('an unrelated failure keeps its original typed diagnostic', async () => {
    const store = open(), error = new CommandFailure('Provider connection closed before a response', 'other', true);
    const runtime = new WorkerRuntime(store, async () => { throw error; });
    await expect(runtime.run('pm', 'Test', schema, opts)).rejects.toBe(error);
    expect(store.state.workLog![0].failure).toMatchObject({ category: 'other', detail: error.message, dispatched: true });
    expect(store.state.agents.find(agent => agent.id === 'pm')?.lastOutcome?.summary).toContain(error.message);
    expect(store.state.workerContracts).toBeUndefined();
});

test('only a coherent Claude terminal result for the assigned session clears a hold', async () => {
    const store = open(), options = { stage: 'proposal' };
    const run = (execute: ConstructorParameters<typeof WorkerRuntime>[1]) =>
        new WorkerRuntime(store, execute).run('developer', 'Test', schema, options);
    await expect(run(async () => { throw refused(true); })).rejects.toMatchObject({ category: 'uncertain-effect', dispatched: true });
    const held = store.state.workerContracts![0], original = store.state.workLog![0];
    const assignedSession = (args: string[]) => args[args.indexOf('--session-id') + 1];
    const assistant = (session_id: string) => JSON.stringify({ type: 'assistant', session_id, message: { model: DEVELOPER_MODEL } });
    const result = (session_id: string) => JSON.stringify({
        type: 'result', subtype: 'success', session_id, is_error: false,
        modelUsage: { [DEVELOPER_MODEL]: {} }, structured_output: { ok: true },
    });
    const restore = (session_id: string) => JSON.stringify({ type: 'system', session_id });

    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '0');
    await expect(run(async (_program, args) => {
        const id = assignedSession(args);
        return [assistant(id), result('foreign-session'), restore(id)].join('\n');
    })).rejects.toThrow('assigned session');
    expect(held.compatible).toBeUndefined();
    await expect(run(async (_program, args, options) => {
        const id = assignedSession(args), lines = [assistant(id), result(id)];
        for (const line of lines) options?.onLine?.(line);
        return [...lines, restore(id)].join('\n');
    })).rejects.toThrow('assigned session');
    expect(held.compatible).toBeUndefined();

    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '1');
    const execute = vi.fn(async (_program: string, args: string[], options?: { onLine?: (line: string) => void }) => {
        const id = assignedSession(args);
        options?.onLine?.(assistant(id));
        return [assistant(id), result(id)].join('\n');
    });
    await expect(run(execute)).rejects.toMatchObject({ dispatched: false, contractId: held.id });
    expect(execute).not.toHaveBeenCalled();
    vi.stubEnv('OFFICE_WORKER_CONTRACT_CHECKS', '0');
    await expect(run(execute)).resolves.toEqual({ ok: true });
    expect(held.compatible?.worker).toBe(store.state.workLog!.at(-1)!.id);
    expect(original.failure).toMatchObject({ contractId: held.id, category: 'uncertain-effect', dispatched: true });
});
