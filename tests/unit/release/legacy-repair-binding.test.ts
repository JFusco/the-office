import { expect, test } from 'vitest';
import { DeployFacts } from '../../../server/release/deploy-facts';
import { DEPLOY_STEPS, deploy, resumeDeploy } from '../../../server/release/deploy';
import { readDeployJournal, startDeployJournal } from '../../../server/release/deploy-journal';
import { readOutcome } from '../../../server/release/deploy-outcome';
import { FROM, PIN, sampleFacts, TO } from './deploy-world';
import { make, OP } from './step-fixture';

const repair = {
    incident: 'inc-0000000000000001', source: FROM, instance: 'instance-1',
    head: 'd'.repeat(40), tree: 'e'.repeat(40), merge: TO, review: 'f'.repeat(64),
    paths: ['src/health/Queue.tsx', 'tests/unit/ui/queue.test.ts'], repo: '/checkout',
};

test('historical repair journals remain readable but cannot advance as ordinary deployments', async () => {
    const w = make(), facts = { ...sampleFacts(PIN), repair };
    startDeployJournal(w.dataRoot, OP, DEPLOY_STEPS, facts);
    expect(DeployFacts.parse(readDeployJournal(w.dataRoot, OP).facts)).toEqual(facts);
    await expect(resumeDeploy(w.ctx, OP)).resolves.toMatchObject({ status: 'refused', reason: expect.stringContaining('original controller') });
    expect(w.calls).toEqual([]);
    expect(readOutcome(w.dataRoot, OP)).toBeNull();
    expect(readDeployJournal(w.dataRoot, OP).last).toBeNull();
});

test('a repair input cannot silently become an ordinary deployment', async () => {
    const w = make(), input = { operation: OP, target: TO, controller: PIN, repair };
    await expect(deploy(w.ctx, input)).resolves.toMatchObject({ status: 'refused', reason: expect.stringContaining('retired') });
    expect(w.calls).toEqual([]);
});

test('malformed historical repair bindings still fail validation', () => {
    for (const change of [{ repo: '../repo' }, { paths: repair.paths.slice().reverse() }, { review: '' },
        { paths: [...repair.paths, 'server/release/deploy.ts'] }, { paths: ['src/health/../office/main.ts', ...repair.paths] },
        { paths: [repair.paths[0]] }, { extra: true }])
        expect(DeployFacts.safeParse({ ...sampleFacts(PIN), repair: { ...repair, ...change } }).success).toBe(false);
});
