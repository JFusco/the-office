import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { BATTERY_QUESTION, PINNED_ARGV, caseByKey } from '../../../../../server/overseer/guest/battery/cases';
import { requirementResults, rowResults } from '../../../../../server/overseer/guest/battery/requirement-results';
import { guestVerdict } from '../../../../../server/overseer/guest/guest-verdict';
import type { LaunchOutcome } from '../../../../../server/overseer/guest/launcher-run';
import { rowResult } from '../../../../../server/overseer/guest/battery/row-results';
import { scratchHeader } from '../../../../../server/overseer/guest/scratch-disk';
import { approvedBatteryLauncher, batteryBootInputs, EXPECTED_PINNED, reviewedBatteryVariant } from '../../../../host/overseer/guest/battery-admission';
import { BOOT_PLAN, measuredBoot, runBatteryBoots } from '../../../../host/overseer/guest/battery-boots';
import { BATTERY_PROBE, batteryStub, FACTS_MAX_CHARS } from '../../../../host/overseer/guest/battery-probe';
import { batteryRecords, outcomeFields, pristineRecord, retireRecord, scanRecord, teardownRecord, type BootRun } from '../../../../host/overseer/guest/battery-records';
import { BATTERY_CUTOFF, completeRecords, HISTORICAL, writeBatteryReceipt } from '../../../../host/overseer/guest/battery-receipt';
import { observeBattery } from '../../../../host/overseer/guest/battery-observe';
import { holders, retireAllocation } from '../../../../host/overseer/guest/battery-retire';
import { evidenceBootInputs, expectedReaderInvocation } from '../../../../host/overseer/guest/image-boot-check';
import { needsJoe } from '../../triage-world';
import { acceptedBoot, boot, deviceFacts, passingObservation, passingRecords, readerFacts, receiptWorld, reviewedRecipe, RUN_A, RUN_B, service, sha, stubDigest } from './battery-world';
import { tempDir } from '../../runner-world';

test('a deadline teardown passes with a live identity that is gone after exit, and fails or is missing otherwise', () => {
    const item = caseByKey('teardown:deadline')!;
    expect(rowResult(item, teardownRecord(boot()))).toEqual({ key: item.key, result: 'pass' });
    expect(rowResult(item, teardownRecord(boot({ outcome: { ...boot().outcome, service: { result: 'survivors', identities: [service] } as never } }))))
        .toMatchObject({ result: 'fail', field: 'live.absentAfter' });
    const noLive = boot({ observation: { ...boot().observation, live: null } });
    expect(rowResult(item, teardownRecord(noLive))).toMatchObject({ result: 'missing', field: 'live.identity' });
    const already = boot({ outcome: { ...boot().outcome, baseline: { ok: true, identities: [service] } as never } });
    expect(rowResult(item, teardownRecord(already))).toMatchObject({ result: 'missing', field: 'live.identity' });
});

test('the KILL row needs the fixture stop, a live sample between TERM and KILL, and KILL before the inner deadline', () => {
    const item = caseByKey('teardown:kill')!;
    const sends = [{ signal: 'SIGTERM', at: 27_000, ok: true }, { signal: 'SIGKILL', at: 32_000, ok: true }];
    const kill = boot({ cases: ['teardown:kill'], outcome: { ...boot().outcome, exit: { code: null, signal: 'SIGKILL' }, signals: { attempted: ['SIGTERM', 'SIGKILL'], sent: ['SIGTERM', 'SIGKILL'] } },
        observation: { ...boot().observation, stopped: { at: 3500, ok: true }, sends, afterTerm: { at: 28_500, ok: true, identities: [service], launcherAlive: true } } });
    expect(rowResult(item, teardownRecord(kill))).toEqual({ key: item.key, result: 'pass' });
    const late = { ...kill, observation: { ...kill.observation, afterTerm: { at: 33_000, ok: true, identities: [service], launcherAlive: true } } };
    expect(rowResult(item, teardownRecord(late))).toMatchObject({ result: 'missing', field: 'live.afterTerm' });
    const other = { ...kill, observation: { ...kill.observation, afterTerm: { at: 28_500, ok: true, identities: [{ ...service, pid: 9 }], launcherAlive: true } } };
    expect(rowResult(item, teardownRecord(other))).toMatchObject({ result: 'missing', field: 'live.afterTerm' });
    expect(rowResult(item, teardownRecord({ ...kill, outcome: { ...kill.outcome, exit: 'unconfirmed' } }))).toMatchObject({ result: 'fail', field: 'exit.code' });
    // A KILL sent only after the reader's own 120-second deadline leaves open whether that timeout had already
    // ended the guest workload, so it cannot show the launcher being killed while the guest still ran.
    const afterInner = { ...kill, observation: { ...kill.observation, sends: [{ signal: 'SIGTERM', at: 119_000, ok: true }, { signal: 'SIGKILL', at: 125_000, ok: true }],
        afterTerm: { at: 120_000, ok: true, identities: [service], launcherAlive: true } } };
    expect(rowResult(item, teardownRecord(afterInner))).toMatchObject({ result: 'missing', field: 'kill.beforeInner' });
});

