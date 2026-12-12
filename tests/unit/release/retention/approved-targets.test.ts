import { expect, test } from 'vitest';
import { canonical } from '../../../../server/incidents/canonical-json';
import { approvedTargets } from '../../../../server/release/retention/approved-targets';
import { policy } from '../../../../server/release/retention/keep-periods';
import { fingerprint } from '../../../../server/release/retention/read-inventory';
import type { RetentionReview, VerifiedSet } from '../../../../server/release/retention/review';

const evidence = (n: number): VerifiedSet => ({
    operation: 'deploy-20261210t09000' + n + 'z-aaaaaaaa',
    inventorySha256: fingerprint('backup-' + n), deploymentSha256: fingerprint('journal-' + n),
    layout: fingerprint('projects'), bytes: 1000, at: '2026-12-10T09:00:0' + n + 'Z',
});
const survivor = evidence(7);
const item = { target: evidence(1), survivor };
function create(edit: Partial<Omit<RetentionReview, 'reviewSha256'>> = {}): RetentionReview {
    const review = { version: 1 as const, policy, rootSha256: fingerprint('office'), previewSha256: fingerprint('preview'), holds: [],
        kept: [{ operation: survivor.operation, reasons: ['latest'] }], candidates: [item], ...edit };
    return { ...review, reviewSha256: fingerprint(canonical(review)) };
}

test('only a separately supplied exact review digest at the current root and policy is accepted', () => {
    const reviewed = create();
    const use = (input: unknown) => approvedTargets(input, reviewed.reviewSha256, reviewed);
    expect(use(JSON.parse(JSON.stringify(reviewed)))).toEqual([item]);
    expect(() => approvedTargets(reviewed, '', reviewed)).toThrow();
    expect(() => use({ ...reviewed, candidates: [] })).toThrow();
    expect(() => use({ ...reviewed, policy: { ...policy, version: policy.version + 1 } })).toThrow();
    expect(() => use(create({ rootSha256: fingerprint('another root') }))).toThrow();
    expect(() => use({ ...reviewed, remove: true })).toThrow();
    const other = create({ candidates: [{ target: evidence(2), survivor }] });
    expect(() => use(other)).toThrow();
});

test('a fresh check can narrow the decision but never inherit approval for new or changed targets', () => {
    const input = create();
    const apply = (fresh: RetentionReview) => approvedTargets(input, input.reviewSha256, fresh);
    expect(apply(create({ holds: ['deployment-lock'] }))).toEqual([]);
    expect(apply(create({ candidates: [{ target: evidence(2), survivor }, item] }))).toEqual([item]);
    for (const field of ['inventorySha256', 'deploymentSha256'] as const) {
        expect(apply(create({ candidates: [{ target: { ...item.target, [field]: fingerprint('drift') }, survivor }] }))).toEqual([]);
        expect(apply(create({ candidates: [{ target: item.target, survivor: { ...survivor, [field]: fingerprint('drift') } }] }))).toEqual([]);
    }
    expect(() => apply(create({ rootSha256: fingerprint('new root') }))).toThrow();
    expect(() => apply(create({ candidates: [item, item] }))).toThrow();
    expect(() => apply(create({ kept: [] }))).toThrow();
    expect(() => apply(create({ kept: [...input.kept, ...input.kept] }))).toThrow();
});
