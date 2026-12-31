import { unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { majorFixture } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
import { baseRefusal } from '../../../../../server/delivery/readiness/major-upgrades/base-refusal';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';

afterEach(cleanupFakes);

test.each(['sole', 'additional', 'receipt', 'new head', 'real failure', 'missing', 'changed', 'resolution', 'prerequisite', 'paid'])('recover a stale-base selection only with original read-only evidence (%s)', async scenario => {
    const f = majorFixture(), { job, store, live } = f;
    live.refuse = true;
    const findings = [{ id: 'current-base-validation', status: 'open' }];
    live.verdict.findings = findings as never;
    if (scenario === 'additional') findings.push({ id: 'another', status: 'open' });
    if (scenario === 'receipt') live.verdict.receipts = [{ verified: true }] as never;
    if (scenario === 'real failure') findings[0].id = 'regression';
    if (scenario === 'resolution') Object.assign(live.verdict, { resolution: { kind: 'human-hold' } });
    if (scenario === 'prerequisite') Object.assign(live.verdict, { prerequisites: [{}] });
    if (scenario === 'paid') Object.assign(live.verdict, { paidRuns: 1 });
    await f.gate();
    await f.step();
    const receipt = resolve(store.dataRoot, 'sessions', store.state.workLog!.at(-1)!.id, 'execution-completion.json');
    if (scenario === 'missing') unlinkSync(receipt);
    if (scenario === 'changed') writeFileSync(receipt, '{}');
    job.updatedAt = store.clock.now().toISOString();
    if (scenario === 'new head') job.head = 'd'.repeat(40);
    job.stoppedCard = { id: 'stop', phase: 'commented', stop: stoppedAt(job), repository: store.project.repository,
        stage: job.stage, reason: job.detail };
    expect(baseRefusal(store, job)).toBe(scenario === 'sole');
});
