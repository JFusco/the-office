import { realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkpoint } from '../../../server/overlord/checkpoint';
import { followPolicy, type FollowPolicy } from '../../../server/overlord/follow-policy';
import type { Follow } from '../../../server/overlord/follow-repair';
import { observe } from '../../../server/overlord/observe';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import { factsFor, fixture, now } from './fixture';
import { admission } from './repair-fixture';

export const diagnostic: FollowPolicy = {
    version: 1, mode: 'diagnose', repo: '/synthetic/source', repositoryId: 15, hook: digest('hook'),
    checks: '/synthetic/checks', sha256: digest('checks'), executables: { codex: '/synthetic/codex' },
};

export async function checkpointFixture() {
    const input = fixture(), data = realpathSync(input.dir), dir = join(data, 'overlord');
    const { incident } = admission({ projectId: 'alpha' });
    Object.assign(input.item, incident, { actionFacts: factsFor(incident) });
    await observe(dir, input.source, now);
    const file = join(dir, 'repair-policy.json');
    writeFileSync(file, JSON.stringify(diagnostic), { mode: 0o600 });
    const observation = checkpoint(dir).last!.observation;
    const row: Follow = { key: repairCase(incident).key, id: incident.id, stage: 'diagnose', reason: 'fixture',
        policy: followPolicy(dir)!.hash, source: input.active.commit, instance: input.info.serviceInstanceId, verified: {} };
    return { data, dir, file, row, incident, observation };
}
