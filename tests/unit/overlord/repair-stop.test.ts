import { expect, test } from 'vitest';
import { holdReason, RepairStop } from '../../../server/overlord/repair-stop';

test('the hold explanation only uses fixed categories and the reviewed stage', () => {
    const error = new RepairStop('refused', 'approve');
    error.message = 'private model output';
    expect(holdReason(error)).toBe('Candidate review. The reviewer declined the change.');
    expect(holdReason(new RepairStop('fingerprint', 'preflight'))).toMatch(/^Proposal review.*fingerprint/);
    expect(holdReason(new RepairStop('validation'))).toMatch(/validation/);
    expect(holdReason(new RepairStop('source'))).toMatch(/source release changed/);
    expect(holdReason(new RepairStop('ownership'))).toMatch(/could not be reverified/);
    expect(holdReason(new Error('private provider failure'))).toBe(holdReason(undefined));
    expect(holdReason({ code: 'refused', message: 'private' })).not.toMatch(/declined|private/);
});
