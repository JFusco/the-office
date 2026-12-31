import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { CommandFailure } from '../../../../../server/workers/process';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { gitLauncherReturn } from '../../../../../server/delivery/readiness/major-upgrades/git-launcher-return';
import { majorCandidate } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import { PairedQAError } from '../../../../../server/delivery/readiness/major-upgrades/qa-stop';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['pass', 'after', 'changed', 'repeat', 'tamper', 'assertion', 'mixed', 'process', 'worker', 'substitution'])(
    'only a verified Git launcher baseline can return once (%s)', async mode => {
        let changed = false;
        const f = majorFixture(items => { if (changed) items[0].summary = 'replacement'; });
        const { store, job, delivery } = f;
        const execute = delivery.execute;
        await f.gate();
        let tests = 0;
        delivery.execute = async (p, args, options) => {
            if (args.includes('install')) expect(options!.replaceEnv).not.toHaveProperty('GIT_ALLOW_PROTOCOL');
            if (args.includes('--test') && ++tests === (mode === 'after' ? 2 : 1)) {
                options!.onSpawn!(999999);
                const launcher = '    Command failed: git init -q\n    xcrun: error: unable to load libxcrun (file system sandbox blocked open())';
                options!.onOutput!('stdout', 'not ok 1 - supports usage\n' + (mode === 'assertion' ? 'AssertionError' : launcher) +
                    (mode === 'mixed' ? '\nnot ok 2 - rejects invalid\nAssertionError' : ''));
                throw Object.assign(new CommandFailure('failed', 'uncertain-effect', true), { nativeExitCode: 1 });
            }
            return execute(p, args, options);
        };
        const error = await f.step().catch(e => e);
        expect(error).toBeInstanceOf(PairedQAError);
        const at = store.clock.now().toISOString();
        job.stop = { kind: 'local-qa', at, localQA: error.evidence };
        job.status = 'blocked';
        job.updatedAt = at;
        job.detail = String(error);
        job.stoppedCard = { phase: 'released', id: 'stopped', reason: job.detail, stop: stoppedAt(job),
            stage: job.stage, repository: store.project.repository };
        const input = await majorCandidate(delivery, job, f.pr);
        if (mode === 'changed') job.head = 'f'.repeat(40);
        if (mode === 'tamper') writeFileSync(resolve(store.dataRoot, 'ticket-work', job.id, error.evidence.diagnostic), '{}');
        if (mode === 'worker') store.state.workLog!.find(w => w.stage === 'github-major-checks')!.status = 'failed';
        if (mode === 'process') store.state.workLog!.at(-1)!.processId = 123;
        if (mode === 'repeat') job.steps.push(gitLauncherReturn(store, job)!.step);
        const next = gitLauncherReturn(store, job);
        if (!['pass', 'substitution'].includes(mode)) return expect(next).toBeUndefined();
        expect(next?.input).toEqual(input);
        job.steps.push(next!.step);
        job.status = 'queued';
        delete job.stop;
        delivery.execute = execute;
        if (mode === 'substitution') {
            changed = true;
            return expect(f.step()).rejects.toThrow('original regression cases');
        }
        await expect(f.gate(true)).rejects.toThrow('stale');
        await f.step();
        expect(job.stage).toBe('lead-pr');
        expect(f.live.tasks.at(-1)).toContain('original selection');
        await f.step();
        expect(await f.gate(true)).toBe(false);
    });
