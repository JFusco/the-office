import { afterEach, expect, test } from 'vitest';
import { HOLDS } from '../../../../server/office/config';
import { cleanupFakes, BASE } from '../support/fake-github';
import { basePreflightFixture } from '../support/base-preflight';

afterEach(() => { delete HOLDS['GH-62']; cleanupFakes(); });

test.each(['head', 'hold', 'active writer', 'uncertain write', 'unmarked stop'] as const)('%s prevents a base preflight retry', async guard => {
    const o = basePreflightFixture();
    await o.pump();
    expect(o.job.stop?.basePreflight).toBeDefined();
    if (guard === 'head') o.job.head = BASE;
    if (guard === 'hold') HOLDS['GH-' + o.job.pr] = 'Joe holds this PR';
    if (guard === 'active writer') o.store.state.workLog!.push({ id: 'active', requestId: o.job.id, stage: 'github-update-base', status: 'running' } as any);
    if (guard === 'uncertain write') o.store.putEffect({ id: 'open', work: { projectId: o.store.project.id, kind: 'delivery', id: o.job.id }, status: 'uncertain' } as any);
    if (guard === 'unmarked stop') delete o.job.stop!.basePreflight;
    o.tick();
    expect(o.job.status).toBe('blocked');
    expect(o.job.retry?.nextAt).toBeFalsy();
    expect(o.worker).not.toHaveBeenCalled();
});
