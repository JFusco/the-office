import { afterEach, expect, test } from 'vitest';
import { commandRoute } from '../../../../server/office/http/commands';
import { cleanupFakes } from '../../delivery/support/fake-github';
import { closedVerdict } from '../../delivery/recovery/owner-completion/fixture';

afterEach(cleanupFakes);

test('operator decisions require one exact project, its coordinator, an open fence and a confirmed inspection', async () => {
    const { f, job } = closedVerdict();
    const { store, engine, execute } = f;
    const id = store.project.id;
    f.state.issue.node_id = 'issue-node';
    const coordinator = { execute, dependencyStores: () => new Map([[id, store]]) };
    let fenced = false;
    async function post(query: string, action: string, confirmation?: string, available = true, key = job.key) {
        const url = new URL('http://127.0.0.1:4318/api/commands?' + query);
        return (await commandRoute(new Request(url, { method: 'POST', body: JSON.stringify({ action, key, confirmation }) }),
            url, { store, engine, project: id, coordinator: available ? coordinator : undefined, offices: { fenced: () => fenced } } as never))!;
    }
    const query = 'project=' + id;
    for (const bad of ['', 'project=another', query + '&' + query])
        expect((await post(bad, 'inspect-closed-job')).status).toBe(400);
    expect((await post(query, 'inspect-closed-job', undefined, false)).status).toBe(400);
    expect((await post(query, 'inspect-closed-job', undefined, true, 'wrong')).status).toBe(400);
    expect((await post('', 'explain-closed-job')).status).toBe(400);
    expect((await post(query, 'explain-closed-job', undefined, true, '')).status).toBe(400);
    const local = await (await post(query, 'explain-closed-job')).json();
    expect(local).toMatchObject({ key: job.key, scope: 'local-only', automatic: [], explicit: [] });
    expect(local).not.toHaveProperty('confirmation');
    const report = await (await post(query, 'inspect-closed-job')).json();
    expect(job.status).toBe('blocked');
    fenced = true;
    await expect(post(query, 'retire-closed-job', report.confirmation)).rejects.toThrow('running GitHub');
    fenced = false;
    const result = await post(query, 'retire-closed-job', report.confirmation);
    expect(await result.json()).toMatchObject({ key: job.key, retired: true });
    expect(f.state.mutations).toEqual([]);
});
