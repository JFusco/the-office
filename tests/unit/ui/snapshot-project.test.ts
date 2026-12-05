import { expect, test } from 'vitest';
import { snapshotProjectId } from '../../../src/office/snapshot-project';
import type { OfficeProject } from '../../../src/shared';

test('the original installation owns untagged snapshots and a named project owns its own', () => {
    expect(snapshotProjectId({})).toBe('cec');
    const project: OfficeProject = { id: 'support', name: 'Support', provider: 'azure', repo: '/tmp/support', repository: 'support', target: 'main' };
    expect(snapshotProjectId({ project })).toBe('support');
});
