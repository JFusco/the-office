import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { supervise } from '../../../../server/overlord/supervision/session';
import { diagnostic } from '../follow-checkpoint-fixture';
import { stopped } from '../recovery-fixture';

test('outside session sees a bounded choice and cannot supply the project, worker or release', async () => {
    const { dir, commit } = stopped(), data = realpathSync(dir), root = join(data, 'overlord');
    mkdirSync(root, { mode: 0o700 });
    const key = 'a'.repeat(64), wake = { instance: 'active', commit };
    writeFileSync(join(root, 'recovery.key'), key, { mode: 0o600 });
    const option = { action: 'brief', revision: 'b'.repeat(64) };
    const packet = { version: 1, projects: [{ project: 'example', blocked: [{ option }] }] };
    const send = vi.fn<typeof fetch>(async (_, init) => Response.json(init?.method === 'POST' ? { action: 'brief', receipt: 'local' } : packet));
    const result = { ...option, finding: 'Investigate original checks', next: 'Read back the PR' };
    const worker = vi.fn(async () => ({ provider: 'codex' as const, model: 'fixture', effort: null, session: 'private', result }));
    expect(await supervise(data, 4318, wake, send, worker)).toBe('disabled');
    expect(send).not.toHaveBeenCalled();
    writeFileSync(join(root, 'repair-policy.json'), JSON.stringify({ ...diagnostic, investigate: true, supervise: true }), { mode: 0o600 });
    expect(await supervise(data, 4318, wake, send, worker)).toBe('brief');
    expect(JSON.stringify(worker.mock.calls)).not.toContain(key);
    expect(JSON.parse(String(send.mock.calls[1][1]?.body))).toEqual({ ...wake, supervision: result });
    result.revision = 'c'.repeat(64);
    expect(await supervise(data, 4318, wake, send, worker)).toBe('held');
    expect(send).toHaveBeenCalledTimes(3);
    writeFileSync(join(root, 'PAUSE'), '');
    expect(await supervise(data, 4318, wake, send, worker)).toBe('held');
    expect(send).toHaveBeenCalledTimes(3);
});

test('only an authenticated read sees both projects, including empty ones, outside deployment', async () => {
    const { recoveryRoute } = await import('../../../../server/overlord/recovery-route');
    const { store, dir } = stopped(), other = stopped('native').store;
    const root = join(dir, 'overlord'), token = '4'.repeat(64);
    mkdirSync(root, { mode: 0o700 });
    writeFileSync(join(root, 'recovery.key'), token, { mode: 0o600 });
    const url = new URL('http://127.0.0.1/api/overlord/recoveries?supervision=1');
    let fenced = false;
    const offices = { resumes: { read: () => ({ enabled: false }) }, stores: () => new Map([[store.project.id,store],[other.project.id,other]]),
        entries: new Map([[other.project.id, { store: other }],[store.project.id, { store }]]),
        projection: () => [], incidents: { current: () => [] }, fenced: () => fenced };
    const read = async (key = token) => (await recoveryRoute(
        new Request(url, { headers: { 'x-office-overlord': key } }), url, { offices } as never, { data:dir }))!;
    expect((await read('bad')).status).toBe(403);
    expect(await (await read()).json()).toMatchObject({ version:1, projects: [
        { project: 'alpha', pm: [], outbox: [] }, { project: 'brain', pm: [] },
    ] });
    fenced = true;
    expect((await read()).status).toBe(409);
});

test('large inboxes preserve each complete offer and disclose omitted background rows', async () => {
    const { sessionPrompt } = await import('../../../../server/overlord/supervision/session');
    const option = { action: 'brief', revision: 'd'.repeat(64) };
    const background = Array.from({ length: 500 }, () => ({ reason: '文'.repeat(360), option: undefined }));
    const prompt = sessionPrompt({ version: 1, projects: [{ project: 'alpha',
        blocked: [...background, { option, ...{ reason: 'Exact original evidence' } }] }] });
    expect(Buffer.byteLength(prompt!)).toBeLessThanOrEqual(192 * 1024);
    expect(prompt).toContain(option.revision);
    expect(prompt).toContain('Exact original evidence');
    expect(prompt).toContain('"omittedContextRows":500');
});
