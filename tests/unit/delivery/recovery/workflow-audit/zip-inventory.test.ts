import { expect, test } from 'vitest';
import { zipInventory } from '../../../../../server/delivery/recovery/workflow-audit/zip-inventory';
import { empty, zipWithName } from './fixture';

test('inventories a valid empty EOCD and a real nonempty central directory without entry contents', () => {
    expect(zipInventory(empty)).toEqual({ count: 0, names: [] });
    expect(zipInventory(zipWithName('refresh\u0000.txt'))).toEqual({
        count: 1, names: [{ sha256: expect.stringMatching(/^[a-f0-9]{64}$/), display: 'refresh.txt' }],
    });
    expect(zipInventory(Buffer.concat([Buffer.from('junk'), empty]))).toBeUndefined();
    expect(zipInventory(empty.subarray(0, 21))).toBeUndefined();
    const split = Buffer.from(empty); split.writeUInt16LE(1, 4);
    expect(zipInventory(split)).toBeUndefined();
    const broken = zipWithName('job.txt'); broken[0] = 0;
    expect(zipInventory(broken)).toBeUndefined();
});
