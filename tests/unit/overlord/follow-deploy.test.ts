import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { runtimeRevision } from '../../../server/office/revision';
import { activatedFollow, deployFollow } from '../../../server/overlord/follow-deploy';
import { digest } from '../../../server/overlord/repair-case';
import { reviewedRepair } from '../../../server/overlord/reviewed-repair';
import { readActiveRelease } from '../../../server/release/active-release';
import { writeControllerPin } from '../../../server/release/controller-pin';
import { writeDeployStop } from '../../../server/release/deploy-stop';
import { fileDigest, MANIFEST_FILE, readManifest, writeManifest } from '../../../server/release/release-manifest';
import { releaseDirectory, releasePaths } from '../../../server/release/release-paths';
import type { command } from '../../../server/workers/process';
import { reviewRoute } from '../incidents/repair/resume-fixture';
import { buildFakeRelease } from '../release/deploy-world';
import { repairTipFixture } from '../release/repair-tip-fixture';
import { proof } from './repair-fixture';

type Wiring = NonNullable<Parameters<typeof deployFollow>[2]>;
const pin = 'e'.repeat(40);

function controllerRelease(data: string, commit: string, capable = false) {
    const controller = buildFakeRelease(data, commit);
    writeFileSync(join(controller, 'server/release/check-repair-target.ts'), 'export {};');
    if (capable) writeFileSync(join(controller, 'server/release/repair-tip.ts'), 'export {};');
    writeManifest(controller, { ...readManifest(controller)!, hash: runtimeRevision(controller).hash });
}

function fixture(main: 'exact' | 'generated' | 'old controller' = 'exact') {
    const data = mkdtempSync(join(realpathSync(tmpdir()), 'follow-release-'));
    onTestFinished(() => rmSync(data, { recursive: true, force: true }));
    const dir = join(data, 'case'), repo = join(dir, 'candidate');
    mkdirSync(join(repo, '.git'), { recursive: true });
    controllerRelease(data, pin, main === 'generated');
    writeControllerPin(data, pin);
    const { candidate, review, claim, base, branch, head, tree } = proof();
    const checked = reviewedRepair(candidate, review, claim, base, branch)!;
    const pr = 42;
    const git = repairTipFixture({ source: base, head, tree, paths: checked.paths, pr, branch });
    const { merge } = git;
    const tip = main === 'exact' ? merge : git.add(merge, pr + 1, pr).merge;
    const verified = { issue: digest('issue'), push: digest('push'), draft: digest('draft'), ready: digest('ready'),
        merge: digest([claim, 'merge', { pr, ...checked }]) };
    const current = vi.fn(async (_expectedMain?: string) => true);
    const reservation: { row?: Parameters<typeof deployFollow>[0]['row'] } = {};
    const recordBuild = vi.fn(async (manifestDigest: string, expectedMain?: string) => {
        if (!await current(expectedMain)) return false;
        reservation.row = { ...structuredClone(input.row), manifestDigest };
        return true;
    });
    const input: Parameters<typeof deployFollow>[0] = {
        dir, data, current, recordBuild,
        row: { id: 'inc-0000000000000001', key: claim, source: base, instance: 'instance-1', stage: 'release', reason: '',
            diagnosis: { route: 'display', summary: 'Isolated' }, policy: digest('policy'), candidate, review, issue: 38,
            pr, merge, verified, fixEvent: 'bind-' + digest('fix'), launch: 'reserved' },
        policy: { version: 1, mode: 'deliver', repo: '/unrelated', repositoryId: 42, checks: '/approved', executables: {},
            sha256: digest('checks'), hook: digest('hook'), grant: { claim, source: base, files: [checked.paths[0]], test: candidate.test,
                bindings: [{ subject: 'alpha/delivery/1', digest: digest('stop'), disposition: 'route',
                    route: reviewRoute('1'), boundary: { kind: 'stage-left', stage: 'review' } }] } },
    };
    const state = { origin: 'https://github.com/JFusco/the-office.git', fetched: tip, main: tip, tree, dirty: '', receipt: true };
    const fetches: string[][] = [];
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        expect(program).toBe('git');
        expect(options?.cwd).toBe(repo);
        if (args[0] === 'fetch') { fetches.push(args); return ''; }
        expect(options?.readOnly).toBe(true);
        switch (args[0]) {
            case 'remote': return state.origin;
            case 'branch': return branch;
            case 'status': return state.dirty;
            case 'rev-parse': return args[1] === 'HEAD' ? head : args[1] === '--is-shallow-repository' ? 'false' :
                args[2].startsWith('FETCH_HEAD') ? state.fetched : args[2].startsWith('refs/') ? state.main : args[2].slice(0, 40);
            case 'rev-list': return '';
            case 'show': return args.at(-1) === merge ? [merge, state.tree, base, head].join(' ') : [head, tree, base].join(' ');
            case 'cat-file':
            case 'diff-tree': return git.execute(program, args, { ...options, cwd: git.repo });
            default: throw Error('Unexpected Git request');
        }
    });
    const buildRelease = vi.fn<Wiring['buildRelease']>(async ({ dataRoot, commit }) => {
        const directory = buildFakeRelease(dataRoot, commit);
        return { directory, manifest: readManifest(directory)! };
    });
    const deployCommand = vi.fn<Wiring['deployCommand']>(async () => {
        const target = releaseDirectory(data, merge);
        if (state.receipt) writeFileSync(releasePaths(data).active, JSON.stringify({
            version: 1, commit: merge, previous: base, operation: 'deploy-test', serviceInstanceId: 'instance-2',
            hash: readManifest(target)!.hash, manifestDigest: fileDigest(join(target, MANIFEST_FILE)), activatedAt: new Date().toISOString(),
        }));
        return 0;
    });
    const run = () => deployFollow(input, execute, { buildRelease, deployCommand });
    return { run, input, state, current, recordBuild, reservation, fetches, buildRelease, deployCommand, checked, repo, merge, tip, execute };
}

