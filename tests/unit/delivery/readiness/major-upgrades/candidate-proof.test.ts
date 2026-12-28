import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, BASE, HEAD } from '../../support/fake-github';
import { candidateProof } from '../../../../../server/delivery/readiness/major-upgrades/candidate-proof';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

const other = 'd'.repeat(40);
test('a target or head mismatch identifies both sides before any candidate reads', async () => {
    const { delivery, job, pr } = majorFixture();
    pr.head.sha = other;
    pr.base.ref = 'elsewhere';
    await expect(candidateProof(delivery, job, pr)).rejects.toThrow(
        'head expected ' + HEAD + ', observed ' + other + ' | target expected main, observed elsewhere');
});

test.each([
    ['issue number', { number: 7 }, {}, 'linked issue expected GH-5, observed GH-7'],
    ['closed issue', { state: 'closed' }, {}, 'issue state expected open, observed closed'],
    ['issue type', { pull_request: {} }, {}, 'issue type expected issue, observed PR'],
    ['missing time', { updated_at: '' }, {}, 'issue update expected timestamp, observed unavailable'],
    ['test merge SHA', {}, { sha: other }, 'test merge expected ' + 'c'.repeat(40) + ', observed ' + other],
    ['target parent', {}, { parents: [{ sha: other }, { sha: HEAD }] }, 'target parent expected ' + BASE + ', observed ' + other],
    ['head parent', {}, { parents: [{ sha: BASE }, { sha: other }] }, 'head parent expected ' + HEAD + ', observed ' + other],
    ['missing parents', {}, { parents: [] }, 'parent count expected 2, observed 0'],
] as const)('identifies the failed %s comparison', async (_, issue, merge, detail) => {
    const { delivery, job, pr } = majorFixture(), read = delivery.api;
    delivery.api = async path => ({ ...await read(path), ...(path.startsWith('issues/') ? issue : path.startsWith('git/') ? merge : {}) });
    await expect(candidateProof(delivery, job, pr)).rejects.toThrow(detail);
});

test('an unavailable target is distinct from a changed value', async () => {
    const { delivery, job, pr } = majorFixture(), read = delivery.api;
    delivery.api = async path => { if (path === 'commits/main') throw Error('outage'); return read(path); };
    await expect(candidateProof(delivery, job, pr)).rejects.toThrow('read unavailable for target main');
});
