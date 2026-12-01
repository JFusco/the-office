import { expect, test } from 'vitest';
import type { TicketJob } from '../../../src/shared';
import { ownerCompletionDetail } from '../../../src/work/owner-completion-detail';

test('displays proof only for the exact stop and preserves historical detail', () => {
    const job = {detail:'Quota stop',stage:'implement',status:'blocked',stop:{at:'old'}} as TicketJob;
    expect(ownerCompletionDetail(job)).toBe('Quota stop');
    job.ownerCompletionWait = {stopAt:'old',detail:'Attempt 1 lacks a saved refusal.'};
    expect(ownerCompletionDetail(job)).toContain('Attempt 1');
    job.stop!.at = 'new';
    expect(ownerCompletionDetail(job)).toBe('Quota stop');
});
