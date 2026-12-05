import { expect, test } from 'vitest';
import { fixture } from './fixtures';
import { implementationContinuationRoute } from '../../../../server/jira-azure/implementation-continuation/routes';

test.each(['/api/jira/saved-implementation', '/api/cec/saved-implementation'])('read-only preview on %s validates the bound ticket without dispatch', async path => {
    const f = fixture(); try {
        const invoke = (path: string, method = 'GET') => {
            const url = new URL(path, 'http://fixture.invalid');
            return implementationContinuationRoute(new Request(url, { method }), url, f.store);
        };
        expect(await invoke('/api/other')).toBeUndefined();
        expect((await invoke(path, 'POST'))?.status).toBe(405);
        expect((await invoke(path + '?ticket=GH-70'))?.status).toBe(400);
        // Refuse before touching Git or a provider; this original writer is not settled.
        f.work.status = 'running';
        const response = await invoke(`${path}?ticket=${f.t.key}`);
        expect(await response?.json()).toMatchObject({ available: false, reason: expect.stringContaining('active') });
        expect(f.store.state.deliveryQueue || []).toHaveLength(0);
    } finally { f.close(); }
});
