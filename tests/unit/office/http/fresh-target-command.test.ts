import { beforeEach, expect, test, vi } from 'vitest';
import { commandRoute } from '../../../../server/office/http/commands';
import { fixture } from '../../delivery/recovery/superseded-base/fixture';

const handlers = vi.hoisted(() => ({
    draft: vi.fn(),
}));
vi.mock('../../../../server/delivery/recovery/published-target/admit', () => ({ integratePublishedTarget: handlers.draft }));

beforeEach(() => {
    handlers.draft.mockReset();
});

function http() {
    const f = fixture();
    const coordinator = { execute: vi.fn() };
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
    return { ...f, submit };
}

test('the pre-existing draft action retains its handler and original project default', async () => {
    const f = http();
    const packet = { job: f.job.id, previous: '' };
    handlers.draft.mockResolvedValue({ id: 'draft-episode' });
    const response = await f.submit(packet, null, null);
    expect(response?.status).toBe(202);
    expect(await response!.json()).toEqual({ recovery: { id: 'draft-episode' } });
    expect(handlers.draft).toHaveBeenCalledWith(f.store, f.job.key, packet, expect.any(Function), expect.any(Function));
});
