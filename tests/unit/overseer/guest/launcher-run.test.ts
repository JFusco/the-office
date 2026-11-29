import { createHash, randomUUID } from 'node:crypto';
import { chmodSync, closeSync, existsSync, lstatSync, mkdirSync, readFileSync, renameSync, symlinkSync, truncateSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { launchDescription, serializeLaunchDescription } from '../../../../server/overseer/guest/launch-description';
import { LAUNCH_LIMITS, launchMarkerPath, runGuestLauncher, type LauncherSpawn, type LaunchOutcome } from '../../../../server/overseer/guest/launcher-run';
import { packetImagePath } from '../../../../server/overseer/guest/packet-file';
import { SCRATCH_DISK_BYTES, scratchDiskPath } from '../../../../server/overseer/guest/scratch-disk';
import { createServiceObserver, type BaselineResult, type ControlRecord, type ServiceObservation, type ServiceObserver } from '../../../../server/overseer/guest/vm-service';
import { createRunDirectories, type RunDirectories } from '../../../../server/overseer/run-directories';
import { validateRunnerRoot } from '../../../../server/overseer/runner-root';
import { tempDir } from '../runner-world';
import { FakeClock, FakeControl, FakeLauncher, listing, row, UID } from './attempt-world';
import { guestInput, hex } from './guest-world';

const sha = (bytes: Buffer | string) => createHash('sha256').update(bytes).digest('hex');
const BOOT = Object.freeze({ kernel: '/opt/guest/vmlinuz', initrd: '/opt/guest/initrd.img', root: '/opt/guest/root.img' });
const DEADLINE = 60;
const control = (pid: number): ControlRecord => Object.freeze({ pid, row: `${pid}   505 Sun Nov 29 00:00:59 2026     /bin/sleep`, signal: 'sent', exit: { code: null, signal: 'SIGKILL' } });
const rawSamples = Object.freeze([]);
const OK_BASELINE: BaselineResult = Object.freeze({ ok: true, identities: Object.freeze([]), control: control(900), rawSamples });
const CLEAN: ServiceObservation = Object.freeze({ result: 'clean', transient: Object.freeze([]), samples: 1, control: control(901), rawSamples });

function frameFor(run: string, payload: string): Buffer {
    const body = Buffer.from(payload);
    return Buffer.concat([Buffer.from(`overseer-guest-result 1 ${run} ${body.length} ${sha(body)}\n`), body, Buffer.from('\n')]);
}

interface Options {
    launcherBytes?: string;
    baseline?: (clock: FakeClock, run: RunDirectories) => Promise<BaselineResult>;
    afterExit?: () => Promise<ServiceObservation>;
    spawn?: (record: FakeLauncher, run: RunDirectories) => void;
    spawnThrows?: boolean;
}

function setup(options: Options = {}) {
    const base = tempDir();
    const paths = validateRunnerRoot(join(base, 'runner'), {});
    const run = createRunDirectories(paths, randomUUID());
    const launcherPath = join(base, 'guest-launcher'), bytes = options.launcherBytes ?? 'synthetic guest launcher';
    writeFileSync(launcherPath, bytes);
    const identity = guestInput();
    identity.kernel.commandLine = 'console=ttynull ro';
    identity.launcher = { path: launcherPath, sha256: sha(bytes) };
    const clock = new FakeClock(false);
    const children: FakeLauncher[] = [], spawns: unknown[][] = [];
    let markerAtSpawn: { exists: boolean; mode: number } | null = null;
    let resolveSpawned!: (child: FakeLauncher) => void;
    const spawned = new Promise<FakeLauncher>(done => { resolveSpawned = done; });
    const spawn: LauncherSpawn = (command, args, spawnOptions) => {
        spawns.push([command, args, spawnOptions]);
        const marker = launchMarkerPath(run);
        markerAtSpawn = { exists: existsSync(marker), mode: existsSync(marker) ? lstatSync(marker).mode & 0o7777 : 0 };
        if (options.spawnThrows) throw new Error('spawn EAGAIN');
        const child = new FakeLauncher();
        options.spawn?.(child, run);
        children.push(child);
        resolveSpawned(child);
        return child.asChild();
    };
    const calls = { baseline: [] as number[], afterExit: 0 };
    const observer: ServiceObserver = {
        baseline: async budget => { calls.baseline.push(budget); return options.baseline ? options.baseline(clock, run) : OK_BASELINE; },
        afterExit: async () => { calls.afterExit++; return options.afterExit ? options.afterExit() : CLEAN; },
    };
    const packet = { path: packetImagePath(run), sha256: hex('7'), size: 4096 };
    const launch = (extra: Partial<Parameters<typeof runGuestLauncher>[0]> = {}) =>
        runGuestLauncher({ paths, run, identity, boot: BOOT, packet, deadlineSeconds: DEADLINE, spawn, clock, observer, ...extra });
    const expectedStdin = () => serializeLaunchDescription(launchDescription({
        identity, run, kernelPath: BOOT.kernel, initrdPath: BOOT.initrd, rootPath: BOOT.root, packet,
        scratch: { path: scratchDiskPath(run), size: SCRATCH_DISK_BYTES, dev: 0, ino: 0 }, deadlineSeconds: DEADLINE,
    }));
    return { base, paths, run, identity, launcherPath, clock, children, spawns, spawned, calls, launch, expectedStdin, markerAtSpawn: () => markerAtSpawn };
}

const settledOnce = (outcome: LaunchOutcome, clock: FakeClock) => {
    expect(Object.isFrozen(outcome)).toBe(true);
    expect(clock.pending, 'every timer is released at settlement').toBe(0);
};
const tick = () => new Promise(done => setImmediate(done));

test('a successful attempt: the measured launcher, run in its run folder with an empty environment, the exact stdin, and an accepted payload', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.write(frameFor(w.run.id, '{"verdict":"ok"}'));
    child.stdout.end();
    child.exit(0);
    const outcome = await result;

    expect(w.spawns).toEqual([[w.launcherPath, ['run'], { cwd: w.run.root, env: {}, shell: false, stdio: ['pipe', 'pipe', 'pipe'] }]]);
    expect(Buffer.concat(child.written).equals(w.expectedStdin())).toBe(true);
    expect(w.markerAtSpawn()).toEqual({ exists: true, mode: 0o400 });
    expect(outcome).toMatchObject({ status: 'accepted', cause: null, spawned: true, exit: { code: 0, signal: null }, stream: 'eof', frame: 'ok' });
    expect(Buffer.from(outcome.payload!).toString()).toBe('{"verdict":"ok"}');
    expect(outcome.signals).toEqual({ attempted: [], sent: [] });
    expect(outcome.baseline).toBe(OK_BASELINE);
    expect(outcome.service).toBe(CLEAN);
    expect(child.kills).toEqual([]);
    // The marker was this attempt's own and unused, so it is retired; the scratch disk stays spent.
    expect(existsSync(launchMarkerPath(w.run))).toBe(false);
    expect(existsSync(scratchDiskPath(w.run))).toBe(true);
    expect(w.calls).toEqual({ baseline: [DEADLINE * 1000], afterExit: 1 });
    settledOnce(outcome, w.clock);
});

