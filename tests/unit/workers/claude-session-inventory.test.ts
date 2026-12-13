import { describe, expect, it, vi } from 'vitest';
import { claudeSessions } from '../../../server/workers/claude-session-inventory';
import { SessionBridge, type LiveSession } from '../../../server/workers/session-bridge';
import type { Store } from '../../../server/store/store';

const interactive = { sessionId: 'chat-1', cwd: '/brain', kind: 'interactive', status: 'idle', pid: 100 };
const background = { sessionId: 'chat-2', id: 'job-2', cwd: '/brain', kind: 'background' };
const busyAfterDone = { ...background, state: 'done', status: 'busy', pid: 9 };
const active = (...rows: object[]) => claudeSessions(JSON.stringify(rows), 'active');

describe('native Claude session metadata', () => {
    it('preserves the original activity mapping and bounded title for old interactive and background rows', () => {
        for (const [value, status] of [['working','active'], ['running','active'], ['busy','active'], ['waiting','waiting'], ['idle','idle']]) {
            expect(active({ sessionId: 'legacy', cwd: '/brain', status: value, name: 'Public label\nsecond line' })[0])
                .toMatchObject({ id: 'legacy', cwd: '/brain', provider: 'claude', status, title: 'Public label' });
        }
    });
    it.each(['done', 'failed', 'stopped'])('only the historical list omits an ended %s record without process activity', state => {
        const ended = { ...background, state };
        expect(claudeSessions(JSON.stringify([ended, interactive])).map(s => s.id)).toEqual(['chat-1']);
        expect(() => active(ended, interactive)).toThrow(/unavailable/);
        expect(claudeSessions(JSON.stringify([{ kind: 'background', id: 'short', cwd: '/brain', state }]))).toEqual([]);
    });
    it.each([
        [{ state: 'working' }, 'active'],
        [{ state: 'blocked' }, 'waiting'],
        [{ state: 'working', status: 'idle', pid: 9 }, 'active'],
        [{ state: 'blocked', status: 'waiting', waitingFor: 'input needed', pid: 9 }, 'waiting'],
        [{ state: 'done', status: 'idle', pid: 9 }, 'idle'],
        [{ state: 'done', status: 'busy', pid: 9 }, 'active'],
    ] as const)('keeps provider task and live process evidence for %o', (fields, status) => {
        expect(active(interactive, { ...background, ...fields }).map(s => s.status)).toEqual(['idle', status]);
    });
    it.each([
        { ...background, state: 'working', sessionId: undefined }, { ...background, state: 'working', pid: 10 },
        { ...background, state: 'blocked', status: 'unrecognized' }, { ...background, state: 'unknown', status: 'idle' },
        { ...background, state: 'stopped', status: 'busy', pid: 10 }, { ...background, state: 'blocked', status: 'busy' },
        { ...background, state: 'done', status: 'waiting' }, { ...background, state: 'working', status: 'waiting' },
        { ...busyAfterDone, kind: undefined }, { ...busyAfterDone, id: undefined }, { ...busyAfterDone, id: ' ' },
        { ...busyAfterDone, sessionId: undefined }, { ...busyAfterDone, cwd: 'relative' },
        { ...busyAfterDone, pid: undefined }, { ...busyAfterDone, pid: 0 }, { ...busyAfterDone, pid: 300 },
        { ...busyAfterDone, waitingFor: 'input' }, { ...busyAfterDone, status: 'running' },
        { ...background, state: 'blocked', pid: -1 }, { ...background, state: 'working', waitingFor: 'input needed' },
        { ...interactive, sessionId: '  ' }, { ...interactive, sessionId: 1 }, { ...interactive, cwd: 'relative' },
        { ...interactive, cwd: null }, { ...interactive, status: undefined }, { ...background, status: 'idle', kind: 'unknown' },
        { ...interactive, id: 'background-only' }, { ...interactive, status: 'waiting', waitingFor: 7 },
    ])('rejects a malformed or conflicting sibling without publishing partial metadata', bad => {
        const good = { ...interactive, sessionId: 'separate', pid: 300 };
        expect(() => active(good, bad)).toThrow(/unavailable/);
        expect(() => active(bad, good)).toThrow(/unavailable/);
    });
    it('rejects two live sessions reporting the same process in either order', () => {
        const sibling = { ...interactive, sessionId: 'separate', pid: 300 };
        const conflicting = { ...background, cwd: '/other', state: 'working', status: 'busy', pid: interactive.pid };
        expect(() => active(sibling, interactive, conflicting)).toThrow(/unavailable/);
        expect(() => active(sibling, conflicting, interactive)).toThrow(/unavailable/);
    });
    it('rejects repeated session or background identities before discarded history could hide the conflict', () => {
        const ended = { ...background, state: 'done' }, live = { ...background, state: 'working' };
        for (const rows of [[ended, live], [live, ended], [live, { ...live, sessionId: 'another' }], [interactive, interactive]])
            expect(() => claudeSessions(JSON.stringify(rows))).toThrow(/unavailable/);
        expect(() => claudeSessions('native-private-value')).toThrow(/^Claude session inventory is invalid$/);
    });
    it('permits one compatible legacy active/idle pair in either order', () => {
        const idle = { sessionId: 'legacy', cwd: '/project', status: 'idle' };
        const working = { ...idle, status: 'working' };
        expect(active(idle, working).map(s => s.status)).toEqual(['idle', 'active']);
        expect(active(working, idle).map(s => s.status)).toEqual(['active', 'idle']);
        for (const other of [idle, { ...working, cwd: '/different' }, { ...working, name: 'other' },
            { ...working, sessionId: 'LEGACY' }, { ...working, pid: 14 }, { ...working, kind: 'interactive' }]) {
            expect(() => active(idle, other)).toThrow(/unavailable/);
            expect(() => active(other, idle)).toThrow(/unavailable/);
        }
        expect(() => active(working, working)).toThrow(/unavailable/);
        expect(() => active(working, idle, idle)).toThrow(/unavailable/);
    });
});

