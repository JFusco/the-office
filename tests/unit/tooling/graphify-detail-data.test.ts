import { createRequire } from 'node:module';
import { Script } from 'node:vm';
import { expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const { detailData } = require('../../../scripts/graphify/detail-data.cjs');

it('reconstructs heterogeneous records synchronously and keeps data out of HTML markup', () => {
    const records = [
        { id: '1', count: 1, enabled: false, extra: null, evidence: [1, { title: '</script>🔥' }] },
        { id: 1, ['__proto__']: 'ordinary data', ['<script>']: '"\\\n\u2028\u2029' },
        {},
    ];
    const source = detailData(records);
    expect(source).not.toContain('<');
    expect(new Script(source).runInNewContext()).toEqual(records);
    expect(new Script(detailData([])).runInNewContext()).toEqual([]);
});

it('compacts repeated values while keeping reconstructed object fields independent', () => {
    const records = Array.from({ length: 100 }, (_, id) => ({
        from: 'server_delivery_publication_publishmetadata',
        to: String(id), color: { opacity: 0.7 }, title: 'references [EXTRACTED]',
    }));
    const source = detailData(records);
    expect(Buffer.byteLength(source)).toBeLessThan(Buffer.byteLength(JSON.stringify(records)) / 2);
    const data = new Script(source).runInNewContext();
    expect(data).toEqual(records);
    expect(data[0].color).not.toBe(data[1].color);
});