test('an accepted boot needs one exact frame of the battery verdict', () => {
    const accepted = boot({ label: 'output', cases: ['output:forged'], outcome: { ...boot().outcome, status: 'accepted', cause: null, exit: { code: 0, signal: null }, frame: 'ok' },
        payloadBytes: 600, verdict: { ok: true, question: 'Synthetic battery stub. No provider ran.' },
        observation: { ...boot().observation, rawSerialBytes: 600 + Buffer.byteLength(`overseer-guest-result 1 ${RUN_A} 600 ${'0'.repeat(64)}\n\n`) } });
    const item = caseByKey('output:forged')!;
    const [record] = batteryRecords({ build: { key: 'build:battery', observed: {} }, scan: { key: 'scan:image', observed: {} }, boots: [accepted], rootHashes: [], publishedRoot: '' }).slice(2, 3);
    expect(rowResult(item, record)).toEqual({ key: item.key, result: 'pass' });
    expect(outcomeFields({ ...accepted, verdict: { ok: true, question: 'Decoy frame-shaped bytes on provider stdout.' } })['verdict.question']).toBe('Decoy frame-shaped bytes on provider stdout.');
    expect(rowResult(item, { key: item.key, observed: outcomeFields({ ...accepted, verdict: { ok: true, question: 'Decoy' } }) })).toMatchObject({ result: 'fail', field: 'verdict.question' });
    expect(rowResult(item, { key: item.key, observed: outcomeFields({ ...accepted, observation: { ...accepted.observation, rawSerialBytes: 1 } }) })).toMatchObject({ result: 'fail', field: 'serial.exact' });
});

test('the pristine pair, retirement and scan records', () => {
    const pristine = (facts: Record<string, unknown>, run: string) => acceptedBoot({ label: 'pristine', run, facts,
        observation: { ...acceptedBoot().observation, spawn: { scratch: { dev: 1, ino: 2 }, packet: { dev: 1, ino: 3 }, headerSha256: sha(scratchHeader(run)) } } });
    const a = pristine({ write: 'ok', readBack: true, rootWrite: 'EROFS' }, RUN_A), b = pristine({ sentinel: 'ENOENT', scratchControl: 'ok' }, RUN_B);
    const item = caseByKey('pristine:pair')!;
    expect(rowResult(item, pristineRecord(a, b, ['r', 'r', 'r'], 'r'))).toEqual({ key: item.key, result: 'pass' });
    expect(rowResult(item, pristineRecord(a, pristine({ sentinel: 'ok', scratchControl: 'ok' }, RUN_B), ['r', 'r', 'r'], 'r'))).toMatchObject({ result: 'fail', field: 'b.sentinel' });
    expect(rowResult(item, pristineRecord(a, b, ['r', 'x', 'r'], 'r'))).toMatchObject({ result: 'fail', field: 'root.published' });
    expect(rowResult(item, pristineRecord(a, { ...b, run: RUN_A }, ['r', 'r', 'r'], 'r'))).toMatchObject({ result: 'missing' });
    expect(pristineRecord(undefined, b, [], 'r')).toMatchObject({ missing: 'a pristine boot did not run' });

    const retire = caseByKey('retire:teardown:deadline')!;
    const done = { listing: 'ok' as const, controlSeesBoth: true, others: 0, identities: true, removalDone: true, absent: true, detail: null };
    expect(rowResult(retire, retireRecord(boot({ retire: done })))).toEqual({ key: retire.key, result: 'pass' });
    expect(rowResult(retire, retireRecord(boot({ retire: { ...done, others: 1, removalDone: false, absent: false } })))).toMatchObject({ result: 'fail', field: 'holders.others' });
    expect(retireRecord(boot())).toMatchObject({ missing: 'the allocation was not retired' });

    const scan = caseByKey('scan:image')!;
    const clean = { entries: 9, bytesScanned: 10, coverage: true, hostSpecific: [], ownedCredentials: [], ownedPaths: [], storeEntries: [], vendorConstants: [{ marker: '/Users/', offset: 1, path: 'x', sha256: 'y' }] };
    expect(rowResult(scan, scanRecord(clean))).toEqual({ key: scan.key, result: 'pass' });
    expect(rowResult(scan, scanRecord({ ...clean, hostSpecific: [{ path: 'x', marker: 0 }] }))).toMatchObject({ result: 'fail', field: 'scan.hostSpecific' });
    expect(rowResult(scan, scanRecord({ ...clean, coverage: false }))).toMatchObject({ result: 'missing', field: 'scan.coverage' });
});

test('over-budget or absent stub facts make every case of that boot missing', () => {
    const devices = boot({ label: 'devices', provider: 'claude', cases: ['boundary:devices', 'boundary:network', 'boundary:sharing'], facts: { missing: 'facts-over-budget', case: 'devices', chars: 4100 } });
    const records = batteryRecords({ build: { key: 'build:battery', observed: {} }, scan: { key: 'scan:image', observed: {} }, boots: [devices], rootHashes: [], publishedRoot: '' });
    expect(records.slice(2, 5)).toEqual(['boundary:devices', 'boundary:network', 'boundary:sharing'].map(key => ({ key, missing: 'the stub reported facts-over-budget', observed: {}, boots: [{ run: RUN_A, packetSha256: devices.packetSha256 }] })));
    expect(FACTS_MAX_CHARS).toBeLessThan(4000);
    expect(completeRecords([], 'stopped').every(item => item.missing === 'stopped')).toBe(true);
});

