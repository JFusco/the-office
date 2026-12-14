import { afterEach, expect, test } from 'vitest';
import { existsSync, mkdirSync, renameSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupDeliveryScratch, scratchInstructions } from '../../../../server/delivery/candidate/delivery-scratch';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);
function fixture() {
    const f = fakeGitHub(), job = f.candidate({ status: 'completed' }), root = f.artifactRoot(job);
    const scratch = resolve(root, '.office-scratch');
    mkdirSync(scratch);
    for (const file of ['test.png', 'notes.txt']) writeFileSync(resolve(scratch, file), 'temporary');
    writeFileSync(resolve(root, 'report.png'), 'retained');
    return { f, job, root, scratch, clean: () => cleanupDeliveryScratch(f.store, f.delivery.jobs) };
}

test('only the reserved folder goes, including temporary screenshots, once', () => {
    const { f, root, scratch, clean } = fixture();
    expect(scratchInstructions(root)).toContain(scratch);
    clean(); clean();
    expect(existsSync(scratch)).toBe(false);
    expect(existsSync(resolve(root, 'report.png'))).toBe(true);
    expect(f.store.state.events.filter(e => e.kind === 'delivery-scratch-removed')).toHaveLength(1);
});

test('an active job, pending cleanup, reference, running worker or linked parent protects the files', () => {
    const { f, job, root, scratch, clean } = fixture();
    job.status = 'blocked'; clean(); expect(existsSync(scratch)).toBe(true);
    job.status = 'cancelled';
    job.candidateCleanup = { status: 'pending', detail: '', at: '' };
    clean(); expect(existsSync(scratch)).toBe(true);
    delete job.candidateCleanup;
    job.detail = resolve(scratch, 'test.png');
    clean(); expect(existsSync(scratch)).toBe(true);
    job.detail = '';
    f.store.state.workLog = [{ requestId: job.id, status: 'running' } as any];
    clean(); expect(existsSync(scratch)).toBe(true);
    f.store.state.workLog = [];
    renameSync(root, root + '-away');
    symlinkSync(root + '-away', root, 'dir');
    clean(); expect(existsSync(scratch)).toBe(true);
});