test('changed launcher bytes at the same path and length are refused at launcher.sha256, after the baseline, with nothing spawned', async () => {
    const w = setup({ launcherBytes: 'synthetic guest launcher' });
    writeFileSync(w.launcherPath, 'synthetic guest launches');
    const outcome = await w.launch();
    expect(outcome).toMatchObject({ status: 'refused', cause: 'launcher.sha256', spawned: false, baseline: OK_BASELINE });
    expect(w.spawns).toEqual([]);
    expect(w.calls.baseline).toHaveLength(1);
    expect(existsSync(launchMarkerPath(w.run))).toBe(false);
    expect(existsSync(scratchDiskPath(w.run))).toBe(true);
    // The run is spent.
    expect(await w.launch()).toMatchObject({ status: 'refused', cause: 'scratch' });
});

test('the deadline is read again just before dispatch, even with no timer yet fired', async () => {
    const w = setup();
    const outcome = await w.launch({ facts: { closeMarker: fd => {
        closeSync(fd);
        w.clock.t = DEADLINE * 1000 + 1;
    } } });
    expect(outcome).toMatchObject({ status: 'refused', cause: 'deadline', spawned: false, baseline: OK_BASELINE });
    expect(outcome.payload).toBeUndefined();
    expect(w.spawns).toEqual([]);
    expect(existsSync(launchMarkerPath(w.run))).toBe(false);
    expect(existsSync(scratchDiskPath(w.run))).toBe(true);
});

