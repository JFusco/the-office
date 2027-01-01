import { passingResult } from '../../support/marker-records';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { routeAutomationMerge } from '../../../../../server/delivery/readiness/automation-merge';
import * as sources from '../../../../../server/delivery/readiness/major-upgrades/sources';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { verifyValidationReturn } from '../../../../../server/delivery/readiness/major-upgrades/validation-return';
import { recheckMajorValidation } from '../../../../../server/delivery/readiness/major-upgrades/validation-recheck';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import * as lane from '../../../../../server/delivery/stopped-card/status-revision';
import { stopped } from './stopped-major';

vi.mock('../../../../../server/delivery/readiness/publisher-wait', () => ({ publisherWait: async () => undefined }));
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function returnedValidation(hasReceipt = true) {
    const f = stopped(), { store, job } = f;
    job.stage = 'validate';
    const card = job.stoppedCard!;
    card.stage = 'validate';
    card.stop = stoppedAt(job);
    card.route = { project: 'board', item: 'item', field: 'field', block: 'b', source: 's' };
    const at = store.clock.now().toISOString(), key = 'stopped-card:' + card.id + ':return';
    if (hasReceipt) store.putEffect({ id: 'harness:' + job.id + ':' + key,
        work: { kind: 'delivery', id: job.id, projectId: store.project.id }, attemptId: job.id,
        operation: 'github-project-status', authorization: 'office-harness', target: 'board:item',
        payload: { project: 'board', item: 'item', field: 'field', option: 's' },
        expectedState: { key }, status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at,
        receipt: { item: 'item', option: 's', revision: 'returned' }, error: '', elapsedMs: null });
    const revision = vi.spyOn(lane, 'statusRevision').mockResolvedValue({ option: 's', revision: 'returned' });
    return { ...f, card, revision };
}

test.each(['verified', 'moved', 'missing', 'head', 'merge', 'adoption', 'late move', 'late head', 'late ticket claim',
    'late reassignment', 'lost policy', 'dispatch', 'historical dispatch'])('checks %s validation return before QA', async mode => {
    const f = returnedValidation(mode !== 'missing'), { store, job, pr, card, revision } = f;
    card.validation = { head: job.head, merge: pr.merge_commit_sha, adoption: 'adopt' };
    if (mode === 'moved') revision.mockResolvedValue({ option: 's', revision: 'new' });
    if (mode === 'head') pr.head.sha = 'd'.repeat(40);
    if (mode === 'merge') pr.merge_commit_sha = 'd'.repeat(40);
    if (mode === 'adoption') card.validation.adoption = 'changed';
    if (mode === 'lost policy') {
        job.existingPR = false;
        await expect(routeAutomationMerge(f.delivery, job)).rejects.toThrow('authority');
        return;
    }
    if (mode.startsWith('late ') || mode.endsWith('dispatch')) {
        const dispatch = mode.endsWith('dispatch');
        if (mode === 'historical dispatch') {
            delete job.admittedAssignees;
            f.state.issue.assignees = [];
        } else {
            job.admittedAssignees = ['JFusco', 'original-owner'];
        }
        mkdirSync(resolve(store.dataRoot, 'ticket-work', job.id), { recursive: true });
        f.live.first = f.live.tip;
        const prepare = vi.spyOn(sources, 'prepareMajorSource').mockImplementation(async () => {
            if (mode === 'late move') revision.mockResolvedValue({ option: 's', revision: 'human' });
            if (mode === 'late head') pr.head.sha = 'd'.repeat(40);
            if (mode === 'late reassignment') f.state.issue.assignees = [{ login: 'new-owner' }];
            if (mode === 'late ticket claim')
                expect(store.claimWork({ projectId: store.project.id, kind: 'delivery', id: 'ticket:' + job.key },
                    'other', 'validate', 'delivery')).toBeTruthy();
            return { root: f.root, instructions: { target: 'main', sha: f.live.tip, text: null, byteLength: 0 } };
        });
        const worker = vi.spyOn(f.engine.agents, 'run').mockRejectedValue(Error('fixture QA dispatch'));
        await expect(claimedDelivery(store, job, () => routeAutomationMerge(f.delivery, job))).rejects.toThrow(
            dispatch ? 'fixture QA dispatch' : 'Major upgrade mismatch');
        expect(prepare).toHaveBeenCalledTimes(1);
        expect(worker).toHaveBeenCalledTimes(dispatch ? 1 : 0);
        if (dispatch || mode === 'late move') expect(card.validation).toBeUndefined();
        else expect(card.validation?.head).toBe(job.head);
        if (mode === 'late move') expect(card.humanMoved).toBe(true);
        return;
    }
    const result = mode === 'verified' ? verifyValidationReturn(f.delivery, job, pr) : routeAutomationMerge(f.delivery, job);
    if (mode === 'verified') await expect(result).resolves.toBeUndefined();

    else await expect(result).rejects.toThrow('Major upgrade mismatch');
    if (mode === 'moved') expect(card.validation).toBeUndefined();
    if (mode === 'moved') {
        expect(card.humanMoved).toBe(true);
        await expect(verifyValidationReturn(f.delivery, job, pr)).resolves.toBeUndefined();
    }
});