it('requests only the native active list, preserving the startup and per-read ownership gates', async () => {
    const store = { project: { id: 'brain', provider: 'github', repository: 'example/brain', repo: '/brain' },
        state: { workLog: [], coordination: { jobs: [] } } } as unknown as Store;
    const owner = { ...background, state: 'blocked', name: 'GH-44' };
    const malformed = { ...background, sessionId: undefined, state: 'working' };
    let nativeRows: object[] = [interactive, malformed];
    const execute = vi.fn(async (program: string, args: string[]) => {
        if (program === 'git') return '/brain/.git';
        if (program === 'claude' && args.join(' ') === 'agents --json') return JSON.stringify(nativeRows);
        throw new Error('Unexpected provider command');
    });
    const identity = async (sessions: LiveSession[]) => sessions;
    const bridge = new SessionBridge(() => [store], execute, async () => [],
        async () => Object.assign([], { unaccounted: [], besideRuntime: [] }), identity, identity);
    await bridge.refresh();
    expect(bridge.current.complete).toBe(false);
    expect(bridge.firstCompleteAt).toBe('');
    nativeRows = [interactive, owner];
    await bridge.refresh();
    expect(bridge.current.complete).toBe(true);
    const firstComplete = bridge.firstCompleteAt;
    expect(firstComplete).toBeTruthy();
    expect(bridge.forProject(store, 'GH-44').ownership.status).toBe('owned');
    nativeRows = [interactive, { ...busyAfterDone, name: 'GH-44' }];
    await bridge.refresh();
    expect(bridge.current.complete).toBe(true);
    expect(bridge.forProject(store, 'GH-44').ownership).toMatchObject({
        status: 'owned', matches: [{ id: background.sessionId, status: 'active' }],
    });
    expect(bridge.forProject(store, 'GH-45').ownership.status).toBe('clear');
    nativeRows = [interactive, malformed];
    await bridge.refresh();
    expect(bridge.current.complete).toBe(false);
    expect(bridge.current.sessions).toEqual([]);
    expect(bridge.forProject(store, 'GH-44').ownership.status).toBe('unavailable');
    expect(bridge.firstCompleteAt).toBe(firstComplete);
    const reads = execute.mock.calls.filter(([program]) => program === 'claude');
    expect(reads).toEqual(Array(4).fill(['claude', ['agents','--json'], { timeout: 60000, readOnly: true }]));
});