test('the entry expiry check runs before scratch allocation when the clock crosses the deadline between reads', async () => {
    const w = setup();
    vi.spyOn(w.clock, 'now').mockReturnValueOnce(0).mockReturnValue(DEADLINE * 1000);
    expect(await w.launch()).toMatchObject({ status: 'refused', cause: 'deadline', spawned: false });
    expect(existsSync(scratchDiskPath(w.run))).toBe(false);
    expect(w.calls.baseline).toEqual([]);
});

test('an interrupted or expired attempt refuses before it allocates anything', async () => {
    const w = setup();
    const controller = new AbortController();
    controller.abort();
    expect(await w.launch({ signal: controller.signal })).toMatchObject({ status: 'refused', cause: 'interrupted' });
    expect(await w.launch({ deadlineSeconds: 0 })).toMatchObject({ status: 'refused', cause: 'description' });
    expect(w.calls.baseline).toEqual([]);
    expect(existsSync(scratchDiskPath(w.run))).toBe(false);
});

test('an unknown baseline prevents dispatch; an unknown post-exit observation suppresses a valid frame', async () => {
    const unknownBaseline: BaselineResult = Object.freeze({ ok: false, cause: 'service-name-ambiguous', detail: 'pid 777', raw: 'row', control: control(900), rawSamples });
    const blocked = setup({ baseline: async () => unknownBaseline });
    expect(await blocked.launch()).toMatchObject({ status: 'refused', cause: 'service-baseline', baseline: unknownBaseline });
    expect(blocked.spawns).toEqual([]);

    const unknownAfter: ServiceObservation = Object.freeze({ result: 'unknown', cause: 'service-args-unreadable', detail: 'x', raw: '(com.apple.Virtua)', samples: 1, control: control(901), rawSamples });
    const w = setup({ afterExit: async () => unknownAfter });
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(0);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'service', frame: 'ok', service: unknownAfter });
    expect(outcome.payload).toBeUndefined();
});

test('two simultaneous attempts for one allocation reach at most one spawn; a failed spawn spends the run', async () => {
    const w = setup();
    const first = w.launch(), second = w.launch();
    expect(await second).toMatchObject({ status: 'refused', cause: 'scratch' });
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(0);
    expect(await first).toMatchObject({ status: 'accepted' });
    expect(w.spawns).toHaveLength(1);

    const failing = setup({ spawnThrows: true });
    expect(await failing.launch()).toMatchObject({ status: 'not-started', cause: 'spawn', spawned: false });
    expect(existsSync(launchMarkerPath(failing.run))).toBe(false);
    expect(await failing.launch()).toMatchObject({ status: 'refused', cause: 'scratch' });
    expect(failing.spawns).toHaveLength(1);
});

test('a spawn error with no exit settles once as not started', async () => {
    const w = setup({ spawn: child => { child.pid = undefined; setImmediate(() => child.emit('error', new Error('spawn ENOENT'))); } });
    const outcome = await w.launch();
    expect(outcome).toMatchObject({ status: 'not-started', cause: 'spawn', spawned: false });
    expect(existsSync(launchMarkerPath(w.run))).toBe(false);
    settledOnce(outcome, w.clock);
});

test('chunked frames, early EOF with a live child, and exit before the final chunk are all accepted', async () => {
    const payload = '{"verdict":"chunked"}';
    for (const order of ['chunked', 'eof-first', 'exit-first'] as const) {
        const w = setup();
        const result = w.launch();
        const child = await w.spawned;
        const bytes = frameFor(w.run.id, payload);
        if (order === 'exit-first') {
            child.stdout.write(bytes.subarray(0, 10));
            child.exit(0);
            await tick();
            child.stdout.end(bytes.subarray(10));
        } else {
            for (let index = 0; index < bytes.length; index += 7) child.stdout.write(bytes.subarray(index, index + 7));
            child.stdout.end();
            if (order === 'eof-first') await tick();
            child.exit(0);
        }
        const outcome = await result;
        expect(outcome, order).toMatchObject({ status: 'accepted' });
        expect(Buffer.from(outcome.payload!).toString(), order).toBe(payload);
    }
});

test('a byte after the frame, even after exit, refuses the frame as over-bound', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.write(frameFor(w.run.id, '{}'));
    child.exit(0);
    await tick();
    child.stdout.end('x');
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'frame', frame: 'over-bound' });
    expect(outcome.payload).toBeUndefined();
});

