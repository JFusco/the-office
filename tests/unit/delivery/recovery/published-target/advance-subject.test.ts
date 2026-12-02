import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { priorMove } from '../../../../../server/delivery/stopped-card/board-write';
import { cleanupFakes } from '../../support/fake-github';
import { advanceFixture } from './advance-fixture';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); cleanupFakes(); });

test('a competing claim, missing native proof and a replaced returned revision each keep the observation held', async () => {
    const f = await advanceFixture();
    const held = async (reason: RegExp) => {
        expect(await f.call()).toMatchObject({observation: null, assessment: {evidence: 'unverified', reasons: expect.arrayContaining([expect.stringMatching(reason)])}});
        expect(f.episode.observations).toBeUndefined();
    };
    const claim = f.store.claimWork({projectId: f.store.project.id, kind: 'delivery', id: f.job.id}, 'competing owner', 'update-base', 'delivery')!;
    await held(/running update-base/);
    f.store.finishClaim(claim.id, 'completed');
    const native = join(f.store.dataRoot, 'sessions', f.input.worker, 'error.json'), contents = readFileSync(native);
    unlinkSync(native);
    await held(/original|artifact|ENOENT|evidence/i);
    writeFileSync(native, contents);
    const field = priorMove(f.store, f.job, f.job.stoppedCard!, true)!;
    const receipt = field.receipt as {revision: string};
    const changed = '2099-01-01T00:00:00.000Z';
    f.state.cards[0].editedAt = changed;
    f.store.putEffect({...field, receipt: {...receipt, revision: JSON.stringify([JSON.parse(receipt.revision)[0], changed])}});
    await held(/returned issue revision/);
});

test('even settled and matching later publication evidence and same-count Effect changes hold the record', async () => {
    const f = await advanceFixture(), original = priorMove(f.store, f.job, f.job.stoppedCard!, true)!;
    const row = {...original, id: 'separate-subject-write', operation: 'github-pr-metadata', target: f.job.prUrl, createdAt: f.job.staleDraftRefresh!.admittedAt};
    f.store.putEffect({...row, status: 'uncertain'});
    expect(await f.call()).toMatchObject({ observation: null, assessment: {reasons: expect.arrayContaining([expect.stringMatching(/originating read-back/)])} });
    f.store.putEffect(row);
    expect(await f.call()).toMatchObject({ observation: null, assessment: {reasons: expect.arrayContaining([expect.stringMatching(/later publication/)])} });
    const comment = {...row, operation: 'github-issue-comment'};
    f.store.putEffect(comment);
    const count = f.store.db.prepare('SELECT COUNT(*) n FROM effects').get();
    f.controls.onCompare = () => f.store.putEffect({...comment, verifiedAt: '2099-01-01T00:00:00.000Z'});
    expect(await f.call()).toMatchObject({ observation: null, assessment: {reasons: expect.arrayContaining([expect.stringMatching(/Effects changed/)])} });
    expect(f.store.db.prepare('SELECT COUNT(*) n FROM effects').get()).toEqual(count);
    expect(f.store.getEffect(comment.id)?.status).toBe('verified');
    expect(f.episode.observations).toBeUndefined();
});
