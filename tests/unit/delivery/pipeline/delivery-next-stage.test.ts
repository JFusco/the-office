import { expect, test } from 'vitest';
import type { TicketJob } from '../../../../src/shared';
import { deliveryNextStage as fromPipeline } from '../../../../server/delivery/pipeline/github-delivery';
import { deliveryNextStage } from '../../../../server/delivery/pipeline/delivery-next-stage';
import { passingResult } from '../support/marker-records';

function job(stage: TicketJob['stage']): TicketJob {
    return {
        id: 'job', key: 'GH-5', requestedAt: '', stage, status: 'working', detail: '',
        head: 'a'.repeat(40), worktree: '', branch: '', pr: 0, prUrl: '', steps: [],
    };
}

function accepting(stage: 'review' | 'validate') {
    const current = job(stage);
    current.implementationContinuation = {
        phase: 'acceptance', originalWorkId: 'writer', originalHead: current.head, round: 1, maxRounds: 3,
        scopeSha256: '', proofPath: '', noteIds: [], pendingFindingIds: [], repairFindingIds: [],
    };
    return current;
}

test('a resumed scope repair requires new worker results on the current head before continuation', () => {
    const current = accepting('review');
    current.steps.push({ stage: 'review', workerId: 'earlier', result: passingResult(current.head) });
    current.scopeRepairResumes = [{
        intentId: 'intent', originalWorkId: 'writer', head: current.head, proofPath: '', proofSha256: '',
        checkpointSha256: '', findingIds: [], afterStep: 1, at: '',
    }];
    expect(deliveryNextStage(current)).toBe('review');
    current.steps.push({ stage: 'review', workerId: 'reviewer', result: passingResult('b'.repeat(40)) });
    expect(deliveryNextStage(current)).toBe('review');
    current.steps.push({ stage: 'review', workerId: 'reviewer', result: passingResult(current.head) });
    current.stage = 'validate';
    current.steps.push({ stage: 'validate', result: passingResult(current.head) });
    expect(deliveryNextStage(current)).toBe('validate');
    current.steps.push({ stage: 'validate', workerId: 'qa', result: passingResult(current.head) });
    expect(deliveryNextStage(current)).toBe('draft');
});

test('continuation acceptance advances review to validation and validation to draft', () => {
    expect(deliveryNextStage(accepting('review'))).toBe('validate');
    expect(deliveryNextStage(accepting('validate'))).toBe('draft');
});

test('ordinary progression records skipped gates and strengthens an employee proposal', () => {
    const current = job('implement');
    current.approach = { plan: 'none', review: 'none', validation: 'developer-checks', checks: [], reason: 'Low risk' };
    const proposal = { ...current, improvementId: 'employee-proposal' };
    expect(deliveryNextStage(current)).toBe('draft');
    expect(current.skippedStages).toMatchObject({ review: 'Low risk', validate: 'Low risk' });
    expect(deliveryNextStage(proposal)).toBe('review');
    expect(proposal.approach).toMatchObject({ review: 'full', validation: 'independent-checks' });
});

test('the pipeline exports the same deliveryNextStage function', () => {
    expect(fromPipeline).toBe(deliveryNextStage);
});