test('a natural exit with a held pipe drains for ten seconds, then refuses without a payload or a signal', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.write(frameFor(w.run.id, '{}'));
    child.exit(0);
    await tick();
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'stdout-not-drained', stream: 'not-drained', frame: null, signals: { attempted: [], sent: [] } });
    expect(outcome.payload).toBeUndefined();
    settledOnce(outcome, w.clock);
});

test('stderr is kept as a bounded tail with a count of what was dropped', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stderr.write(Buffer.alloc(70_000, 'e'));
    child.stderr.write('{"event":"stopped"}\n');
    await tick();
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(0);
    const outcome = await result;
    expect(outcome.status).toBe('accepted');
    expect(Buffer.byteLength(outcome.stderr.tail)).toBe(LAUNCH_LIMITS.stderrTailBytes);
    expect(outcome.stderr.tail.endsWith('{"event":"stopped"}\n')).toBe(true);
    expect(outcome.stderr.dropped).toBe(70_000 + 20 - LAUNCH_LIMITS.stderrTailBytes);
});

test('at the deadline the guest launcher has its stop grace, then TERM, then KILL, and a late exit 0 is refused', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.onKill = () => true;
    w.clock.advance(DEADLINE * 1000);
    expect(child.kills).toEqual([]);
    w.clock.advance(LAUNCH_LIMITS.stopGraceMs);
    expect(child.kills).toEqual(['SIGTERM']);
    w.clock.advance(LAUNCH_LIMITS.termGraceMs);
    expect(child.kills).toEqual(['SIGTERM', 'SIGKILL']);
    child.exit(null, 'SIGKILL');
    await tick();
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'deadline', exit: { code: null, signal: 'SIGKILL' }, stream: 'not-drained', signals: { attempted: ['SIGTERM', 'SIGKILL'], sent: ['SIGTERM', 'SIGKILL'] } });
    settledOnce(outcome, w.clock);

    const late = setup();
    const lateResult = late.launch();
    const lateChild = await late.spawned;
    late.clock.advance(DEADLINE * 1000);
    lateChild.stdout.end(frameFor(late.run.id, '{}'));
    lateChild.exit(0);
    expect(await lateResult).toMatchObject({ status: 'refused', cause: 'deadline', frame: 'ok', signals: { attempted: [], sent: [] } });
});

test('a launcher that never confirms its exit after KILL settles as unconfirmed, keeping the signal history', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.onKill = () => true;
    w.clock.advance(DEADLINE * 1000 + LAUNCH_LIMITS.stopGraceMs + LAUNCH_LIMITS.termGraceMs + LAUNCH_LIMITS.killGraceMs);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'launcher-exit-unconfirmed', exit: 'unconfirmed', signals: { sent: ['SIGTERM', 'SIGKILL'] } });
    expect(w.calls.afterExit).toBe(0);
    settledOnce(outcome, w.clock);
    child.exit(0);
    child.emit('error', new Error('late launcher error'));
    child.stdout.emit('error', new Error('late stream error'));
    await tick();
    expect(w.calls.afterExit).toBe(0);
    expect(w.clock.pending).toBe(0);
    expect(child.kills).toEqual(['SIGTERM', 'SIGKILL']);
});

test('interruption from inside spawn is noticed after listener registration', async () => {
    const controller = new AbortController();
    const w = setup({ spawn: () => controller.abort() });
    const result = w.launch({ signal: controller.signal });
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    await tick();
    expect(child.kills).toEqual(['SIGTERM']);
    expect(await result).toMatchObject({ status: 'refused', cause: 'interrupted', signals: { sent: ['SIGTERM'] } });
});

test('interruption during startup sends TERM at once and refuses the attempt', async () => {
    const w = setup();
    const controller = new AbortController();
    const result = w.launch({ signal: controller.signal });
    const child = await w.spawned;
    controller.abort();
    expect(child.kills).toEqual(['SIGTERM']);
    await tick();
    child.stdout.end();
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'interrupted', exit: { code: null, signal: 'SIGTERM' }, signals: { sent: ['SIGTERM'] } });
});

