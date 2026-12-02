import { expect, test } from 'vitest';
import { graphifyDefinition, inspectedGraphifyCheckout } from '../../../../../server/delivery/recovery/workflow-audit/graphify-checkout';
import { definition, later, logs, refreshJob, workflowText } from './fixture';

test('requires the supported immutable workflow and reads the checkout SHA only from the paired step', () => {
    expect(graphifyDefinition(definition())).toMatch(/^[a-f0-9]{64}$/);
    expect(graphifyDefinition(definition(workflowText.replace('node scripts/', 'git checkout HEAD~1 && node scripts/')))).toBeUndefined();
    expect(graphifyDefinition({ ...definition(), sha: 'a'.repeat(40) })).toBeUndefined();
    expect(inspectedGraphifyCheckout(refreshJob, logs)).toEqual({ commit: later, checkoutStep: 2, freshnessStep: 4 });
    const intervening = logs.toString().replace('2026-11-30T03:56:45.', '2026-11-30T03:56:43.123Z [command]/usr/bin/git checkout HEAD~1\n2026-11-30T03:56:45.');
    expect(inspectedGraphifyCheckout(refreshJob, Buffer.from(intervening))).toBeUndefined();
    const wrongWindow = logs.toString().replaceAll('03:56:40', '03:56:42');
    expect(inspectedGraphifyCheckout(refreshJob, Buffer.from(wrongWindow))).toBeUndefined();
});

test.each(['cancelled', 'failure'])('a Run header alone does not establish that a %s freshness step ran', conclusion => {
    const job = structuredClone(refreshJob);
    job.steps[1].conclusion = conclusion;
    expect(inspectedGraphifyCheckout(job, logs)).toBeUndefined();
});