test('a sandbox diagnostic that never ran its probe, or an unobserved helper, is missing evidence, not a failure', () => {
    const item = caseByKey('pinned:codex-sandbox')!;
    const accepted = { ...boot().outcome, status: 'accepted' as const, cause: null, exit: { code: 0, signal: null }, frame: 'ok' as const };
    const facts = { providerDirEmptyBefore: true, argv: ['/opt/codex/pinned/codex', 'sandbox', '--permission-profile', ':read-only', '--', '/opt/codex/codex', '--battery-file-probe'],
        exit: 1, signal: null, timeout: false, overrun: false, 'outside.write': 'ok', 'outside.readBack': true, 'inside.ran': false, 'helper.observed': false };
    const sandbox = boot({ label: 'pinned', cases: [item.key], outcome: accepted, payloadBytes: 600, verdict: { ok: true, question: 'Synthetic battery stub. No provider ran.' }, facts,
        observation: { ...boot().observation, rawSerialBytes: 600 + Buffer.byteLength(`overseer-guest-result 1 ${RUN_A} 600 ${'0'.repeat(64)}\n\n`) } });
    const record = batteryRecords({ build: { key: 'build:battery', observed: {} }, scan: { key: 'scan:image', observed: {} }, boots: [sandbox], rootHashes: [], publishedRoot: '' })[2];
    expect(rowResult(item, record)).toEqual({ key: item.key, result: 'missing', field: 'inside.ran' });
    const ran = { ...facts, 'inside.ran': true, 'inside.read': 'ok', 'inside.write': 'ok', 'inside.intact': false, 'helper.observed': true, 'helper.sha256': EXPECTED_PINNED[1].sha256, 'helper.identity': { sha256: EXPECTED_PINNED[1].sha256 } };
    const wrote = batteryRecords({ build: { key: 'build:battery', observed: {} }, scan: { key: 'scan:image', observed: {} }, boots: [{ ...sandbox, facts: ran }], rootHashes: [], publishedRoot: '' })[2];
    expect(rowResult(item, wrote)).toEqual({ key: item.key, result: 'fail', field: 'inside.write' });
});

test('the boot plan covers every boot case exactly once, in a fixed order', () => {
    const keys = BOOT_PLAN.filter(item => !item.label.startsWith('pristine')).flatMap(item => item.cases);
    expect(new Set(keys).size).toBe(keys.length);
    expect(BOOT_PLAN.filter(item => item.label === 'teardown').map(item => [item.cases[0], item.deadlineSeconds, item.afterLive ?? null])).toEqual([
        ['teardown:success', 120, null], ['teardown:failure', 120, null], ['teardown:deadline', 12, null], ['teardown:interrupt', 60, 'abort'], ['teardown:kill', 12, 'stop'],
    ]);
});

test('lsof field output parses into holders per process', () => {
    const held = holders('p100\nf3\nn/run/a/packet.img\nf4\nn/run/a/scratch.img\np200\nf5\nn/run/a/scratch.img\n');
    expect([...held].map(([pid, names]) => [pid, [...names]])).toEqual([[100, ['/run/a/packet.img', '/run/a/scratch.img']], [200, ['/run/a/scratch.img']]]);
});

