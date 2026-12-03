import { beforeEach, expect, test, vi } from 'vitest';
import { commandRoute } from '../../../../server/office/http/commands';
import { fixture } from '../../delivery/recovery/superseded-base/fixture';

const handlers = vi.hoisted(() => ({
    fresh: vi.fn(),
    draft: vi.fn(),
}));
vi.mock('../../../../server/delivery/recovery/fresh-target/admit', () => ({ admitFreshTarget: handlers.fresh }));
vi.mock('../../../../server/delivery/recovery/published-target/admit', () => ({ integratePublishedTarget: handlers.draft }));

beforeEach(() => {
    handlers.fresh.mockReset();
    handlers.draft.mockReset();
});

function http() {
    const f = fixture();
    const bridge = { forProject: vi.fn(), refresh: vi.fn() };
    const coordinator = { execute: vi.fn(), sessionBridge: bridge };
    const submit = (publishedTarget: unknown, project: string | null, active: typeof coordinator | null = coordinator) => {
        const url = new URL('http://localhost/api/commands');
        if (project !== null) url.searchParams.set('project', project);
        const req = new Request(url, { method: 'POST', body: JSON.stringify({
            action: 'integrate-published-target', key: f.job.key, publishedTarget,
        }) });
        return commandRoute(req, url, {
            store: f.store, coordinator: active, offices: {}, loadedRevision: { hash: 'fixture' },
        } as never);
    };
    return { ...f, bridge, submit };
}

test('a tagged command reaches only fresh-target admission with the selected store and ownership bridge', async () => {
    const f = http();
    const input = { kind: 'original-stopped-update', ...f.packet };
    handlers.fresh.mockResolvedValue({ id: 'synthetic-grant' });
    const response = await f.submit(input, f.project.id);
    expect(response?.status).toBe(202);
    expect(await response!.json()).toEqual({ recovery: { id: 'synthetic-grant' } });
    expect(handlers.fresh).toHaveBeenCalledTimes(1);
    expect(handlers.fresh).toHaveBeenCalledWith(f.store, f.job.key, input, expect.any(Function), expect.any(Function), f.bridge);
    expect(handlers.draft).not.toHaveBeenCalled();
});

test.each([null, 'different-project'])('the tagged command refuses project selector %s before either handler acts', async project => {
    const f = http();
    const response = await f.submit({ kind: 'original-stopped-update', ...f.packet }, project);
    expect(response?.status).toBe(400);
    expect(handlers.fresh).not.toHaveBeenCalled();
    expect(handlers.draft).not.toHaveBeenCalled();
});

test('the tagged command requires the delivery coordinator', async () => {
    const f = http();
    const response = await f.submit({ kind: 'original-stopped-update', ...f.packet }, f.project.id, null);
    expect(response?.status).toBe(400);
    expect(handlers.fresh).not.toHaveBeenCalled();
    expect(handlers.draft).not.toHaveBeenCalled();
});

test('the pre-existing draft action retains its handler and original project default', async () => {
    const f = http();
    const packet = { job: f.job.id, previous: '' };
    handlers.draft.mockResolvedValue({ id: 'draft-episode' });
    const response = await f.submit(packet, null, null);
    expect(response?.status).toBe(202);
    expect(await response!.json()).toEqual({ recovery: { id: 'draft-episode' } });
    expect(handlers.draft).toHaveBeenCalledWith(f.store, f.job.key, packet, expect.any(Function), expect.any(Function));
    expect(handlers.fresh).not.toHaveBeenCalled();
});
