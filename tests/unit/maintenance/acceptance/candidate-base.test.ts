import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { admittedCandidateBase, assertTargetBase } from '../../../../server/maintenance/acceptance/candidate-base';
import { prepareMaintenanceCandidate } from '../../../../server/maintenance/publication/prepare-candidate';
import { handbackFixture } from './support/handback-fixture';
const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).reverse().forEach(fn => fn()));
test('a source-only target advance is held before a new write or candidate/worker preparation', async () => {
    const f = handbackFixture(cleanup), original = f.base, advanced = 'e'.repeat(40);
    const data = JSON.stringify({ base: original });
    f.run.acceptancePolicy = createHash('sha256').update(data).digest('hex');
    const dir = join(f.store.dataRoot, 'maintenance-v2', 'verification');
    mkdirSync(dir, { mode: 0o700 });
    writeFileSync(join(dir, f.run.acceptancePolicy + '.json'), data, { mode: 0o600 });
    const execute = vi.fn(async () => advanced + '\trefs/heads/main\n');
    await expect(assertTargetBase(f.store, f.run, execute)).rejects.toThrow(/target moved/);
    expect(execute).toHaveBeenCalledTimes(1);
    execute.mockClear();
    f.candidate.candidate!.base = advanced;
    await expect(prepareMaintenanceCandidate(f.store, execute, f.candidate, { number: 21, title: 'fixture' }, () => {}, admittedCandidateBase(f.store, f.run)))
        .rejects.toThrow(/base differs/);
    expect(execute).not.toHaveBeenCalled();
    expect(f.run.publication!.candidates[0].editor).toBeUndefined();
});
