import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import type { TicketJob } from '../../../../src/shared';
import { proposalInput } from '../../../../server/delivery/repairs/saved-proposal';
import { sha } from '../../../../server/store/readback-evidence';
import { writerStore } from '../../scheduling/writer-store';

test('only the assigned head and repair round receive the original untrusted patch', () => {
    const store = writerStore(), dir = store.dataRoot, commit = 'a'.repeat(40);
    const root = join(dir, 'ticket-work', 'original'), hash = sha('example patch');
    const path = join(root, 'overlord-' + hash + '.diff');
    mkdirSync(root, { recursive: true });
    writeFileSync(path, 'example patch');
    const job = { id: 'original', stage: 'update-base', head: commit, repairCycle: { attempts: 1, phase: 'repair',
        proposal: { head: commit, round: 1, hash } } } as TicketJob;
    expect(proposalInput(store, job)).toContain('example patch');
    expect(proposalInput(store, { ...job, head: 'changed' })).toBe('');
    job.repairCycle!.attempts++;
    expect(proposalInput(store, job)).toBe('');
    job.repairCycle!.attempts--;
    writeFileSync(path, 'replacement');
    expect(() => proposalInput(store, job)).toThrow('changed');
});