test('only the reviewed merge is built and launched once via the pinned repair verb', async () => {
    const f = fixture(), { merge } = f;
    expect(await f.run()).toBe(true);
    expect(await f.run()).toBe(false);
    expect(f.fetches).toEqual([['fetch', 'origin', 'main']]);
    expect(f.buildRelease).toHaveBeenCalledOnce();
    expect(f.buildRelease).toHaveBeenCalledWith(expect.objectContaining({ repo: f.repo, commit: merge, dataRoot: f.input.data }));
    expect(f.deployCommand).toHaveBeenCalledOnce();
    expect(f.recordBuild).toHaveBeenCalledOnce();
    expect(f.recordBuild).toHaveBeenCalledWith(expect.any(String), merge);
    expect(f.current).toHaveBeenCalledWith(merge);
    expect(f.recordBuild.mock.invocationCallOrder[0]).toBeLessThan(f.deployCommand.mock.invocationCallOrder[0]);
    expect(f.reservation.row?.manifestDigest).toBe(readActiveRelease(f.input.data)!.manifestDigest);
    const [[verb, body], options] = f.deployCommand.mock.calls[0];
    expect(verb).toBe('repair');
    expect(JSON.parse(body)).toEqual({ ...f.checked, merge, incident: f.input.row.id, instance: f.input.row.instance });
    expect(options).toMatchObject({ repo: f.repo, dataRoot: f.input.data });
});

test('binds the generated main tip through build reservation and the single repair launch', async () => {
    const f = fixture('generated');
    expect(await f.run()).toBe(true);
    expect(await f.run()).toBe(false);
    expect(f.buildRelease).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ commit: f.merge }));
    expect(f.current).toHaveBeenNthCalledWith(2, f.tip);
    expect(f.recordBuild).toHaveBeenCalledExactlyOnceWith(expect.any(String), f.tip);
    expect(f.deployCommand).toHaveBeenCalledOnce();
    const [[verb, body]] = f.deployCommand.mock.calls[0];
    expect(verb).toBe('repair');
    expect(JSON.parse(body)).toMatchObject({ merge: f.merge, observedMain: f.tip });
});