test('a failed signal send is recorded as attempted but not sent', async () => {
    const w = setup();
    const controller = new AbortController();
    const result = w.launch({ signal: controller.signal });
    const child = await w.spawned;
    child.onKill = () => false;
    controller.abort();
    w.clock.advance(LAUNCH_LIMITS.termGraceMs);
    child.exit(1);
    child.stdout.end();
    const outcome = await result;
    expect(outcome.signals).toEqual({ attempted: ['SIGTERM', 'SIGKILL'], sent: [] });
});

test('a stdin or stdout failure starts TERM and refuses with its cause', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    // stdin is already ended and consumed, so the pipe's failure is reported as its error event.
    child.stdin.emit('error', new Error('EPIPE'));
    await tick();
    expect(child.kills).toEqual(['SIGTERM']);
    child.stdout.end();
    expect(await result).toMatchObject({ status: 'refused', cause: 'io' });

    const s = setup();
    const streamResult = s.launch();
    const streamChild = await s.spawned;
    streamChild.stdout.destroy(new Error('EIO'));
    await tick();
    expect(streamChild.kills).toEqual(['SIGTERM']);
    expect(await streamResult).toMatchObject({ status: 'refused', cause: 'stream-error', stream: 'stream-error' });
});

test('a nonzero exit is refused even with a complete frame', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(67);
    expect(await result).toMatchObject({ status: 'refused', cause: 'exit', exit: { code: 67, signal: null }, frame: 'ok' });
});

test('an invalid identity or description is refused, the description only after the run is spent', async () => {
    const w = setup();
    expect(await w.launch({ identity: { ...w.identity, extra: 1 } })).toMatchObject({ status: 'refused', cause: 'identity' });
    expect(existsSync(scratchDiskPath(w.run))).toBe(false);
    const hvc = { ...w.identity, kernel: { ...w.identity.kernel, commandLine: 'console=hvc0' } };
    expect(await w.launch({ identity: hvc })).toMatchObject({ status: 'refused', cause: 'description', detail: expect.stringContaining('kernel.commandLine') });
    expect(existsSync(scratchDiskPath(w.run))).toBe(true);
    expect(w.spawns).toEqual([]);
});

test('the guest launcher must be a physical, regular file within its size bound', async () => {
    const linked = setup(), link = join(linked.base, 'launcher-link');
    symlinkSync(linked.launcherPath, link);
    expect(await linked.launch({ identity: { ...linked.identity, launcher: { ...linked.identity.launcher, path: link } } }))
        .toMatchObject({ status: 'refused', cause: 'launcher.sha256', detail: expect.stringContaining('is not a physical path') });
    const folder = setup(), directory = join(folder.base, 'launcher-folder');
    mkdirSync(directory);
    expect(await folder.launch({ identity: { ...folder.identity, launcher: { ...folder.identity.launcher, path: directory } } }))
        .toMatchObject({ cause: 'launcher.sha256', detail: expect.stringContaining('is not a regular file') });
    const large = setup(), big = join(large.base, 'launcher-big');
    writeFileSync(big, '');
    truncateSync(big, LAUNCH_LIMITS.launcherMaxBytes + 1);
    expect(await large.launch({ identity: { ...large.identity, launcher: { ...large.identity.launcher, path: big } } }))
        .toMatchObject({ cause: 'launcher.sha256', detail: expect.stringContaining('is over') });
    expect([...linked.spawns, ...folder.spawns, ...large.spawns]).toEqual([]);
});

test('the parent retires only its own unused marker, never a file that replaced it', async () => {
    const w = setup({ spawn: (child, run) => { const marker = launchMarkerPath(run); unlinkSync(marker); writeFileSync(marker, 'another'); } });
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(0);
    expect(await result).toMatchObject({ status: 'accepted' });
    expect(readFileSync(launchMarkerPath(w.run), 'utf8')).toBe('another');
});

test('handoff sets marker mode explicitly under a restrictive umask', async () => {
    const w = setup();
    const previous = process.umask(0o777);
    try {
        const pending = w.launch();
        const child = await w.spawned;
        expect(w.markerAtSpawn()).toEqual({ exists: true, mode: 0o400 });
        child.stdout.end(frameFor(w.run.id, '{}'));
        child.exit(0);
        expect((await pending).status).toBe('accepted');
    } finally { process.umask(previous); }
});

