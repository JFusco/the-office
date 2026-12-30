import { spawnSync } from 'node:child_process';
import { afterEach, expect, test } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { Engine } from '../../../server/scheduling/engine';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { reconcileReadRetries } from '../../../server/scheduling/read-retries';
import type { HumanAction, TeamMessage } from '../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import { STOPPED, transientDraft } from '../delivery/attempts/retry-fixture';

afterEach(cleanupFakes);

test('CLI Outbox lists monitored delivery with its phase alongside open actions', () => {
    const { f: { store, engine, root }, job } = transientDraft(fakeGitHub());
    store.state.paused = false;
    store.clock = { ...store.clock, now: () => new Date(STOPPED) };
    reconcileReadRetries(store, store.clock.now());
    const read = () => writerOutbox(store, store.state, deliveryTeamQueue(store, []));
    engine.agents.readWriterOutbox = read;
    const action = read().find(item => item.id === 'ticket-job:' + job.id)!;
    expect(action).toMatchObject({ status: 'watching', delivery: { phase: 'Waiting · automatic retry of draft PR' } });
    const open = { id: 'question:open', status: 'open' };
    const outbox = [open, action, { id: 'question:resolved', status: 'resolved' }];
    const preload = 'data:text/javascript,' + encodeURIComponent(`
        globalThis.fetch = async (url, init) => {
            if (init || new URL(url).pathname !== '/api/office') throw new Error('Unexpected request');
            return Response.json(${JSON.stringify({ outbox })});
        };
    `);
    const result = spawnSync(process.execPath, ['--import', 'tsx', '--import', preload, 'server/cli.ts', 'outbox',
        '--project', store.project.id], { encoding: 'utf8', timeout: 20000 });
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual([open, action]);
    expect(() => new Conversations(store, engine, root).enqueue({ id: crypto.randomUUID(), ticket: job.key,
        actionId: action.id, body: 'Can I retry?', deliveryVisit: action.delivery?.visit })).toThrow('The Office is tracking');
});

// Exercise the real CLI against a fake snapshot and transport. The receiving Office still decides eligibility.
test('a stale CLI hours reply surfaces the refusal and cannot queue a refresh', () => {
    const preload = 'data:text/javascript,' + encodeURIComponent(`
        globalThis.fetch = async (_url, init) => {
            if (!init) return Response.json({ project: { provider: 'github', id: 'brain' }, tickets: [{key:'GH-12'}],
                messages: [], outbox: [{id:'time:hours',ticket:'GH-12',role:'pm',status:'open'}] });
            console.error(init.body);
            return Response.json({ error: 'No check is available for this item.' }, {status:400});
        };
    `);
    const result = spawnSync(process.execPath, ['--import', 'tsx', '--import', preload, 'server/cli.ts', 'reply', 'time:hours',
        '--project', 'brain', '--recheck'], { encoding: 'utf8', input: 'What happened?', timeout: 20000 });
    expect(result.status).toBe(1);
    expect(result.stdout).toContain('No check is available');
    const data = JSON.parse(result.stderr.trim().split('\n').find(line => line.startsWith('{'))!);
    expect(data).toMatchObject({ ticket: 'GH-12', actionId: 'time:hours', role: 'pm', recheck: true });
    const store = new Store(':memory:', projectById('brain'));
    try {
        const chat = new Conversations(store, new Engine(store));
        expect(() => chat.enqueue(data)).toThrow('No check is available');
        expect(store.state.messages).toEqual([]);
        expect(store.state.coordination?.requests ?? []).toEqual([]);
    } finally { store.close(); }
});

test('a CLI retry keeps the saved human recipient and omits a revision for a legacy check', () => {
    const id = crypto.randomUUID();
    const preload = 'data:text/javascript,' + encodeURIComponent(`
        globalThis.fetch = async (_url, init) => {
            if (!init) return Response.json({ messages: [{ id: ${JSON.stringify(id)}, from: 'human', to: 'pm', recheck: true,
                actionId: 'ticket:CEC-12:qa', ticket: 'CEC-12' }],
                outbox: [{ id: 'ticket:CEC-12:qa', ticket: 'CEC-12', role: 'qa', status: 'open' }] });
            return Response.json(JSON.parse(init.body));
        };
    `);
    const result = spawnSync(process.execPath, ['--import', 'tsx', '--import', preload, 'server/cli.ts', 'reply', 'ticket:CEC-12:qa',
        '--project', 'cec', '--recheck', '--id', id], { encoding: 'utf8', input: 'What happened?', timeout: 20000 });
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({
        id, role: 'pm', ticket: 'CEC-12', actionId: 'ticket:CEC-12:qa', body: 'What happened?', recheck: true,
    });
});

