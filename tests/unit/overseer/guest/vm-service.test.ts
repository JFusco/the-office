import { expect, test, vi } from 'vitest';
import {
    CONTROL_ARGS, CONTROL_COMMAND, controlSpawner, createServiceObserver, parseListing, SERVICE_LIMITS, sleep, spawnLister, VM_SERVICE_NAME,
    type BaselineResult, type ControlChild, type Lister, type ListingResult,
} from '../../../../server/overseer/guest/vm-service';
import { FakeClock, FakeControl, listing, row, scriptedLister, serviceRow, START, UID, type ControlBehaviour } from './attempt-world';

const BASE_PID = 900, POST_PID = 901;
const CONTROL = (pid: number, options?: { uid?: number; start?: string }) => row(pid, CONTROL_COMMAND, options);

/** An observer whose controls come from a queue, in order, so each phase gets the next one. */
function world(answer: (call: number, controlPid: number) => ListingResult | Promise<ListingResult>, behaviours: ControlBehaviour[] = ['exits', 'exits'], exitDelayMs = 0) {
    const clock = new FakeClock();
    const controls: FakeControl[] = [];
    const pids = [BASE_PID, POST_PID];
    const spawnControl = () => {
        const index = controls.length;
        const control = new FakeControl(pids[index] ?? 999, behaviours[index] ?? 'exits', clock, exitDelayMs);
        controls.push(control);
        return control as ControlChild;
    };
    const { lister, calls } = scriptedLister(call => answer(call, controls[controls.length - 1]?.pid ?? -1));
    const observer = createServiceObserver({ lister, spawnControl, clock, uid: UID });
    return { clock, controls, observer, calls };
}
const ok = (stdout: string): ListingResult => ({ ok: true, stdout });
const okBaseline = (result: BaselineResult) => { expect(result.ok, JSON.stringify(result)).toBe(true); return result as Extract<BaselineResult, { ok: true }>; };

test('the control is /bin/sleep 60 by its absolute path: no shell, no environment, no stdio', () => {
    const seen: unknown[][] = [];
    const child = {} as ControlChild;
    expect(controlSpawner((...args) => { seen.push(args); return child; })()).toBe(child);
    expect(seen).toEqual([['/bin/sleep', ['60'], { shell: false, env: {}, stdio: 'ignore' }]]);
    expect([CONTROL_COMMAND, ...CONTROL_ARGS]).toEqual(['/bin/sleep', '60']);
});

test('the recorded Mac row parses: pid, uid, normalized start and the exact comm', () => {
    expect(parseListing('65647   505 Sun Nov 29 00:00:59 2026     /bin/sleep\n')).toEqual([
        { pid: 65647, uid: 505, start: START, comm: '/bin/sleep', raw: '65647   505 Sun Nov 29 00:00:59 2026     /bin/sleep' },
    ]);
    expect(parseListing('  1     0 Mon Nov  9 08:01:02 2026     /sbin/launchd\n')?.[0].start).toBe('Mon Nov 9 08:01:02 2026');
    expect(parseListing('not a row\n')).toBeNull();
    expect(parseListing('\n\n')).toEqual([]);
});

test('a passing control in each phase: one control each, one handle-directed SIGKILL each, exit confirmed, and a clean delta', async () => {
    const { observer, controls } = world((call, pid) => ok(listing(row(1, '/sbin/launchd', { uid: 0 }), CONTROL(pid))));
    const base = okBaseline(await observer.baseline(30_000));
    expect(base.identities).toEqual([]);
    expect(base.control).toEqual({ pid: BASE_PID, row: CONTROL(BASE_PID), signal: 'sent', exit: { code: null, signal: 'SIGKILL' } });
    const observed = await observer.afterExit(base);
    expect(observed).toMatchObject({ result: 'clean', samples: 1, transient: [] });
    expect(observed.control).toEqual({ pid: POST_PID, row: CONTROL(POST_PID), signal: 'sent', exit: { code: null, signal: 'SIGKILL' } });
    expect(controls.map(control => control.kills)).toEqual([['SIGKILL'], ['SIGKILL']]);
});