test.each([false, true])('marker close failure refuses before spawn and retires only the owned marker (replacement: %s)', async replace => {
    const w = setup();
    const marker = launchMarkerPath(w.run);
    const outcome = await w.launch({ facts: { closeMarker: fd => {
        if (replace) {
            renameSync(marker, `${marker}.original`);
            writeFileSync(marker, 'another');
        }
        closeSync(fd);
        throw new Error('marker close failed');
    } } });
    expect(outcome).toMatchObject({ status: 'refused', cause: 'handoff', detail: 'marker close failed', spawned: false });
    expect(w.spawns).toEqual([]);
    expect(existsSync(marker)).toBe(replace);
    if (replace) expect(readFileSync(marker, 'utf8')).toBe('another');
    expect((await w.launch()).cause).toBe('scratch');
});

test('an interruption during the baseline refuses before dispatch', async () => {
    const controller = new AbortController();
    const w = setup({ baseline: async () => { controller.abort(); return OK_BASELINE; } });
    expect(await w.launch({ signal: controller.signal })).toMatchObject({ status: 'refused', cause: 'interrupted', spawned: false });
    expect(w.spawns).toEqual([]);
    expect(existsSync(launchMarkerPath(w.run))).toBe(false);
});

test.each(['interrupted', 'deadline'] as const)('a stalled baseline listing still cleans up the live control (%s)', async cause => {
    const w = setup();
    const controller = new AbortController();
    let control!: FakeControl;
    const lister = vi.fn(() => new Promise<never>(() => {}));
    const observer = createServiceObserver({
        clock: w.clock, uid: UID, spawnControl: () => control = new FakeControl(900, cause === 'deadline' ? 'never' : 'exits', w.clock), lister,
    });
    const result = w.launch({ observer, signal: controller.signal, deadlineSeconds: 1 });
    await tick();
    expect(lister).toHaveBeenCalledOnce();
    if (cause === 'interrupted') {
        controller.abort();
        expect(control.kills).toEqual(['SIGKILL']);
        w.clock.advance(0);
    } else {
        w.clock.advance(500);
        await tick();
        expect(control.kills).toEqual(['SIGKILL']);
        w.clock.advance(500);
    }
    const outcome = await result;
    expect(outcome).toMatchObject({ cause, spawned: false, signals: { attempted: [], sent: [] },
        baseline: { ok: false, control: { pid: 900, signal: 'sent', exit: cause === 'deadline' ? 'unconfirmed' : { signal: 'SIGKILL' } } } });
    expect(w.clock.now()).toBe(cause === 'deadline' ? 1000 : 0);
    expect(w.spawns).toEqual([]);
    expect(outcome.payload).toBeUndefined();
    settledOnce(outcome, w.clock);
});

test('a scratch disk replaced before hand-off refuses the hand-off', async () => {
    const w = setup({
        baseline: async (clock, run) => {
            const path = scratchDiskPath(run);
            renameSync(path, `${path}.moved`);
            writeFileSync(path, '');
            chmodSync(path, 0o600);
            truncateSync(path, SCRATCH_DISK_BYTES);
            return OK_BASELINE;
        },
    });
    expect(await w.launch()).toMatchObject({ status: 'refused', cause: 'handoff', detail: expect.stringContaining('is not the file this run created') });
    expect(w.spawns).toEqual([]);
});

test('the first cause latched is the one reported', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.onKill = () => true;
    w.clock.advance(DEADLINE * 1000);
    child.stdout.destroy(new Error('EIO'));
    await tick();
    child.exit(null, 'SIGTERM');
    expect(await result).toMatchObject({ status: 'refused', cause: 'deadline', stream: 'stream-error' });
});

test('TERM is sent once, however many failures ask for it', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.onKill = () => true;
    child.stdin.emit('error', new Error('EPIPE'));
    child.stdout.destroy(new Error('EIO'));
    await tick();
    expect(child.kills).toEqual(['SIGTERM']);
    child.exit(null, 'SIGTERM');
    expect(await result).toMatchObject({ status: 'refused', cause: 'io', signals: { attempted: ['SIGTERM'], sent: ['SIGTERM'] } });
});

test('no signal goes to a launcher that has exited, even while its pipe is held', async () => {
    const w = setup();
    const controller = new AbortController();
    const result = w.launch({ signal: controller.signal });
    const child = await w.spawned;
    child.stdout.write(frameFor(w.run.id, '{}'));
    child.exit(0);
    await tick();
    controller.abort();
    expect(child.kills).toEqual([]);
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    expect(await result).toMatchObject({ status: 'refused', cause: 'interrupted', signals: { attempted: [], sent: [] } });
});