test('ordinary CLI chat replays only the same ticket and request', () => {
    const { store, engine, root } = fakeGitHub();
    const chat = new Conversations(store, engine, root);
    const id = crypto.randomUUID(), ticket = 'GH-5', body = 'What happened?';
    const saved = chat.enqueue({ id, ticket, body });
    const preload = 'data:text/javascript,' + encodeURIComponent(`
        globalThis.fetch = async (_url, init) => init ? Response.json(JSON.parse(init.body)) :
            Response.json(${JSON.stringify({ outbox: [], messages: [saved] })});
    `);
    const submit = (key: string) => {
        const result = spawnSync(process.execPath, ['--import', 'tsx', '--import', preload, 'server/cli.ts', 'chat',
            '--project', store.project.id, '--id', id, '--ticket', key], { encoding: 'utf8', input: body, timeout: 20000 });
        expect(result.status, result.stderr).toBe(0);
        return chat.enqueue(JSON.parse(result.stdout));
    };
    expect(submit(ticket)).toBe(saved);
    expect(() => submit('GH-6')).toThrow('Message ID already belongs to a different request');
    expect(store.state.messages).toEqual([saved]);
});

test('CLI delivery replies carry the displayed visit and exact retries carry the original visit', () => {
    const { store, engine, candidate, root } = fakeGitHub();
    const job = candidate({ status: 'blocked', stage: 'validate', detail: 'QA requires a decision.',
        stop: { at: STOPPED, kind: 'authority' } });
    const actionId = 'ticket-job:' + job.id, body = 'What happened?';
    const chat = new Conversations(store, engine, root);
    const legacy = chat.enqueue({ id: crypto.randomUUID(), ticket: job.key, actionId, body });
    const outbox = () => writerOutbox(store, store.state, deliveryTeamQueue(store, []));
    engine.agents.readWriterOutbox = outbox;
    const snapshot = () => ({ outbox: outbox(), messages: store.state.messages });
    const invoke = (shown: { outbox: HumanAction[]; messages: TeamMessage[] }, id: string, input = body) => {
        const preload = 'data:text/javascript,' + encodeURIComponent(`
            globalThis.fetch = async (_url, init) => init ? Response.json(JSON.parse(init.body)) : Response.json(${JSON.stringify(shown)});
        `);
        return spawnSync(process.execPath, ['--import', 'tsx', '--import', preload, 'server/cli.ts', 'reply', actionId,
            '--project', store.project.id, '--id', id], { encoding: 'utf8', input, timeout: 20000 });
    };
    const read = (shown: ReturnType<typeof snapshot>, id: string = crypto.randomUUID(), input = body) => {
        const result = invoke(shown, id, input);
        expect(result.status, result.stderr).toBe(0);
        return JSON.parse(result.stdout);
    };
    const first = snapshot();
    const submitted = read(first);
    expect(submitted.deliveryVisit).toBe(first.outbox.find(item => item.id === actionId)?.delivery?.visit);
    const saved = chat.enqueue(submitted);
    expect(saved.deliveryVisit).toBe(submitted.deliveryVisit);
    job.stop!.at = '2026-11-24T18:01:00.000Z';
    const stale = read(first);
    expect(stale.deliveryVisit).toBe(saved.deliveryVisit);
    expect(() => chat.enqueue(stale)).toThrow('Delivery changed');
    expect(chat.enqueue(read(snapshot(), saved.id))).toBe(saved);
    const legacyRetry = read(snapshot(), legacy.id);
    expect(legacyRetry).not.toHaveProperty('deliveryVisit');
    expect(chat.enqueue(legacyRetry)).toBe(legacy);
    const missing = { ...snapshot(), outbox: [] };
    expect(chat.enqueue(read(missing, saved.id))).toBe(saved);
    expect(chat.enqueue(read(missing, legacy.id))).toBe(legacy);
    expect(() => chat.enqueue(read(missing, saved.id, 'Changed reply'))).toThrow('Message ID already belongs to a different request');
    const unknown = invoke(missing, crypto.randomUUID());
    expect(unknown.status).toBe(1);
    expect(unknown.stderr).toContain('Outbox item not found');
    expect(store.state.messages).toEqual([legacy, saved]);
});
