import { spawnSync } from 'node:child_process';
import { expect, test } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { Engine } from '../../../server/scheduling/engine';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';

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
            if (!init) return Response.json({ messages: [{ id: ${JSON.stringify(id)}, from: 'human', to: 'pm', recheck: true }],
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