test('an older controller refuses a generated main tip before building or dispatching', async () => {
    const f = fixture('old controller');
    expect(await f.run()).toBe(false);
    expect(f.fetches).toEqual([['fetch', 'origin', 'main']]);
    expect(f.buildRelease).not.toHaveBeenCalled();
    expect(f.deployCommand).not.toHaveBeenCalled();
});

test('refuses a pin change during the history read after recording the build', async () => {
    const f = fixture('generated');
    const { data } = f.input, olderPin = 'f'.repeat(40);
    controllerRelease(data, olderPin);
    const execute = f.execute.getMockImplementation()!;
    const repin = vi.fn(() => writeControllerPin(data, olderPin));
    f.execute.mockImplementation(async (program, args, options) => {
        const result = await execute(program, args, options);
        if (f.reservation.row && args[0] === 'cat-file' && args[2] === f.tip) repin();
        return result;
    });
    expect(await f.run()).toBe(false);
    expect(f.buildRelease).toHaveBeenCalledOnce();
    expect(f.recordBuild).toHaveBeenCalledExactlyOnceWith(expect.any(String), f.tip);
    expect(repin).toHaveBeenCalledOnce();
    expect(repin).toHaveReturnedWith(expect.objectContaining({ commit: olderPin }));
    expect(f.deployCommand).not.toHaveBeenCalled();
});

test.each(['reservation', 'missing event', 'prior build', 'policy', 'receipt', 'review', 'busy', 'origin', 'dirty', 'fetch', 'main', 'tree'])(
    'refuses %s drift before a build', async change => {
        const f = fixture();
        if (change === 'reservation') f.input.row.launch = 'returned';
        if (change === 'missing event') delete f.input.row.fixEvent;
        if (change === 'prior build') f.input.row.manifestDigest = digest('already dispatched');
        if (change === 'policy') f.input.policy.grant!.files = [];
        if (change === 'receipt') f.input.row.verified.merge = digest('wrong PR');
        if (change === 'review') f.input.row.review!.reviewer = f.input.row.candidate!.writer;
        if (change === 'busy') f.current.mockResolvedValue(false);
        if (change === 'origin') f.state.origin = 'https://github.com/another/repo';
        if (change === 'dirty') f.state.dirty = ' M src/health/status.ts';
        if (change === 'fetch') f.state.fetched = pin;
        if (change === 'main') f.state.main = pin;
        if (change === 'tree') f.state.tree = pin;
        expect(await f.run()).toBe(false);
        expect(f.buildRelease).not.toHaveBeenCalled();
        expect(f.deployCommand).not.toHaveBeenCalled();
    });

test('lost authority after the build never starts the controller', async () => {
    const f = fixture();
    f.current.mockResolvedValueOnce(true).mockResolvedValueOnce(true).mockResolvedValue(false);
    expect(await f.run()).toBe(false);
    expect(f.buildRelease).toHaveBeenCalledOnce();
    expect(f.deployCommand).not.toHaveBeenCalled();
});

test.each(['refused', 'interrupted'])('a %s durable build reservation prevents dispatch', async outcome => {
    const f = fixture();
    if (outcome === 'interrupted') f.recordBuild.mockRejectedValueOnce(Error('checkpoint unavailable'));
    else f.recordBuild.mockResolvedValueOnce(false);
    expect(await f.run()).toBe(false);
    expect(f.recordBuild).toHaveBeenCalledOnce();
    expect(f.deployCommand).not.toHaveBeenCalled();
});

