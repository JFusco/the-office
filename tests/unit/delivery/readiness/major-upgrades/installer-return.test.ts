import { realpathSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { installerReturn } from '../../../../../server/delivery/readiness/major-upgrades/installer-return';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { cleanupFakes } from '../../support/fake-github';
import { supplementalFixture } from './fixture';

afterEach(cleanupFakes);

test.each(['restored', 'dispatched', 'off', 'tampered', 'other head', 'other stop', 'spent', 'different proposal', 'other attempt'])(
    'only resume the original unstarted supplemental install (%s)', async mode => {
        const f = await supplementalFixture(), { store, job } = f;
        const bin = resolve(realpathSync(f.root), 'Library/pnpm/.tools/pnpm/12.29.0/node_modules/pnpm/bin');
        unlinkSync(resolve(bin, 'pnpm.mjs'));
        await f.step();
        expect(job.stop?.localQA).toMatchObject({ side: 'before', step: 'install', outcome: 'unavailable' });
        job.stoppedCard = { id: 'stop', phase: 'released', repository: store.project.repository,
            stage: job.stage, reason: job.detail, stop: stoppedAt(job) };
        const read = () => installerReturn(store, job);
        expect(read()).toBeUndefined();
        writeFileSync(resolve(bin, 'pnpm.cjs'), '');
        const entry = job.steps.at(-1)!;
        const worker = store.state.workLog!.at(-1)!;
        if (mode === 'dispatched') store.state.workLog!.splice(-1, 0, { ...worker, id: 'install',
            stage: 'harness-major-checks-before-install', provider: 'harness', status: 'failed' });
        if (mode === 'off') vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
        if (mode === 'tampered') writeFileSync(resolve(store.dataRoot, 'ticket-work', job.id, job.stop!.localQA!.diagnostic), '{}');
        if (mode === 'other head') job.head = 'd'.repeat(40);
        if (mode === 'other stop') job.stoppedCard.stop = 'other';
        if (mode === 'spent') job.steps[0].supplementalQA!.state = 'failed';
        if (mode === 'different proposal') entry.result.summary = 'not the original';
        if (mode === 'other attempt') entry.supplementalEnvironment!.attempt++;
        if (mode !== 'restored') return expect(read()).toBeUndefined();
        const decision = read()!;
        expect(decision.input.candidate).toBe(job.steps[0].supplementalQA!.candidate);
        job.steps.push(decision.step);
        expect(read()).toBeUndefined();
        delete job.stop;
        job.status = 'queued';
        const execute = f.delivery.execute, installs: string[] = [];
        f.delivery.execute = async (program, args, options) => {
            if (args.includes('install')) installs.push(args[args.indexOf('install') - 1]);
            return execute(program, args, options);
        };
        await f.step();
        expect(installs).toEqual([resolve(bin, 'pnpm.cjs'), resolve(bin, 'pnpm.cjs')]);
        expect(job.steps.filter(s => s.supplementalQA)).toHaveLength(1);
        expect(job.stage).toBe('lead-pr');
        await expect(f.gate(true)).rejects.toThrow(/stale/);
        await f.step();
        expect(await f.gate(true)).toBe(false);
    });