test('the control row must be there exactly once, as /bin/sleep, under the caller, with an unchanging start', async () => {
    const cases: [string, (pid: number) => string, string][] = [
        ['missing', () => listing(row(1, '/sbin/launchd', { uid: 0 })), 'control-row-missing'],
        ['basename', pid => listing(row(pid, 'sleep')), 'control-row-mismatch'],
        ['another uid', pid => listing(CONTROL(pid, { uid: 501 })), 'control-row-mismatch'],
        ['duplicate', pid => listing(CONTROL(pid), row(pid, '/usr/bin/other')), 'control-row-duplicate'],
    ];
    for (const [name, stdout, cause] of cases) {
        const { observer, controls } = world((call, pid) => ok(stdout(pid)));
        const result = await observer.baseline(30_000);
        expect(result, name).toMatchObject({ ok: false, cause });
        expect(controls[0].kills, name).toEqual(['SIGKILL']);
    }
    // A start that changes between polls, while a new service keeps the observer polling.
    const { observer } = world((call, pid) => ok(listing(CONTROL(pid, { start: call >= 3 ? 'Sun Nov 29 00:01:00 2026' : START }), ...(call >= 2 ? [serviceRow(800)] : []))));
    const base = okBaseline(await observer.baseline(30_000));
    expect(await observer.afterExit(base)).toMatchObject({ result: 'unknown', cause: 'control-start-changed' });
});

test('a control that cannot start, or ends badly, makes the phase unknown and names why', async () => {
    const good = (call: number, pid: number) => ok(listing(CONTROL(pid)));
    for (const [behaviour, cause, signal] of [
        ['spawn-error', 'control-spawn-failed', 'none'], ['no-pid', 'control-spawn-failed', 'none'], ['silent', 'control-spawn-failed', 'sent'],
        ['kill-fails', 'control-signal-failed', 'failed'], ['never', 'control-exit-unconfirmed', 'sent'],
    ] as const) {
        const { observer, controls } = world(good, [behaviour]);
        expect(await observer.baseline(30_000), behaviour).toMatchObject({ ok: false, cause, control: { signal } });
        // An owned handle with a PID still needs cleanup if the spawn event is withheld.
        expect(controls[0].kills, behaviour).toEqual(signal === 'none' ? [] : ['SIGKILL']);
    }
    const { observer: silent } = world(good, ['silent']);
    expect(await silent.baseline(30_000)).toMatchObject({ detail: 'the control did not start in time' });
    const thrower = createServiceObserver({ lister: async () => ok(''), spawnControl: () => { throw new Error('EAGAIN'); }, clock: new FakeClock(), uid: UID });
    expect(await thrower.baseline(30_000)).toMatchObject({ ok: false, cause: 'control-spawn-failed', control: { pid: null, signal: 'none' } });
});

test('a control that exits before the observer ends it is unknown, and is never signalled', async () => {
    const clock = new FakeClock();
    const control = new FakeControl(BASE_PID, 'early', clock);
    const slow: Lister = async () => { await sleep(clock, 50); return ok(listing(CONTROL(BASE_PID))); };
    const observer = createServiceObserver({ lister: slow, spawnControl: () => control, clock, uid: UID });
    expect(await observer.baseline(30_000)).toMatchObject({ ok: false, cause: 'control-exited-early', control: { signal: 'none', exit: { code: 0, signal: null } } });
    expect(control.kills).toEqual([]);
});

test('a failed, malformed or exhausted listing is unknown, and a live control is still ended through its handle', async () => {
    for (const [answer, cause, detail] of [
        [() => ({ ok: false, reason: 'ps exited 1' }), 'listing-failed', 'ps exited 1'],
        [() => { throw new Error('EMFILE'); }, 'listing-failed', 'the listing failed: EMFILE'],
        [() => ok('garbage line\n'), 'listing-malformed', 'ps printed a line that is not a process row'],
    ] as const) {
        const { observer, controls } = world(answer as never);
        expect(await observer.baseline(30_000), cause).toMatchObject({ ok: false, cause, detail });
        expect(controls[0].kills).toEqual(['SIGKILL']);
    }
});

test('a one-second baseline can list and clean up, and unconfirmed cleanup still refuses', async () => {
    const answer = (_call: number, pid: number) => ok(listing(CONTROL(pid)));
    const good = world(answer);
    expect(await good.observer.baseline(1000)).toMatchObject({ ok: true, control: { signal: 'sent', exit: { signal: 'SIGKILL' } } });
    expect(good.calls).toEqual([500]);
    expect(good.clock.now()).toBeLessThan(1000);
    const stalled = world(answer, ['never']);
    expect(await stalled.observer.baseline(1000)).toMatchObject({ ok: false, cause: 'control-exit-unconfirmed', control: { exit: 'unconfirmed' } });
    expect(stalled.calls).toEqual([500]);
    expect(stalled.clock.now()).toBe(1000);
});

