import { expect, test } from 'vitest';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { deploy, resumeDeploy } from '../../../server/release/deploy';
import { readDeployJournal } from '../../../server/release/deploy-journal';
import { deployLockPath } from '../../../server/release/deploy-lock';
import { operationPaths } from '../../../server/release/deploy-paths';
import { repairTip } from '../../../server/release/repair-tip';
import { releaseDirectory, releasePaths } from '../../../server/release/release-paths';
import { writeControllerPin } from '../../../server/release/controller-pin';
import { buildFakeRelease, FROM, PIN, TO } from './deploy-world';
import { history, repair } from './repair-fixture';
import { repairTipFixture } from './repair-tip-fixture';
import { make, OP } from './step-fixture';

const input = { target: TO, controller: PIN, operation: OP, repair };

function machine(commit = FROM, git = history()) {
    const w = make(), { ctx } = w, health = ctx.office.health, original = ctx.execute;
    const active = { version: 1, previous: PIN, commit, serviceInstanceId: 'instance-1', hash: w.hashOf(FROM),
        activatedAt: '2026-10-01T00:00:00Z', manifestDigest: 'a'.repeat(64), operation: 'original' };
    writeFileSync(releasePaths(ctx.dataRoot).active, JSON.stringify(active));
    writeControllerPin(ctx.dataRoot, PIN, ctx.now);
    ctx.office.health = async () => ({ ...await health() as object, release: { ...active, status: 'verified' } });
    let checks = 0;
    ctx.execute = async (program, args, options) => {
        if (program !== 'git') return original(program, args, options);
        if (!existsSync(deployLockPath(ctx.dataRoot))) throw Error('Git read outside exclusion');
        if (args[0] === 'diff-tree') checks++;
        return git(program, args, options);
    };
    return { w, ctx, count: () => checks };
}

test('a checked repair uses the regular controller under its lock and retains the approval in the journal', async () => {
    const { ctx, count } = machine();
    const result = await deploy(ctx, input);
    expect(result).toMatchObject({ status: 'deployed' });
    expect(count()).toBe(2);
    expect(readDeployJournal(ctx.dataRoot, OP).facts.repair).toEqual(repair);
});

test.each(['busy', 'stale', 'included', 'pin', 'recheck'])('hold %s before any dispatch', async reason => {
    const { w, ctx } = machine(reason === 'included' ? TO : FROM);
    if (reason === 'busy') w.behaviour.busy = true;
    if (reason === 'stale') w.service.instance = 'different';
    if (reason === 'pin') writeControllerPin(w.dataRoot, TO, ctx.now);
    if (reason === 'recheck') ctx.observe = event => { if (event.step === 'fence') w.behaviour.busy = true; };
    const result = await deploy(ctx, input);
    expect(result.status).toBe('refused');
    if (reason === 'included') expect(result.reason).toContain('already includes');
    if (reason === 'recheck') expect(result.step).toBe('fence');
    expect(w.calls).toEqual([]);
});

test.each(['unchanged tip', 'new generated tip', 'original merge'] as const)(
    'resumed fence preflight keeps the journaled main SHA with %s', async main => {
        const git = repairTipFixture();
        const { w, ctx } = machine(FROM, git.execute);
        buildFakeRelease(w.dataRoot, git.merge);
        const { merge: tip } = git.add(git.merge, 101, 100);
        const binding = { ...git.plan, observedMain: tip };
        ctx.observe = event => {
            if (event.step === 'fence' && event.phase === 'intended') throw Error('interrupted');
        };
        await expect(deploy(ctx, { ...input, target: git.merge, repair: binding })).rejects.toThrow('interrupted');
        const saved = readDeployJournal(w.dataRoot, OP);
        expect(saved.last).toMatchObject({ step: 'fence', state: 'intended' });
        expect(saved.facts.repair).toEqual(binding);
        expect(w.calls).toEqual([]);

        if (main === 'new generated tip') {
            const next = git.add(tip, 102).merge;
            expect(await repairTip(git.execute, git.repo, git.merge, next)).toBe(true);
        }
        if (main === 'original merge') git.observed.tip = git.merge;
        ctx.observe = () => {};
        w.behaviour.acquire = 'fail';
        writeFileSync(deployLockPath(w.dataRoot), JSON.stringify({ pid: 999_999, operation: OP, at: '2026-11-20T03:00:00.000Z' }));
        const result = await resumeDeploy(ctx, OP);
        if (main === 'unchanged tip') {
            expect(result).toMatchObject({ status: 'stopped', step: 'fence' });
            expect(w.calls).toEqual(['acquire']);
        } else {
            expect(result).toMatchObject({ status: 'refused', step: 'fence', reason: expect.stringContaining('observed main head') });
            expect(w.calls).toEqual([]);
        }
        expect(w.fence.read()).toEqual({ status: 'open' });
    });

test.each([
    'pin', 'controller', 'diff', 'main head', 'resumed main head', 'target', 'resumed target', 'target plist', 'resumed target plist',
])('refuse changed %s during fence preflight', async reason => {
    const { w, ctx, count } = machine(), execute = ctx.execute;
    const interrupted = reason.startsWith('resumed ');
    const change = (commit: string) => writeFileSync(resolve(releaseDirectory(w.dataRoot, commit), 'server/index.ts'), 'changed');
    ctx.observe = event => {
        if (event.step !== 'fence' || event.phase !== 'intended') return;
        if (reason === 'pin') writeControllerPin(w.dataRoot, TO, ctx.now);
        if (reason === 'controller') change(PIN);
        if (interrupted) throw Error('interrupted');
    };
    ctx.execute = async (program, args, opts) => {
        const result = await execute(program, args, opts);
        if (program !== 'git' || count() !== 2) return result;
        if (reason.endsWith('main head') && args[0] === 'rev-parse' && args[1] === '--verify' && args[2] === 'refs/remotes/origin/main^{commit}')
            return PIN;
        if (args[0] === 'diff-tree') {
            if (reason === 'diff') return '';
            if (reason.endsWith('target')) change(TO);
            if (reason.endsWith('target plist')) {
                const { targetPlist } = operationPaths(w.dataRoot, OP);
                const plist = readFileSync(targetPlist, 'utf8');
                writeFileSync(targetPlist, plist.replaceAll(releaseDirectory(w.dataRoot, TO), releaseDirectory(w.dataRoot, PIN)));
            }
        }
        return result;
    };
    if (interrupted) {
        await expect(deploy(ctx, input)).rejects.toThrow('interrupted');
        ctx.observe = () => {};
        writeFileSync(deployLockPath(w.dataRoot), JSON.stringify({ pid: 999_999, operation: OP, at: '2026-11-20T03:00:00.000Z' }));
    }
    const result = await (interrupted ? resumeDeploy(ctx, OP) : deploy(ctx, input));
    expect(result).toMatchObject({ status: 'refused', step: 'fence' });
    if (reason.endsWith('main head')) expect(result.reason).toContain('observed main head');
    if (reason.endsWith('target plist')) expect(result.reason).toContain('prepared target plist');
    expect(w.fence.read()).toEqual({ status: 'open' });
    expect(w.calls).toEqual([]);
});
