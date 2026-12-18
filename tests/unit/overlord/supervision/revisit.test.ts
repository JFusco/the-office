import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { recoveryRoute } from '../../../../server/overlord/recovery-route';
import { latest } from '../../../../server/overlord/investigation/journal';
import { supervise } from '../../../../server/overlord/supervision/session';
import { digest } from '../../../../server/store/readback-evidence';
import { coordination } from '../../../../server/scheduling/coordination';
import { diagnostic } from '../follow-checkpoint-fixture';
import { stopped } from '../recovery-fixture';

function outside() {
    const { store, blocked, dir, commit } = stopped(), data = realpathSync(dir);
    const root = join(data, 'overlord'), wake = { instance: 'active', commit };
    mkdirSync(root, { mode: 0o700 });
    writeFileSync(join(root, 'recovery.key'), 'a'.repeat(64), { mode: 0o600 });
    const policy = join(root, 'repair-policy.json');
    writeFileSync(policy, JSON.stringify({ ...diagnostic, investigate: true, supervise: true }), { mode: 0o600 });
    const job = { id: 'original', key: 'GH-11', stage: 'implement', status: 'blocked', steps: [],
        detail: 'Check source', requestedAt: store.clock.now().toISOString(), head: '', pr: 0 };
    store.state.coordination = coordination();
    store.state.coordination.jobs = [job as never];
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: job.id };
    blocked[0].stage = job.stage;
    store.state.workLog = [{ id: 'worker', stage: 'github-implement', requestId: job.id, ticket: job.key,
        quotaWriter: true, status: 'completed', executionStatus: 'completed' } as never];
    const control = { clear: true, decline: false, lost: false, posts: 0 };
    const offices = { serviceInstanceId: wake.instance, resumes: { read: () => ({ enabled: true }) },
        stores: () => new Map([[store.project.id, store]]), entries: new Map([[store.project.id, { store }]]),
        projection: (_: unknown, lane: string) => lane === 'delivery' ? blocked : [],
        incidents: { current: () => [] }, fenced: () => false,
        sessions: { refresh: async () => {}, forProject: () => ({ fresh: true, complete: true, key: job.key,
            project: store.project.id, ownership: { status: control.clear ? 'clear' : 'owned', matches: [] } }) } };
    const send: typeof fetch = async (input, init) => {
        const req = new Request(input, init);
        if (req.method === 'POST') {
            req.headers.set('content-length',String(Buffer.byteLength(String(init?.body))));
            control.posts++;
            if (control.decline) control.clear = false;
        }
        const reply = await recoveryRoute(req, new URL(req.url), { offices } as never, { data, release: () => commit });
        if (req.method === 'POST' && control.lost) throw Error('Response lost');
        return reply!;
    };
    const worker = vi.fn(async ({ prompt, id, dir }: { prompt: string; id: string; dir: string }) => {
        const { revision, action } = JSON.parse(prompt.split('\n')[1]).projects[0].blocked[0].option;
        const result = { revision, action, finding: 'Check original worker', next: 'Verify review' };
        writeFileSync(join(dir, id + '.attempts.json'), '{}', { flag: 'wx', mode: 0o600 });
        writeFileSync(join(dir, id + '.receipt.json'), JSON.stringify({ started: { decisionId: id },
            head: commit, result: digest(result) }), { flag: 'wx', mode: 0o600 });
        return { provider: 'codex' as const, model: 'fixture', effort: null, session: 'private', result };
    });
    return { control, store, worker, policy, wake, run: () => supervise(data, 4318, wake, send, worker) };
}

test('outside session reaches a real scheduler receipt through the authenticated HTTP route', async () => {
    const { run, store, control } = outside();
    expect(await run()).toBe('reconcile');
    expect(latest(store)[0].intervention?.receipt).toBe(store.state.coordination?.requests?.[0].id);
    expect(await run()).toBe('idle');
    expect(control.posts).toBe(1);
});

test('an explicit pre-admission refusal permits one follow-up on a fresh matching read', async () => {
    const { run, store, control, worker } = outside();
    control.decline = true;
    expect(await run()).toBe('declined');
    expect(latest(store)).toHaveLength(0);
    expect(await run()).toBe('idle');
    control.clear = true;
    control.decline = false;
    await Promise.all([run(), run()]);
    expect(control.posts).toBe(2);
    expect(worker).toHaveBeenCalledTimes(1);
    expect(store.state.coordination?.requests).toHaveLength(1);
    expect(latest(store)[0].intervention?.receipt).toBe(store.state.coordination?.requests?.[0].id);
});

test('a lost refusal is ambiguous and does not permit another POST', async () => {
    const { run, control, worker } = outside();
    control.decline = control.lost = true;
    await expect(run()).rejects.toThrow('Response lost');
    control.clear = true;
    control.decline = control.lost = false;
    expect(await run()).toBe('held');
    expect(worker).toHaveBeenCalledTimes(1);
    expect(control.posts).toBe(1);
});

test('a second refusal ends the allowance and a different service or policy cannot spend it', async () => {
    const { run, control, wake, policy } = outside();
    control.decline = true;
    expect(await run()).toBe('declined');
    control.clear = true;
    wake.instance = 'new';
    expect(await run()).toBe('held');
    wake.instance = 'active';
    writeFileSync(policy, JSON.stringify({ ...diagnostic, investigate: true, supervise: true }) + '\n');
    expect(await run()).toBe('held');
    writeFileSync(policy, JSON.stringify({ ...diagnostic, investigate: true, supervise: true }));
    expect(await run()).toBe('declined');
    control.clear = true;
    expect(await run()).toBe('held');
    expect(control.posts).toBe(2);
});

test('an expired decision stays held even if the original work becomes eligible', async () => {
    const { run, control } = outside();
    control.decline = true;
    expect(await run()).toBe('declined');
    control.clear = true;
    const time = vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 31 * 60000);
    try { expect(await run()).toBe('held'); }
    finally { time.mockRestore(); }
    expect(control.posts).toBe(1);
});
