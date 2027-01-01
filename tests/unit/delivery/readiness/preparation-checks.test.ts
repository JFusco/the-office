import { expect, test } from 'vitest';
import type { Finding } from '../../../../src/shared';
import { pendingPreparationCheck as fromPipeline } from '../../../../server/delivery/pipeline/github-delivery';
import { pendingPreparationCheck } from '../../../../server/delivery/readiness/preparation-checks';

const finding = (id: string): Finding => ({
    id, summary: 'Checks pending', actual: '', expected: '', status: 'open', attempts: 0,
});

test.each(['source-acceptance', 'review', 'supporting-references'])('defers %s to lead review', id => {
    expect(pendingPreparationCheck(finding(id))).toBe(true);
});

test('only confirmed pending checks defer the checks finding', () => {
    expect(pendingPreparationCheck(finding('checks'))).toBe(false);
    expect(pendingPreparationCheck(finding('checks'), false)).toBe(false);
    expect(pendingPreparationCheck(finding('checks'), true)).toBe(true);
});

test('an unknown finding cannot defer by wording or by the state of other checks', () => {
    expect(pendingPreparationCheck(finding('unrecognized'), true)).toBe(false);
});

test('the pipeline exports the same pendingPreparationCheck function', () => {
    expect(fromPipeline).toBe(pendingPreparationCheck);
});