test('a launcher that exits on TERM is never sent KILL', async () => {
    const w = setup();
    const controller = new AbortController();
    const result = w.launch({ signal: controller.signal });
    const child = await w.spawned;
    controller.abort();
    await tick();
    w.clock.advance(LAUNCH_LIMITS.termGraceMs + LAUNCH_LIMITS.killGraceMs);
    expect(child.kills).toEqual(['SIGTERM']);
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'interrupted', exit: { code: null, signal: 'SIGTERM' }, signals: { sent: ['SIGTERM'] } });
});

test('a VM service observation that never finishes is bounded, and refuses', async () => {
    const w = setup({ afterExit: () => new Promise<ServiceObservation>(() => {}) });
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(0);
    await tick();
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'service', service: {
        result: 'unknown', detail: 'the VM service observation did not finish in time', control: { pid: null, row: null },
    } });
    settledOnce(outcome, w.clock);
});

test('the post-exit cutoff keeps available cleanup evidence from its own control', async () => {
    const w = setup();
    const controls: FakeControl[] = [];
    const observer = createServiceObserver({
        clock: w.clock, uid: UID,
        spawnControl: () => {
            const control = new FakeControl(900 + controls.length, controls.length ? 'never' : 'exits', w.clock);
            controls.push(control);
            return control;
        },
        lister: async () => ({ ok: true, stdout: listing(row(controls.at(-1)!.pid!, '/bin/sleep')) }),
    });
    const result = w.launch({ observer });
    await tick();
    w.clock.advance(0);
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    child.exit(0);
    await tick();
    expect(controls.map(control => control.kills)).toEqual([['SIGKILL'], ['SIGKILL']]);
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    const outcome = await result;
    expect(outcome).toMatchObject({
        status: 'refused', cause: 'service',
        baseline: { control: { pid: 900 } },
        service: { result: 'unknown', control: { pid: 901, signal: 'sent', exit: 'unconfirmed' } },
    });
    expect(outcome.payload).toBeUndefined();
    settledOnce(outcome, w.clock);
});

test('an exit first observed past the deadline cannot release a frame with the timer pending', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.end(frameFor(w.run.id, '{}'));
    w.clock.t = DEADLINE * 1000 + 1;
    child.exit(0);
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause: 'deadline', frame: 'ok', service: CLEAN });
    expect(outcome.payload).toBeUndefined();
    settledOnce(outcome, w.clock);
});

test.each(['service', 'stdout-not-drained'] as const)('a late post-exit completion loses even with its timer pending (%s)', async cause => {
    let completeService!: (result: ServiceObservation) => void;
    const w = setup({ afterExit: () => new Promise(done => { completeService = done; }) });
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.write(frameFor(w.run.id, '{}'));
    if (cause === 'service') child.stdout.end();
    child.exit(0);
    await tick();
    if (cause === 'stdout-not-drained') {
        completeService(CLEAN);
        await tick();
    }
    w.clock.t = LAUNCH_LIMITS.drainMs + 1;
    if (cause === 'service') completeService(CLEAN); else child.stdout.end();
    const outcome = await result;
    expect(outcome).toMatchObject({ status: 'refused', cause });
    expect(outcome.service?.control.pid).toBe(cause === 'service' ? null : 901);
    expect(outcome.payload).toBeUndefined();
    settledOnce(outcome, w.clock);
});

test('with a held pipe, a frame refusal seen before the drain ends is still reported', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    child.stdout.write(Buffer.concat([frameFor(w.run.id, '{}'), Buffer.from('x')]));
    child.exit(0);
    await tick();
    w.clock.advance(LAUNCH_LIMITS.drainMs);
    expect(await result).toMatchObject({ status: 'refused', cause: 'stdout-not-drained', frame: 'over-bound' });
});

test('a deadline that passes during the drain after a timely exit is not latched', async () => {
    const w = setup();
    const result = w.launch();
    const child = await w.spawned;
    w.clock.advance(DEADLINE * 1000 - 5000);
    child.stdout.write(frameFor(w.run.id, '{}'));
    child.exit(0);
    await tick();
    w.clock.advance(LAUNCH_LIMITS.drainMs - 1);
    child.stdout.end();
    expect(await result).toMatchObject({ status: 'accepted', signals: { attempted: [], sent: [] } });
});