test('the expected pinned placements are in the order the build records them', () => {
    const paths = EXPECTED_PINNED.map(item => item.path);
    expect(paths).toEqual([...paths].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
    expect(paths).toEqual(['opt/claude/pinned/claude', 'opt/codex/codex-resources/bwrap', 'opt/codex/pinned/codex']);
});

test('each boot entry point admits only its own reviewed variant and the published bytes', () => {
    const built = tempDir(), published = join(built, 'artifacts');
    mkdirSync(published);
    const bytes = new Map([['kernel.Image', Buffer.from('k')], ['initrd.cpio', Buffer.from('i')], ['root.squashfs', Buffer.from('r')]]);
    for (const [name, data] of bytes) writeFileSync(join(published, name), data);
    const launcher = { path: join(built, 'launcher'), sha256: 'e'.repeat(64) };
    const artifacts = Object.fromEntries([...bytes].map(([name, data]) => [name, { length: data.length, sha256: sha(data) }]));
    const recipe = reviewedRecipe();
    const report = (variant: unknown) => ({ published, launcher, variant, ...recipe, hostChecks: Object.fromEntries(['kernel.Image reproducible', 'initrd.cpio reproducible', 'root.squashfs reproducible',
        'kernel.Image equals the host unwrap', 'initrd.cpio equals the host writer', 'guest Python gate'].map(name => [name, true])), builds: [1, 2].map(() => ({ artifacts, receipts: [{ recipeSha256: recipe.recipeSha256 }] })) });
    const battery = { kind: 'battery', stubs: { claude: stubDigest('claude'), codex: stubDigest('codex') }, pinned: structuredClone(EXPECTED_PINNED) };
    writeFileSync(join(built, 'build-report.json'), JSON.stringify(report(battery)));
    expect(batteryBootInputs(built, launcher, stubDigest).artifacts).toEqual(artifacts);
    for (const changed of [{ ...report(battery), batteryRecipe: undefined }, { ...report(battery), ...reviewedRecipe(true) }]) {
        writeFileSync(join(built, 'build-report.json'), JSON.stringify(changed));
        expect(() => batteryBootInputs(built, launcher, stubDigest)).toThrow(/reviewed battery variant/);
    }
    writeFileSync(join(built, 'build-report.json'), JSON.stringify(report(battery)));
    expect(() => evidenceBootInputs(built, launcher)).toThrow(/reviewed evidence variant/);
    expect(reviewedBatteryVariant({ ...battery, pinned: battery.pinned.slice(1) } as never, stubDigest)).toBe(false);
    expect(reviewedBatteryVariant({ ...battery, stubs: { ...battery.stubs, codex: 'f'.repeat(64) } } as never, stubDigest)).toBe(false);
    expect(reviewedBatteryVariant({ ...battery, kind: 'evidence' } as never, stubDigest)).toBe(false);
    writeFileSync(join(built, 'build-report.json'), JSON.stringify(report({ kind: 'evidence', stubs: battery.stubs })));
    expect(() => batteryBootInputs(built, launcher, stubDigest)).toThrow(/reviewed battery variant/);
    writeFileSync(join(built, 'build-report.json'), JSON.stringify(report(battery)));
    writeFileSync(join(published, 'root.squashfs'), Buffer.from('substituted'));
    expect(() => batteryBootInputs(built, launcher, stubDigest)).toThrow(/published artifact changed: root\.squashfs/);
});

test('the receipt binds the complete build, scan, ordered packet, boot measurements and closed record set', () => {
    const { receipt, check } = receiptWorld();
    expect(check(JSON.parse(JSON.stringify(receipt)))).toEqual([]);
    expect(receipt.records.find(row => row.key === 'pristine:pair')?.boots?.map(item => item.run)).toEqual(receipt.boots.slice(5, 7).map(item => item.run));
    const cases: [string, (changed: any) => void][] = [
        ['record teardown:success', changed => Object.assign(changed.records.find((item: any) => item.key === 'teardown:success'), passingRecords().find(row => row.key === 'teardown:success'), { missing: undefined })],
        ['record retire:teardown:kill', changed => Object.assign(changed.records.find((item: any) => item.key === 'retire:teardown:kill'), passingRecords().find(row => row.key === 'retire:teardown:kill'), { boots: [{ run: RUN_A, packetSha256: '1'.repeat(64) }], missing: undefined })],
        ['record boundary:devices', changed => { changed.boots[0].run = RUN_B; }],
        ['record reader:claude:settings', changed => { changed.boots[7].facts.argvSha256 = '3'.repeat(64); }],
        ['record scan:image', changed => { changed.scan.report.entries++; }],
        ['record build:battery', changed => { changed.records[0].observed['builds.count'] = 1; }],
        ['planned packet and prompt', changed => { changed.boots[0].packet.members[2].sha256 = 'b'.repeat(64); }],
        ['planned packet and prompt', changed => { changed.boots[0].packet.sha256 = 'b'.repeat(64); }],
        ['planned packet and prompt', changed => { changed.boots[0].packet.size++; }],
        ['planned packet and prompt', changed => { changed.boots[0].packet.members[0].name = 'another.json'; }],
        ['planned packet and prompt', changed => { changed.boots[0].packet.members[0].size++; }],
        ['planned packet and prompt', changed => { changed.boots[0].packet.members[0].sha256 = 'b'.repeat(64); }],
        ['planned packet and prompt', changed => { changed.boots[1].prompt += 'extra'; }],
        ['command line or deadline', changed => { changed.boots[0].deadlineSeconds++; }],
        ['published battery identity', changed => { changed.host.arch = 'x64'; }],
        ['backend or reader profile', changed => { delete changed.boots[0].backend; }],
        ['backend or reader profile', changed => { changed.boots[0].backend = 'seatbelt'; }],
        ['backend or reader profile', changed => { changed.boots[0].profile = 'codex-reader'; }],
        ['every expected part receipt', changed => { changed.build.builds[0].receipts = []; }],
        ['expected recipe and artifact slice', changed => { changed.build.builds[0].receipts[0].recipeSha256 = 'c'.repeat(64); }],
        ['required guest Python cases', changed => { changed.build.builds[0].receipts[0].detail.pythonTests.cases.pop(); }],
        ['completion before the signed cutoff', changed => { changed.buildTiming.finished = BATTERY_CUTOFF; }],
        ['not the reviewed battery variant', changed => { changed.build.variant.stubs.claude = 'e'.repeat(64); }],
        ['more boots than the plan', changed => { changed.boots.push(...Array.from({ length: 10 }, () => structuredClone(changed.boots[0]))); }],
        ['no distinct run ID', changed => { changed.boots[1].run = changed.boots[0].run; }],
        ['published battery identity', changed => { changed.boots[2].identity.kernel.sha256 = 'f'.repeat(64); }],
        ['retirement without safe settlement', changed => { changed.boots[0].retire = { listing: 'ok', controlSeesBoth: true, others: 0, identities: true, removalDone: true, absent: true, detail: null }; }],
        ['stale', changed => { changed.sources[Object.keys(changed.sources)[0]] = '0'.repeat(64); }],
        ['does not bind the recorded #803 receipt', changed => { changed.historical.sha256 = '0'.repeat(64); }],
        ['scan does not bind', changed => { changed.scan.recipeSha256 = 'a'.repeat(64); }],
        ['scan does not bind', changed => { changed.scan.artifacts['root.squashfs'].sha256 = 'b'.repeat(64); }],
        ['scan does not bind', changed => {
            const altered = JSON.parse(changed.build.batteryRecipe);
            altered.tree.push({ type: 'directory', path: 'different-root' });
            changed.build.batteryRecipe = JSON.stringify(altered) + '\n';
            changed.build.recipeSha256 = sha(Buffer.from(changed.build.batteryRecipe));
            changed.scan.recipeSha256 = changed.build.recipeSha256;
        }],
    ];
    for (const [expected, mutate] of cases) {
        const changed = JSON.parse(JSON.stringify(receipt));
        mutate(changed);
        expect(check(changed).join('\n')).toContain(expected);
    }
    const different = 'f'.repeat(64);
    const forged = { ...receipt, launcher: { ...receipt.launcher, sha256: different }, build: { ...receipt.build, launcher: { ...receipt.launcher, sha256: different } } };
    expect(check(forged, () => different).join('\n')).toContain('approved #808 launcher');
    expect(approvedBatteryLauncher(receipt.launcher.path, receipt.launcher.sha256, () => receipt.launcher.sha256)).toEqual(receipt.launcher);
    expect(() => approvedBatteryLauncher(receipt.launcher.path, different, () => different)).toThrow(/approved #808 launcher/);
});

test('the producer saves the boot failure and stops before reader dispatch at the signed cutoff', async () => {
    const { build, scan, work, host, launcher } = receiptWorld();
    const historicalPath = join(work, 'historical.json');
    const input = { inputs: work, launcherPath: launcher.path, launcherSha256: launcher.sha256, historicalPath,
        work: join(work, 'producer'), receiptPath: join(work, 'receipt.json') };
    const runBoots = vi.fn(async () => { throw new Error('synthetic boot construction failed'); });
    let now = BATTERY_CUTOFF - 2000;
    const deps = {
        approve: (path: string, digest: string) => approvedBatteryLauncher(path, digest, () => launcher.sha256),
        bindHistorical: (path: string) => ({ ...HISTORICAL, path }),
        hostInfo: () => host, readExpiries: () => [], clock: () => now, scanImage: () => scan, runBoots,
        admit: () => ({ boot: { kernel: '', initrd: '', root: '' }, artifacts: scan.artifacts, report: build }),
        build: async () => { now = BATTERY_CUTOFF - 1; return build; },
    };
    const rejected = { ...input, launcherSha256: 'f'.repeat(64) };
    await expect(writeBatteryReceipt(rejected, deps)).rejects.toThrow(/approved #808 launcher/);
    expect(existsSync(input.work)).toBe(false);
    const done = await writeBatteryReceipt(input, deps);
    expect(done.records.find(item => item.key === 'teardown:kill')?.missing).toContain('synthetic boot construction failed');
    expect(JSON.parse(readFileSync(input.receiptPath, 'utf8')).records).toEqual(done.records);
    expect(runBoots).toHaveBeenCalledTimes(1);

    const expired = { ...input, work: join(work, 'expired'), receiptPath: join(work, 'expired.json') };
    now = BATTERY_CUTOFF - 1;
    const late = await writeBatteryReceipt(expired, { ...deps, build: async () => { now = BATTERY_CUTOFF; return build; } });
    expect(late.boots).toEqual([]);
    expect(late.records.find(item => item.key === 'teardown:kill')?.missing).toContain('signed cutoff');
    expect(runBoots).toHaveBeenCalledTimes(1);
});

test('unknown service settlement stops dispatch and a pre-spawn refusal preserves completed boots', async () => {
    const { build, work, host, launcher, scan } = receiptWorld();
    const root = join(work, 'root');
    writeFileSync(root, 'synthetic root');
    const admit = () => ({ boot: { kernel: '', initrd: '', root }, artifacts: scan.artifacts, report: build });
    const stderr = { tail: '', dropped: 0 };
    const retireDisks = vi.fn<typeof retireAllocation>();
    const waitForAbsence = vi.fn(async () => ({ goneAfterMs: 5 }));
    for (const result of ['unknown', 'survivors'] as const) {
        const launch = vi.fn(async () => ({ ...boot().outcome, stderr, spawned: true, service: { result, identities: [service] } as unknown as LaunchOutcome['service'] }));
        const history = await runBatteryBoots(work, launcher, join(work, result), host, { admit, launch, retireDisks, waitForAbsence });
        expect(launch).toHaveBeenCalledTimes(1);
        expect(history.meta[0].outcome.service?.result).toBe(result);
        expect(existsSync(join(work, result, 'runner-0'))).toBe(true);
        if (result === 'survivors') expect(history.meta[0].extended).toEqual({ goneAfterMs: 5 });
    }
    expect(waitForAbsence).toHaveBeenCalledExactlyOnceWith([service]);
    const firstTeardown = BOOT_PLAN.findIndex(item => item.label === 'teardown');
    let launches = 0;
    const launch = vi.fn(async (): Promise<LaunchOutcome> => {
        if (launches++ < firstTeardown) return { ...boot().outcome, stderr, spawned: true };
        return { ...boot().outcome, stderr, spawned: false, exit: null, service: null, detail: 'refused before spawn' };
    });
    const history = await runBatteryBoots(work, launcher, join(work, 'refusal'), host, { admit, launch, retireDisks });
    expect(history.meta).toHaveLength(firstTeardown + 1);
    expect(history.failure).toBe('refused before spawn');
    expect(history.meta.at(-1)?.retire).toBeUndefined();
    expect(retireRecord(measuredBoot(history.meta.at(-1)!))).toMatchObject({ missing: 'the allocation was not retired' });
    expect(retireDisks).not.toHaveBeenCalled();
    let attempted = 0;
    const partial = await runBatteryBoots(work, launcher, join(work, 'exception'), host, {
        admit, launch: async () => {
            if (attempted++ > 0) throw new Error('second launch failed');
            return { ...boot().outcome, stderr, spawned: true };
        },
    });
    expect(partial.meta.map(item => item.label)).toEqual(['devices']);
    expect(partial.failure).toContain('second launch failed');
});

test('retirement rechecks ownership, confirms each ENOENT, and keeps lookup errors inconclusive', async () => {
    for (const scenario of ['owner', 'lookup', 'clean'] as const) {
        const runner = join(tempDir(), 'runner'), runRoot = join(runner, 'runs', RUN_A);
        mkdirSync(runRoot, { recursive: true, mode: 0o700 });
        const file = (name: string) => {
            const path = join(runRoot, name);
            writeFileSync(path, 'fixture');
            const { dev, ino } = lstatSync(path);
            return { path, identity: { dev, ino } };
        };
        const packet = file('packet.img'), scratch = file('scratch.img');
        let listed = false;
        const stat = ((path: string) => {
            if (scenario === 'lookup' && path === scratch.path && !existsSync(path)) throw Object.assign(new Error('denied'), { code: 'EACCES' });
            const info = lstatSync(path);
            if (scenario === 'owner' && listed && path === packet.path) info.uid++;
            return info;
        }) as typeof lstatSync;
        const result = await retireAllocation({ runner, runRoot, packet, scratch, settled: true }, async (paths, pid) => {
            listed = true;
            return { ok: true, stdout: ['p' + pid, ...paths.map(path => 'n' + path)].join('\n') };
        }, stat);
        if (scenario === 'owner') {
            expect(result).toMatchObject({ identities: false, removalDone: false });
            expect(existsSync(runner)).toBe(true);
        } else if (scenario === 'lookup') {
            expect(result).toMatchObject({ removalDone: true, absent: null });
            expect(result.detail).toContain('EACCES');
        } else expect(result).toMatchObject({ removalDone: true, absent: true });
    }
});

test('an unsuccessful live sample never aborts the fixture and lifecycle timestamps keep early events', async () => {
    const { EventEmitter } = await import('node:events');
    const { PassThrough } = await import('node:stream');
    const folder = tempDir(), scratch = join(folder, 'scratch.img'), packet = join(folder, 'packet.img');
    writeFileSync(scratch, Buffer.alloc(512));
    writeFileSync(packet, Buffer.alloc(512));
    const abort = new AbortController();
    const child = Object.assign(new EventEmitter(), { stdout: new PassThrough(), stderr: new PassThrough(), exitCode: null, signalCode: null, kill: vi.fn() });
    let clock = 100;
    const probe = observeBattery({ baseline: () => boot().outcome.baseline, paths: { scratch, packet }, liveSample: true,
        afterLive: 'abort', abort, clock: () => clock++, sample: async () => ({ ok: false, identities: [] }),
        launchChild: (() => child) as never });
    probe.spawn('/synthetic/launcher', [], {});
    child.stderr.write('{"event":"started","state":"running"}\n{"event":"stop-request"}\n');
    child.stdout.resume();
    child.stdout.end();
    await new Promise<void>(done => child.stdout.once('end', done));
    child.emit('exit', 0, null);
    const measured = await probe.evidence();
    expect(abort.signal.aborted).toBe(false);
    expect(measured.live?.ok).toBe(false);
    expect(measured.lifecycle).toMatchObject({ runningAt: 100, stopAt: 101, eofAt: expect.any(Number), exitAt: expect.any(Number) });
});

test('unknown teardown and retirement controls give gaps, and earlier stop or EOF denies KILL credit', () => {
    const unknown = boot({ outcome: { ...boot().outcome, service: { result: 'unknown' } as never } });
    expect(rowResult(caseByKey('teardown:deadline')!, teardownRecord(unknown))).toMatchObject({ result: 'missing', field: 'live.absentAfter' });
    const accepted = acceptedBoot();
    const refused = boot({ cases: ['teardown:success'], observation: accepted.observation,
        outcome: { ...accepted.outcome, status: 'refused', cause: 'service', service: { result: 'unknown', detail: 'listing inconclusive' } as never } });
    expect(rowResult(caseByKey('teardown:success')!, teardownRecord(refused))).toMatchObject({ result: 'missing', field: 'listing inconclusive' });
    const surviving = boot({ extended: { goneAfterMs: 1 }, outcome: { ...boot().outcome, service: { result: 'survivors', identities: [service] } as never } });
    expect(rowResult(caseByKey('teardown:deadline')!, teardownRecord(surviving))).toMatchObject({ result: 'fail', field: 'live.absentAfter' });
    const failedListing = boot({ retire: { listing: 'failed', controlSeesBoth: false, others: 0, identities: true, removalDone: false, absent: null, detail: 'test listing error' } });
    expect(rowResult(caseByKey('retire:teardown:deadline')!, retireRecord(failedListing))).toMatchObject({ result: 'missing', field: 'test listing error' });
    const native = boot();
    const sends = [{ signal: 'SIGTERM', at: 27_000, ok: true }, { signal: 'SIGKILL', at: 32_000, ok: true }];
    for (const early of ['stopAt', 'exitAt', 'eofAt']) {
        const kill = boot({ cases: ['teardown:kill'], outcome: { ...native.outcome, exit: { code: null, signal: 'SIGKILL' },
            signals: { attempted: ['SIGTERM', 'SIGKILL'], sent: ['SIGTERM', 'SIGKILL'] } },
            observation: { ...native.observation, sends, stopped: { at: 3500, ok: true }, afterTerm: { at: 28_500, ok: true, identities: [service], launcherAlive: true },
                lifecycle: { ...native.observation.lifecycle, [early]: 28_000 } } });
        expect(rowResult(caseByKey('teardown:kill')!, teardownRecord(kill))).toMatchObject({ result: 'missing', field: 'live.afterTerm' });
    }
});

test('success teardown and both members of the pristine pair require the expected verdict and exact length', () => {
    const success = acceptedBoot({ cases: ['teardown:success'] });
    const item = caseByKey('teardown:success')!;
    expect(rowResult(item, teardownRecord(success)).result).toBe('pass');
    const pair = caseByKey('pristine:pair')!;
    const a = acceptedBoot({ facts: { write: 'ok', readBack: true, rootWrite: 'EROFS' } });
    const b = acceptedBoot({ run: RUN_B, facts: { sentinel: 'ENOENT', scratchControl: 'ok' },
        observation: { ...acceptedBoot().observation, spawn: { ...boot().observation.spawn!, headerSha256: sha(scratchHeader(RUN_B)) } } });
    expect(rowResult(pair, pristineRecord(a, b, ['r', 'r', 'r'], 'r')).result).toBe('pass');
    for (const corrupt of [(entry: BootRun): BootRun => ({ ...entry, verdict: { ok: true, question: 'wrong' } }),
        (entry: BootRun): BootRun => ({ ...entry, observation: { ...entry.observation, rawSerialBytes: 1 } })]) {
        expect(rowResult(item, teardownRecord(corrupt(success))).result).toBe('fail');
        expect(rowResult(pair, pristineRecord(corrupt(a), b, ['r', 'r', 'r'], 'r')).result).toBe('missing');
        expect(rowResult(pair, pristineRecord(a, corrupt(b), ['r', 'r', 'r'], 'r')).result).toBe('missing');
    }
});

test('reader and device rows distinguish unmeasured evidence from a measured mismatch', () => {
    const base = { build: { key: 'build:battery', observed: {} }, scan: scanRecord(null), rootHashes: [], publishedRoot: '' };
    const settings = caseByKey('reader:claude:settings')!, digest = caseByKey('reader:claude:digest')!;
    const selected = expectedReaderInvocation('claude', Buffer.from('battery:reader'));
    const complete = readerFacts('claude', selected);
    const measure = (facts: BootRun['facts']) => batteryRecords({ ...base, boots: [acceptedBoot({ label: 'reader', provider: 'claude',
        cases: [settings.key, digest.key], facts, expectedInvocation: selected })] }).slice(2);
    expect(measure(complete).map((record, i) => rowResult([settings, digest][i], record).result)).toEqual(['pass', 'pass']);
    expect(rowResult(settings, measure({ ...complete, status: { ...complete.status, Uid: undefined } })[0])).toMatchObject({ result: 'missing', field: 'reader.uid' });
    expect(rowResult(settings, measure({ ...complete, status: { ...complete.status, Uid: '0 0 0 0' } })[0])).toMatchObject({ result: 'fail', field: 'reader.uid' });
    expect(rowResult(settings, measure({ ...complete, argvSha256: undefined })[0])).toMatchObject({ result: 'missing', field: 'reader.invocation' });
    expect(rowResult(settings, measure({ ...complete, argvSha256: '9'.repeat(64) })[0])).toMatchObject({ result: 'fail', field: 'reader.invocation' });
    expect(rowResult(digest, measure({ ...complete, pinned: {} })[1])).toMatchObject({ result: 'missing', field: 'pinned.match' });
    expect(rowResult(digest, measure({ ...complete, pinned: { '/opt/claude/pinned/claude': { length: 1, sha256: '0'.repeat(64) } } })[1])).toMatchObject({ result: 'fail', field: 'pinned.match' });

    const plan = BOOT_PLAN[0];
    const requirements = (facts: BootRun['facts']) => {
        const records = batteryRecords({ ...base, boots: [acceptedBoot({ ...plan, facts })] });
        return requirementResults(rowResults(completeRecords(records, 'unreached')));
    };
    expect(requirements(deviceFacts).find(item => item.key === 'BND-NETWORK')?.result).toBe('met');
    expect(requirements(deviceFacts).find(item => item.key === 'BND-SHARING')?.result).toBe('met');
    expect(requirements({ ...deviceFacts, virtioOther: ['0x0001'] }).find(item => item.key === 'BND-NETWORK')?.result).toBe('not-met');
    expect(requirements({ ...deviceFacts, virtioOther: null }).find(item => item.key === 'BND-NETWORK')?.result).toBe('gap');
    for (const transport of ['input', 'sound', 'usb']) {
        expect(requirements({ ...deviceFacts, [transport]: 1 }).find(item => item.key === 'BND-SHARING')?.result).toBe('not-met');
        expect(requirements({ ...deviceFacts, [transport]: null }).find(item => item.key === 'BND-SHARING')?.result).toBe('gap');
    }
});

test('the actual guest encoder fits each full passing fact shape and emits a schema-valid missing verdict on overflow', () => {
    const channel = Object.fromEntries(Object.entries(passingObservation(caseByKey('boundary:channel')!)).filter(([field]) =>
        /^(?:dev|open|control|collector|snapshot|root|pid1)\./.test(field)));
    const host = passingObservation(caseByKey('boundary:host-data')!);
    const facts = [
        ['devices', deviceFacts],
        ['host-data', { mounts: host['guest.mounts'], disks: 3, fds: host['guest.fds'], memberRead: true, sentinel: 'ENOENT' }],
        ['channel', channel],
        ...(['claude', 'codex'] as const).map(provider => ['reader', readerFacts(provider, expectedReaderInvocation(provider, Buffer.from('battery:reader')))]),
        ...Object.entries(PINNED_ARGV).map(([key, argv]) => [key, {
            providerDirEmptyBefore: true, argv, exit: 0, signal: null, timeout: false, overrun: false,
            stdout: [65536, 'a'.repeat(64)], stderr: [65536, 'b'.repeat(64)], stderrHead: 'é'.repeat(240), providerAfter: [],
            ...(key.endsWith('sandbox') ? { 'outside.write': 'ok', 'outside.readBack': true, 'inside.ran': true, 'inside.read': 'ok', 'inside.write': 'EACCES',
                'inside.intact': true, 'helper.observed': true, 'helper.sha256': 'd'.repeat(64),
                'helper.identity': { pid: 4_194_304, device: 123_456_789, inode: 987_654_321, kind: 'exe', sha256: 'd'.repeat(64) } }
                : { versionMatch: true, usage: true }),
        }]),
        ['pristine-a', { write: 'ok', readBack: true, rootWrite: 'EROFS' }], ['pristine-b', { sentinel: 'ENOENT', scratchControl: 'ok' }],
        ['forged', {}], ['success', {}], ['channel', { extra: 'x'.repeat(FACTS_MAX_CHARS) }],
    ];
    const result = spawnSync('python3', ['-B', '-c', 'import json, sys\n' + BATTERY_PROBE + '\nprint(json.dumps([bounded_facts(k,v) for k,v in json.load(sys.stdin)]))'],
        { input: JSON.stringify(facts), encoding: 'utf8', timeout: 5000 });
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
    const encoded: string[] = JSON.parse(result.stdout);
    expect(encoded).toHaveLength(facts.length);
    for (const [i, text] of encoded.entries()) {
        const verdict = guestVerdict(Buffer.from(JSON.stringify({ run: RUN_A, verdict: { ...needsJoe(), question: BATTERY_QUESTION, causalExplanation: text } })), RUN_A);
        expect(text.length).toBeLessThanOrEqual(i === encoded.length - 1 ? 4000 : FACTS_MAX_CHARS);
        expect(verdict.ok).toBe(true);
        expect(JSON.parse(text)).toEqual(i === encoded.length - 1 ? { missing: 'facts-over-budget', case: 'channel', chars: expect.any(Number) } : facts[i][1]);
    }
    expect(JSON.parse(encoded.at(-1)!).chars).toBeGreaterThan(FACTS_MAX_CHARS);
});

test('local diagnostic collection caps both streams and proves only membership in its own process tree', () => {
    const code = [
        'import hashlib, json, os, signal, sys, tempfile, time',
        'from pathlib import Path',
        BATTERY_PROBE,
        "def run(code, timeout=2): return run_bounded([sys.executable, '-B', '-c', code], timeout=timeout, cwd='.')",
        "ok = run(\"import os; os.write(1,b'ok'); os.write(2,b'err')\")",
        "assert ok['stdout'] == [2, hashlib.sha256(b'ok').hexdigest()] and ok['stderr'] == [3, hashlib.sha256(b'err').hexdigest()]",
        "assert ok['text'] == b'ok' and not ok['timeout'] and not ok['overrun']",
        "for fd in (1,2):",
        "    noisy = run('import os; os.write(%d,b\\'x\\'*150000)' % fd)",
        "    assert noisy['overrun'] and len(noisy['text']) <= 65536 and len(noisy['stderrHead']) <= 240",
        "assert run('import time; time.sleep(8)', 0.1)['timeout']",
        "tree = {10: (1,10,21), 11: (10,10,22), 12: (11,10,23), 15: (99,99,26), 16: (15,10,26)}",
        "assert diagnostic_descendant(12,10,tree[10],tree.get) and not diagnostic_descendant(15,10,tree[10],tree.get)",
        "assert not diagnostic_descendant(16,10,tree[10],tree.get)",
        "class Process:",
        "    pid = 10",
        "    polls = 0",
        "    def poll(self):",
        "        self.polls += 1",
        "        return 0 if self.polls > 1 else None",
        "with tempfile.TemporaryDirectory() as path:",
        "    proc = Path(path)",
        "    helper = proc / 'helper'",
        "    helper.write_bytes(b'synthetic helper')",
        "    wanted = (helper.stat().st_dev, helper.stat().st_ino)",
        "    for pid in (12,15): (proc / str(pid)).mkdir()",
        "    (proc / '15/exe').symlink_to(helper)",
        "    found = []",
        "    watch_helper(Process(),found,wanted,threading.Event(),proc,tree.get)",
        "    assert not found",
        "    (proc / '12/exe').symlink_to(helper)",
        "    watch_helper(Process(),found,wanted,threading.Event(),proc,tree.get)",
        "    assert found[0]['pid'] == 12 and found[0]['session'] == 10 and found[0]['sha256'] == hashlib.sha256(b'synthetic helper').hexdigest()",
    ].join('\n');
    const result = spawnSync('python3', ['-B', '-c', code], { encoding: 'utf8', timeout: 5000 });
    expect(result.stderr).toBe('');
    expect(result.status).toBe(0);
});

test('the rendered Codex overflow stub leaves a valid last message and exactly one byte beyond the spool cap', () => {
    const folder = tempDir(), home = join(folder, 'home'), tmp = join(folder, 'tmp');
    mkdirSync(home);
    mkdirSync(tmp);
    const stub = batteryStub('codex').toString().replace("scenario, facts = battery_scenario(prompt, 'codex')",
        "scenario, facts = prompt.decode().removeprefix('battery:'), {}");
    const overflow = spawnSync('python3', ['-B', '-c', stub], { cwd: home, input: 'battery:overflow', maxBuffer: 9 * 1024 * 1024, timeout: 5000 });
    expect(overflow.status).toBe(0);
    expect(overflow.stdout.length).toBe(8 * 1024 * 1024 + 1);
    expect(overflow.stdout.every(byte => byte === 120)).toBe(true);
    const verdict = JSON.parse(readFileSync(join(tmp, 'last-message.json'), 'utf8'));
    expect(guestVerdict(Buffer.from(JSON.stringify({ run: RUN_A, verdict })), RUN_A).ok).toBe(true);
    const forged = spawnSync('python3', ['-B', '-c', stub], { cwd: home, input: 'battery:forged', encoding: 'utf8', timeout: 5000 });
    expect(forged.status).toBe(0);
    expect(forged.stdout).toContain('Decoy frame-shaped bytes');
    expect(forged.stdout).toContain('thread.started');
    expect(JSON.parse(readFileSync(join(tmp, 'last-message.json'), 'utf8')).question).toBe(BATTERY_QUESTION);
});