test.each(['unknown', 'conflict', 'draft', 'closed', 'unbound conflict'])('routes a %s PR at claimed validation', async mode => {
    const f = returnedValidation(), { job, store, pr, card } = f;
    f.live.first = f.live.tip;
    await recheckMajorValidation(f.delivery, job);
    expect(job.status).toBe('queued');
    const binding = card.validation;
    expect(binding?.nextAt).toBeTruthy();
    if (mode === 'unknown') f.delivery.verifyPR = async () => ({ ...pr, mergeable: null });
    if (mode.endsWith('conflict')) pr.mergeable = false;
    if (mode === 'draft') pr.draft = true;
    if (mode === 'closed') pr.state = 'closed';
    if (mode === 'unbound conflict') delete card.validation;
    const worker = vi.spyOn(f.engine.agents, 'run').mockRejectedValue(Error('unexpected QA dispatch'));
    await claimedDelivery(store, job, () => f.delivery.step(job), false);
    expect(worker).not.toHaveBeenCalled();
    if (mode === 'unbound conflict') {
        expect(job).toMatchObject({ stage: 'merge', status: 'watching' });
        return;
    }
    expect(job).toMatchObject({ stage: 'validate', status: 'blocked' });
    expect(job.detail).toContain('Major upgrade mismatch.');
    expect(job.stoppedCard?.validation).toBe(binding);
    for (let poll = 0; poll < 2; poll++) {
        await recheckMajorValidation(f.delivery, job);
        scheduleStoppedCards(store);
    }
    expect(job.stoppedCard).toBe(card);
    expect(store.state.coordination?.requests ?? []).toEqual([]);
    expect(f.live.reads).toBe(1);
    expect(f.state.mutations).toEqual([]);
});

test.each(['review gap', 'unrelated', 'wrong head'])('bind a returned reviewer card to validation only for a matching gap (%s)', async mode => {
    const f = returnedValidation(), { job, pr, card } = f;
    card.stage = 'lead-pr';
    card.validation = { head: job.head, merge: pr.merge_commit_sha, adoption: 'adopt' };
    job.steps.push({ stage: mode === 'unrelated' ? 'major-selection-gap' : 'major-review-gap',
        result: passingResult(mode === 'wrong head' ? 'f'.repeat(40) : job.head, { outcome: 'blocked' }) });
    const result = verifyValidationReturn(f.delivery, job, pr);
    if (mode === 'review gap') await expect(result).resolves.toBeUndefined();
    else await expect(result).rejects.toThrow('Validation candidate changed');
});