test.each(['Sun Foo 29 00:00:59 2026', 'Sun Nov 29 24:00:59 2026', 'Sun Feb 29 00:00:59 2026'])(
    'a control with an invalid C-locale timestamp refuses with handle cleanup (%s)', async start => {
        const { observer, controls } = world((_call, pid) => ok(listing(CONTROL(pid, { start }))));
        expect(await observer.baseline(1000)).toMatchObject({
            ok: false, cause: 'listing-malformed', raw: CONTROL(BASE_PID, { start }), control: { signal: 'sent' },
            rawSamples: [{ controlRows: [CONTROL(BASE_PID, { start })], serviceRows: [] }],
        });
        expect(controls[0].kills).toEqual(['SIGKILL']);
    },
);

test.skipIf(!process.geteuid || !process.getuid)('the default observer selects the effective UID for control and service rows', async () => {
    const real = vi.spyOn(process, 'getuid').mockReturnValue(501);
    const effective = vi.spyOn(process, 'geteuid').mockReturnValue(UID);
    try {
        const clock = new FakeClock();
        const observer = createServiceObserver({
            clock, spawnControl: () => new FakeControl(BASE_PID, 'exits', clock),
            lister: async () => ok(listing(CONTROL(BASE_PID), serviceRow(700), serviceRow(701, { uid: 501 }))),
        });
        const base = okBaseline(await observer.baseline(1000));
        expect(base.identities).toMatchObject([{ pid: 700, uid: UID }]);
        expect(base.rawSamples).toEqual([{ controlRows: [CONTROL(BASE_PID)], serviceRows: [serviceRow(700)] }]);
    } finally { effective.mockRestore(); real.mockRestore(); }
});

test('each listing is bounded by five seconds and by what is left of its budget', async () => {
    const { observer, calls } = world((call, pid) => ok(listing(CONTROL(pid))));
    okBaseline(await observer.baseline(30_000));
    okBaseline(await observer.baseline(3000));
    expect(calls).toEqual([SERVICE_LIMITS.listingMaxMs, 3000 - SERVICE_LIMITS.cleanupReserveMs]);
});

test('a same-UID row naming the service other than by its exact path is unknown, even with a passing control', async () => {
    for (const [comm, cause] of [
        [VM_SERVICE_NAME, 'service-name-ambiguous'],
        [`/private/tmp/${VM_SERVICE_NAME}`, 'service-name-ambiguous'],
        ['(com.apple.Virtua)', 'service-args-unreadable'],
    ] as const) {
        const { observer } = world((call, pid) => ok(listing(CONTROL(pid), row(777, comm))));
        const result = await observer.baseline(30_000);
        expect(result, comm).toMatchObject({ ok: false, cause, raw: row(777, comm) });
    }
    // Another user's rows are not the caller's service, and unrelated accounting names are not ambiguous.
    const { observer } = world((call, pid) => ok(listing(CONTROL(pid), row(777, VM_SERVICE_NAME, { uid: 0 }), row(778, '(launchd)'))));
    okBaseline(await observer.baseline(30_000));
});

test('a service already running is not new; a reused PID with a new start is', async () => {
    const steady = world((call, pid) => ok(listing(CONTROL(pid), serviceRow(700))));
    const base = okBaseline(await steady.observer.baseline(30_000));
    expect(base.identities).toEqual([{ pid: 700, uid: UID, start: START, executable: serviceRow(700).split(/\s{5}/)[1] }]);
    expect(await steady.observer.afterExit(base)).toMatchObject({ result: 'clean' });

    const reused = world((call, pid) => ok(listing(CONTROL(pid), serviceRow(700, { start: call === 1 ? START : 'Sun Nov 29 00:05:00 2026' }))), ['exits', 'exits'], 600);
    const reusedBase = okBaseline(await reused.observer.baseline(30_000));
    const observed = await reused.observer.afterExit(reusedBase);
    expect(observed).toMatchObject({ result: 'survivors', identities: [{ pid: 700, start: 'Sun Nov 29 00:05:00 2026' }] });
});

