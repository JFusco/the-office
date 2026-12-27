import { expect, test } from 'vitest';
import { assertActionableFinding, assertSourceBinding } from '../../../server/maintenance/source-eligibility';
import { canonical } from '../../../server/maintenance/source-observation';
import { savedSourceEvidence } from '../../../server/maintenance/source-review-evidence';
import { sha } from '../../../server/store/readback-evidence';
import { createSourceReviewFixture } from '../workers/source-review-fixture';

function sample() {
    const fixture = createSourceReviewFixture(1);
    try {
        const packet = savedSourceEvidence(fixture.store, fixture.run)!;
        const e = packet.issues[0], c = e.comparison;
        const noImpact = { reviewedDigest: c.reviewed!.sha256, observedDigest: c.observed!.sha256 };
        e.accepted = { origin: packet.latest, locators: e.locators, document: {
            sha256: noImpact.reviewedDigest, representation: sha('fixture'), edition: null, passages: {}, links: [], linkAssociations: [],
        } };
        const claim = { issue: e.issue, evidenceId: e.id, source: e.source, marker: e.marker,
            disposition: 'baseline-update', affected: e.locators, noImpact };
        return { e, c, claim };
    } finally { fixture.close(); }
}

test('a rejection identifies both sides of a binding without echoing the finding or private comparison', () => {
    const { e, c, claim } = sample();
    expect(() => assertSourceBinding(claim, e.node, e)).not.toThrow();
    expect(() => assertSourceBinding(claim, e.node)).toThrow('missing issue entry');
    const wrong = sha('another entry');
    expect(() => assertSourceBinding({ ...claim, evidenceId: wrong }, e.node, e)).toThrow(
        new Error(`GH-${e.issue} did not cite its verified source comparison (evidence ID mismatch). GH-${e.issue} cited=${wrong} evidence=${e.id} comparison=${sha(canonical(c))}`));
});

test('baseline checks distinguish missing coverage, gaps, digest, policy and link failures', () => {
    const { e, c, claim } = sample();
    const check = () => assertActionableFinding(claim, e);
    expect(() => assertActionableFinding(claim)).toThrow('missing comparison packet');
    expect(check).toThrow('changed passage');
    const scope = c.scopes[0];
    scope.observed = scope.reviewed;
    scope.changed = false;
    expect(check).not.toThrow();
    e.accepted!.locators = { ...e.locators, another: ['fixture.other'] };
    expect(check).toThrow('incomplete registered scope');
    e.accepted!.locators = e.locators;
    c.gaps.push({ fragment: 'focus', side: 'observed', key: sha('gap'), reason: 'private' });
    expect(check).toThrow('comparison gaps');
    c.gaps = [];
    for (const key of ['reviewedDigest', 'observedDigest'] as const) {
        const original = claim.noImpact[key];
        claim.noImpact[key] = sha('wrong');
        expect(check).toThrow(key.replace('Digest', ' digest mismatch'));
        claim.noImpact[key] = original;
    }
    e.baselineIneligible = 'private detail';
    expect(check).toThrow('baseline ineligible');
    e.wait = 'full-observation';
    expect(check).toThrow('waiting for a full observation');
    c.links = { expected: [], observed: [], reviewed: [], associationsChanged: true };
    expect(check).toThrow('index or manifest links mismatch');
    scope.observed = null;
    expect(check).toThrow('missing passage side');
});