test.each(['tree', 'fix event'])('rechecks the %s after the final authority read', async change => {
    const f = fixture();
    f.current.mockResolvedValueOnce(true).mockResolvedValueOnce(true).mockImplementationOnce(async () => {
        if (change === 'tree') writeFileSync(join(releaseDirectory(f.input.data, f.merge), 'server/index.ts'), 'changed');
        else f.input.row.fixEvent = 'bind-' + digest('replacement');
        return true;
    });
    expect(await f.run()).toBe(false);
    expect(f.deployCommand).not.toHaveBeenCalled();
});

test.each(['lost response', 'missing activation proof'])('no fallback or second launch after %s', async failure => {
    const f = fixture();
    if (failure === 'lost response') f.deployCommand.mockRejectedValueOnce(Error('controller disconnected'));
    f.state.receipt = false;
    expect(await f.run()).toBe(false);
    expect(await f.run()).toBe(false);
    expect(f.deployCommand).toHaveBeenCalledOnce();
});

test.each(['verified', 'commit', 'source', 'instance', 'hash', 'digest', 'tree', 'STOP'])(
    'reconciles a lost controller reply only from the exact active release (%s)', async change => {
        const f = fixture(), { data, row } = f.input;
        const install = f.deployCommand.getMockImplementation()!;
        f.deployCommand.mockImplementationOnce(async (...args) => {
            await install(...args);
            const active = readActiveRelease(data)!;
            if (change === 'commit') active.commit = pin;
            if (change === 'source') active.previous = pin;
            if (change === 'instance') active.serviceInstanceId = row.instance;
            if (change === 'hash') active.hash = digest('another release');
            if (change === 'digest') active.manifestDigest = digest('another manifest');
            if (change === 'tree') writeFileSync(join(releaseDirectory(data, f.merge), 'server/index.ts'), 'changed');
            if (change === 'STOP') writeDeployStop(data, { operation: active.operation, step: null, reason: 'Interrupted', instruction: 'Inspect' });
            writeFileSync(releasePaths(data).active, JSON.stringify(active));
            throw Error('Lost controller reply');
        });
        expect(await f.run()).toBe(change === 'verified');
        expect(activatedFollow(data, row)).toBe(false); // The initial launch reservation had no build yet.
        expect(activatedFollow(data, f.reservation.row!)).toBe(change === 'verified');
        expect(await f.run()).toBe(false);
        expect(f.deployCommand).toHaveBeenCalledOnce();
    });

test('a different valid release of the same commit cannot satisfy the pinned build after restart', async () => {
    const f = fixture(), { data } = f.input;
    expect(await f.run()).toBe(true);
    const row = structuredClone(f.reservation.row!);
    expect(activatedFollow(data, row)).toBe(true);
    expect(activatedFollow(data, { ...row, fixEvent: undefined })).toBe(false);
    const target = buildFakeRelease(data, f.merge, 'different build');
    const active = { ...readActiveRelease(data)!, hash: readManifest(target)!.hash,
        manifestDigest: fileDigest(join(target, MANIFEST_FILE)) };
    writeFileSync(releasePaths(data).active, JSON.stringify(active));
    expect(activatedFollow(data, row)).toBe(false);
    expect(activatedFollow(data, { ...row, manifestDigest: active.manifestDigest })).toBe(true);
    expect(f.deployCommand).toHaveBeenCalledOnce();
});

test('a standing STOP prevents preparation, and a definitive refusal stays held', async () => {
    const stopped = fixture();
    writeDeployStop(stopped.input.data, { operation: 'earlier', step: null, reason: 'Interrupted', instruction: 'Inspect' });
    expect(await stopped.run()).toBe(false);
    expect(stopped.buildRelease).not.toHaveBeenCalled();
    expect(stopped.deployCommand).not.toHaveBeenCalled();
    const refused = fixture();
    refused.deployCommand.mockResolvedValueOnce(1);
    expect(await refused.run()).toBe(false);
    expect(await refused.run()).toBe(false);
    expect(refused.deployCommand).toHaveBeenCalledOnce();
});
