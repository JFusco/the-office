import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { localBindings } from '../../../server/office/local-config';

const roots: string[] = [];
afterEach(() => { vi.unstubAllEnvs(); roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })); });

test('delivery concurrency is optional and bounded to whole numbers from 1 to 3', () => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-concurrency-config-')); roots.push(root);
    vi.stubEnv('VITEST', ''); vi.stubEnv('NODE_ENV', 'production');
    const write = (config: unknown) => writeFileSync(resolve(root, 'office-config.json'), JSON.stringify(config));
    write({}); expect(localBindings(root).delivery).toBeUndefined();
    write({ delivery: {} }); expect(localBindings(root).delivery).toEqual({});
    for (const concurrency of [1, 2, 3]) { write({ delivery: { concurrency } }); expect(localBindings(root).delivery?.concurrency).toBe(concurrency); }
    for (const concurrency of [0, 4, 1.5, '2', -1]) { write({ delivery: { concurrency } }); expect(() => localBindings(root)).toThrow('Delivery concurrency'); }
    write({ delivery: {writerRouts:[]} }); expect(() => localBindings(root)).toThrow('Delivery concurrency and writerRoutes');
    write({ delivery: {writerRoutes:[]} }); expect(localBindings(root).delivery).toEqual({});
    write({ delivery: null }); expect(() => localBindings(root)).toThrow('Delivery concurrency');
});

test('a retired writerRoutes list is accepted and dropped unread, and the quota settings beside it still load', () => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-retired-routes-config-')); roots.push(root);
    vi.stubEnv('VITEST', ''); vi.stubEnv('NODE_ENV', 'production');
    const write = (config: unknown) => writeFileSync(resolve(root, 'office-config.json'), JSON.stringify(config));
    const quotaRoutes = [{ stage: 'implement', role: 'developer', provider: 'codex', model: 'gpt-6-astra', effort: 'high' }];
    const legacy = [{ project: 'example', repository: 'owner/example', ticket: 'GH-1', job: crypto.randomUUID(), stage: 'implement',
        provider: 'codex', model: 'gpt-6-astra', effort: 'high' }];
    // No value is validated: a list this build once refused, or one that is not a list, cannot stop start-up.
    for (const writerRoutes of [legacy, [...legacy, ...legacy], [{ unknown: true }], 'not a list', null]) {
        write({ delivery: { concurrency: 2, writerRoutes, quotaRoutes } });
        const delivery = localBindings(root).delivery;
        expect(delivery).toEqual({ concurrency: 2, quotaRoutes });
        expect(delivery).not.toHaveProperty('writerRoutes');
    }
    // The key beside it is still checked.
    write({ delivery: { writerRoutes: legacy, quotaRoutes: [{ ...quotaRoutes[0], provider: 'claude' }] } });
    expect(() => localBindings(root)).toThrow();
});
