import { randomUUID } from 'node:crypto';
import { afterEach, expect, test } from 'vitest';
import { originalBoardWrite, settleOriginalBoard } from '../../../../server/delivery/board/original-status-readback';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import type { EffectIntent } from '../../../../src/shared';

afterEach(cleanupFakes);

const route = { project: 'project', field: 'status', item: 'issue-card' }, edited = '2026-11-30T14:00:00Z';

/** A stopped card's uncertain return to its source lane; the board has recorded that lane at `edited` since. */
function returned(mode: 'native match' | 'moved revision' | 'missing mutation') {
    const f = fakeGitHub(), card = randomUUID();
    const job = f.candidate({ status: 'blocked', stage: 'implement',
        boardUpdates: [{ ...route, stage: 'implement', head: '', option: 'progress', target: 'In progress', at: edited, status: 'verified', detail: '' }],
        stoppedCard: { id: card, stop: 'stop', stage: 'implement', reason: 'Stopped', repository: f.store.project.repository, phase: 'commented',
            route: { ...route, source: 'progress', block: 'block' } } });
    Object.assign(f.state.cards[0], { status: 'progress', editedAt: edited });
    const operation = 'stopped-card:' + card + ':return', id = 'harness:' + job.id + ':' + operation, at = f.store.clock.now().toISOString();
    const revision = JSON.stringify(['value-issue-card', mode === 'moved revision' ? '2026-01-01T00:00:00Z' : edited]);
    const effect: EffectIntent = { id, work: { projectId: f.store.project.id, kind: 'delivery', id: job.id }, attemptId: job.id,
        operation: 'github-project-status', authorization: 'office-harness', target: route.project + ':' + route.item,
        payload: { ...route, option: 'progress' }, expectedState: { key: operation }, status: 'uncertain', createdAt: at, dispatchedAt: at,
        verifiedAt: '', error: 'Response lost', elapsedMs: null,
        receipt: { ...(mode !== 'missing mutation' && { mutation: id }), item: route.item, field: route.field, option: 'progress', revision } };
    f.store.putEffect(effect);
    return { f, job, effect };
}

test('settles an uncertain original board write on a native match, without sending it again', async () => {
    const { f, job, effect } = returned('native match');
    expect(originalBoardWrite(job, effect)).toBeDefined();
    await settleOriginalBoard(f.delivery, job, effect, () => {});
    expect(f.store.getEffect(effect.id)?.status).toBe('verified');
    expect(f.state.mutations).toEqual([]);
});

test.each([['moved revision', /field revision is unsettled/], ['missing mutation', /Missing original native board mutation/]] as const)(
    'refuses on a %s and leaves the write uncertain', async (mode, error) => {
        const { f, job, effect } = returned(mode);
        await expect(settleOriginalBoard(f.delivery, job, effect, () => {})).rejects.toThrow(error);
        expect(f.store.getEffect(effect.id)?.status).toBe('uncertain');
        expect(f.state.mutations).toEqual([]);
    });