test('a service that leaves during polling is clean but recorded as transient', async () => {
    const { observer } = world((call, pid) => ok(listing(CONTROL(pid), ...(call === 2 ? [serviceRow(800)] : []))));
    const base = okBaseline(await observer.baseline(30_000));
    expect(await observer.afterExit(base)).toMatchObject({ result: 'clean', samples: 2, transient: [{ pid: 800 }] });
});

test('each poll preserves its raw control and every same-UID service candidate, even after ambiguity', async () => {
    const firstControl = CONTROL(POST_PID);
    const secondControl = `  ${firstControl}   `;
    const firstService = serviceRow(800);
    const ambiguous = row(801, '(com.apple.Virtua)');
    const secondService = `${serviceRow(802)}   `;
    const { observer } = world((call, pid) => ok(call === 1
        ? listing(CONTROL(pid), serviceRow(700))
        : call === 2 ? listing(firstControl, firstService)
            : listing(secondControl, ambiguous, secondService, serviceRow(803, { uid: 0 }))));
    const base = okBaseline(await observer.baseline(1000));
    expect(base.rawSamples).toEqual([{ controlRows: [CONTROL(BASE_PID)], serviceRows: [serviceRow(700)] }]);
    expect(await observer.afterExit(base)).toMatchObject({
        result: 'unknown', cause: 'service-args-unreadable', raw: ambiguous, samples: 2,
        rawSamples: [
            { controlRows: [firstControl], serviceRows: [firstService] },
            { controlRows: [secondControl], serviceRows: [ambiguous, secondService] },
        ],
    });
});

test('a new service that stays is a survivor when the control exits in the reserved last second', async () => {
    const { observer, clock } = world((call, pid) => ok(listing(CONTROL(pid), ...(call >= 2 ? [serviceRow(800)] : []))), ['exits', 'exits'], 700);
    const base = okBaseline(await observer.baseline(30_000));
    const exitAt = clock.now();
    const observed = await observer.afterExit(base);
    expect(observed).toMatchObject({ result: 'survivors', identities: [{ pid: 800 }] });
    // Polling stopped before the nine-second cutoff, and the control's exit came inside the ten-second phase.
    expect(clock.now() - exitAt).toBeGreaterThan(SERVICE_LIMITS.pollingMs - SERVICE_LIMITS.pollIntervalMs);
    expect(clock.now() - exitAt).toBeLessThanOrEqual(SERVICE_LIMITS.phaseMs);
});

test('a control whose exit is withheld through the phase makes a surviving service unknown, not a survivor', async () => {
    const { observer, clock } = world((call, pid) => ok(listing(CONTROL(pid), ...(call >= 2 ? [serviceRow(800)] : []))), ['exits', 'never']);
    const base = okBaseline(await observer.baseline(30_000));
    const exitAt = clock.now();
    expect(await observer.afterExit(base)).toMatchObject({ result: 'unknown', cause: 'control-exit-unconfirmed', control: { signal: 'sent', exit: 'unconfirmed' } });
    expect(clock.now() - exitAt).toBe(SERVICE_LIMITS.phaseMs);
});

test.skipIf(process.platform !== 'darwin')('on this Mac, the real ps lists the real control by its full path', async () => {
    const base = await createServiceObserver().baseline(15_000);
    expect(base.ok, JSON.stringify(base)).toBe(true);
    expect(base.control.row).toMatch(/^\s*\d+\s+\d+\s+[A-Z][a-z]{2} [A-Z][a-z]{2} [ \d]\d \d\d:\d\d:\d\d \d{4}\s+\/bin\/sleep$/);
    expect(base.control).toMatchObject({ signal: 'sent', exit: { code: null, signal: 'SIGKILL' } });
});

test('a bounded listing reports its output, a nonzero exit, a timeout, an overflow and a command that cannot start', async () => {
    expect(await spawnLister('/bin/echo', ['hello'])(5000)).toEqual({ ok: true, stdout: 'hello\n' });
    expect(await spawnLister('/usr/bin/false', [])(5000)).toEqual({ ok: false, reason: '/usr/bin/false exited 1' });
    expect(await spawnLister('/bin/sleep', ['5'])(50)).toEqual({ ok: false, reason: '/bin/sleep took over 50 ms' });
    expect(await spawnLister('/usr/bin/yes', [], 1000)(5000)).toEqual({ ok: false, reason: '/usr/bin/yes printed over 1000 bytes' });
    expect(await spawnLister('/nonexistent/ps', [])(5000)).toMatchObject({ ok: false, reason: expect.stringMatching(/^\/nonexistent\/ps failed:/) });
});
