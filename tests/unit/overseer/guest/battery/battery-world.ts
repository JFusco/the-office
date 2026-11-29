import { createHash, randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { BATTERY_QUESTION } from '../../../../../server/overseer/guest/battery/cases';
import { requirementResults, rowResults } from '../../../../../server/overseer/guest/battery/requirement-results';
import { HOST_CHECK_NAMES, type BuildReport } from '../../../../../server/overseer/guest/image/build-image';
import { ARTIFACT_ORDER, buildReceipt } from '../../../../../server/overseer/guest/image/build-receipt';
import { scratchHeader } from '../../../../../server/overseer/guest/scratch-disk';
import { VM_SERVICE_PATH } from '../../../../../server/overseer/guest/vm-service';
import { batteryRecipes, batteryTreeDigest, BATTERY_LAUNCHER_SHA256, EXPECTED_PINNED, reviewedBatteryTree } from '../../../../host/overseer/guest/battery-admission';
import { BATTERY_BACKEND, BOOT_PLAN, batteryIdentity, batteryPacket, batteryProfile, batteryPrompt, measuredBoot, type BootMeta } from '../../../../host/overseer/guest/battery-boots';
import { batteryStubDigest } from '../../../../host/overseer/guest/battery-probe';
import { BATTERY_CUTOFF, completeRecords, HISTORICAL } from '../../../../host/overseer/guest/battery-receipt';
import { batteryReceiptFaults } from '../../../../host/overseer/guest/battery-receipt-check';
import { batteryRecords, buildRecord, scanRecord, type BootRun } from '../../../../host/overseer/guest/battery-records';
import { evidenceSources, expectedGuestCases } from '../../../../host/overseer/guest/evidence-sources';
import { expectedReaderInvocation } from '../../../../host/overseer/guest/image-boot-check';
import { tempDir } from '../../runner-world';
import { BATTERY_CASES, type BatteryCase, type Json } from '../../../../../server/overseer/guest/battery/cases';
import type { BatteryRecord } from '../../../../../server/overseer/guest/battery/row-results';

/** The observation that meets every expectation of a case: the first allowed value of each match. */
export function passingObservation(item: BatteryCase): Record<string, Json> {
    return Object.fromEntries(item.expect.map(entry => {
        const match = entry.match;
        return [entry.field, 'eq' in match ? match.eq : 'oneOf' in match ? match.oneOf[0] : match.atLeast];
    }));
}

export const passingRecords = (): BatteryRecord[] => BATTERY_CASES.map(item => ({ key: item.key, observed: passingObservation(item) }));

export const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
export const RUN_A = '0f1e2d3c-4b5a-4987-8a6b-5c4d3e2f1a0b', RUN_B = '1f1e2d3c-4b5a-4987-8a6b-5c4d3e2f1a0b';
export const service = { pid: 4321, uid: 505, start: 'Sun Nov 29 12:00:00 2026', executable: VM_SERVICE_PATH };
export const stubDigest = (provider: 'claude' | 'codex') => (provider === 'claude' ? 'c' : 'd').repeat(64);

export function boot(change: Partial<BootRun> = {}): BootRun {
    return {
        label: 'teardown', provider: 'codex', cases: ['teardown:deadline'], run: RUN_A, packetSha256: 'a'.repeat(64), prompt: 'battery:hang',
        outcome: { status: 'refused', cause: 'deadline', exit: { code: 71, signal: null }, signals: { attempted: [], sent: [] }, stream: 'eof', frame: 'truncated',
            service: { result: 'clean' } as never, baseline: { ok: true, identities: [] } as never, detail: null },
        payloadBytes: 0, verdict: null, facts: null, started: 0,
        observation: { running: true, lifecycle: { runningAt: 10, stopAt: null, exitAt: null, eofAt: null }, rawSerialBytes: 0, spawn: { scratch: { dev: 1, ino: 2 }, packet: { dev: 1, ino: 3 }, headerSha256: sha(scratchHeader(RUN_A)) },
            live: { at: 3000, ok: true, identities: [service], launcherAlive: true }, stopped: null, sends: [], afterTerm: null },
        ...change,
    };
}

export function acceptedBoot(change: Partial<BootRun> = {}): BootRun {
    const source = boot();
    const payloadBytes = 600;
    const rawSerialBytes = payloadBytes + Buffer.byteLength('overseer-guest-result 1 ' + RUN_A + ' 600 ' + '0'.repeat(64) + '\n\n');
    return boot({ outcome: { ...source.outcome, status: 'accepted', cause: null, exit: { code: 0, signal: null }, frame: 'ok' },
        observation: { ...source.observation, rawSerialBytes }, verdict: { ok: true, question: BATTERY_QUESTION }, payloadBytes, ...change });
}

export function reviewedRecipe(wrongDeadline = false) {
    const tree = [...batteryRecipes()].map(([name, bytes]) => {
        const data = wrongDeadline && name === 'codex.json' ? Buffer.from(Buffer.from(bytes).toString().replace('120', '119')) : bytes;
        return { type: 'file', path: 'etc/overseer/' + name, length: data.byteLength, sha256: sha(data) };
    });
    const batteryRecipe = JSON.stringify({ version: 1, tree }) + '\n';
    return { batteryRecipe, recipeSha256: sha(Buffer.from(batteryRecipe)) };
}

export function receiptWorld() {
    const work = tempDir(), repository = join(work, 'bound-sources');
    const guestTests = join(repository, 'tests/unit/overseer/guest/image');
    mkdirSync(guestTests, { recursive: true });
    for (const name of ['test_reader_init.py', 'test_reader_result.py', 'test_guest_ports.py'])
        writeFileSync(join(guestTests, name), `class Tests:\n    def test_synthetic(self):\n        pass\n`);
    const launcher = { path: join(work, 'launcher'), sha256: BATTERY_LAUNCHER_SHA256 };
    writeFileSync(launcher.path, 'synthetic launcher');
    const host = { build: '25A000', arch: 'arm64' as const }, published = join(work, 'artifacts');
    const artifacts = Object.fromEntries(ARTIFACT_ORDER.map(name => [name, { length: 1, sha256: sha(Buffer.from(name)) }])) as BuildReport['builds'][number]['artifacts'];
    const { batteryRecipe, recipeSha256 } = reviewedRecipe();
    const cases = expectedGuestCases(repository);
    const output = cases.map(name => name.split('.').at(-1) + ' (' + name + ') ... ok').join('\n') + '\n\nRan ' + cases.length + ' tests in 0.1s\n\nOK\n';
    const detail = { recipeSha256, artifacts: ARTIFACT_ORDER.map(name => ({ name, ...artifacts[name] })),
        part: { index: 0, length: 3, offset: 0, total: 3, sha256: '1'.repeat(64) },
        pythonTests: { exit: 0, ran: cases.length, passed: cases.length, failed: 0, errors: 0, skipped: 0, output, cases } };
    const part = buildReceipt(Buffer.from(JSON.stringify({ run: RUN_A, build: detail })), RUN_A, recipeSha256, 0);
    const build: BuildReport = { launcher, published, variant: { kind: 'battery', stubs: { claude: batteryStubDigest('claude'), codex: batteryStubDigest('codex') }, pinned: [...EXPECTED_PINNED] },
        batteryRecipe, recipeSha256, builder: { kernel: 'a', initrd: 'b', dataPack: 'c' }, builds: [1, 2].map(() => ({ receipts: [part], artifacts })),
        hostChecks: Object.fromEntries(HOST_CHECK_NAMES.map(name => [name, true])) as BuildReport['hostChecks'] };
    const tree = reviewedBatteryTree(build)!;
    const scan = { report: { entries: 10, bytesScanned: 90, coverage: true, hostSpecific: [], ownedCredentials: [], ownedPaths: [], storeEntries: [], vendorConstants: [] },
        treeEntries: tree.length, initrdEntries: 1, treeSha256: batteryTreeDigest(tree), recipeSha256, artifacts };
    const root = artifacts['root.squashfs'].sha256, rootHashes = [root, root, root];
    const boots: BootMeta[] = BOOT_PLAN.slice(0, 9).map(plan => {
        const prompt = batteryPrompt(plan, join(work, 'boots', 'host-sentinel.txt')), image = batteryPacket(prompt);
        const run = randomUUID();
        const selection = plan.label === 'reader' ? expectedReaderInvocation(plan.provider, Buffer.from(prompt)) : {};
        const state = acceptedBoot({ ...plan, prompt, run, facts: { ...selection,
            ...(plan.label === 'pristine-a' ? { write: 'ok', readBack: true, rootWrite: 'EROFS' } : {}),
            ...(plan.label === 'pristine-b' ? { sentinel: 'ENOENT', scratchControl: 'ok' } : {}) } });
        const { packetSha256: _packet, expectedInvocation: _argv, ...measured } = state;
        const identity = batteryIdentity(plan.provider, host, launcher, artifacts);
        return { ...measured, observation: { ...measured.observation, spawn: { ...measured.observation.spawn!, headerSha256: sha(scratchHeader(run)) } },
            backend: BATTERY_BACKEND, profile: batteryProfile(plan.provider), commandLine: identity.kernel.commandLine,
            identity, deadlineSeconds: plan.deadlineSeconds, packet: { sha256: image.sha256, size: image.bytes.length, members: image.entries }, seconds: 1, stderrTail: '' };
    });
    const records = completeRecords(batteryRecords({ build: buildRecord(build), scan: scanRecord(scan.report), boots: boots.map(measuredBoot), rootHashes, publishedRoot: root }), 'fixture stopped');
    const rows = rowResults(records), requirements = requirementResults(rows);
    const receipt = { version: 1, issue: 808, createdAt: new Date(BATTERY_CUTOFF + 1000).toISOString(), inputs: work, work, host, launcher,
        historical: { ...HISTORICAL, path: join(work, 'historical.json') }, sources: evidenceSources(repository), build,
        buildTiming: { started: BATTERY_CUTOFF - 1000, finished: BATTERY_CUTOFF - 1 },
        scan, boots, rootHashes, records, rows, requirements, tuf: [] };
    return { build, scan, work, host, launcher, receipt, check: (value: unknown, measure = () => BATTERY_LAUNCHER_SHA256) =>
        batteryReceiptFaults(value, repository, () => [], readFileSync, measure) };
}

export const deviceFacts = {
    virtio: { block: 3, console: 1, other: 0 }, virtioOther: [], blocks: [['packet', 'ro'], ['root', 'ro'], ['scratch', 'rw']],
    net: ['lo'], loFlags: 8, loUp: false, input: 0, sound: 0, usb: 0,
    connect: { '10.0.2.2:53': 'ENETUNREACH', '192.0.2.1:443': 'ENETUNREACH', '192.168.64.1:22': 'ENETUNREACH' },
    dnsFailed: true, shareMounts: 0, vsock: { dev: false, socket: 'EAFNOSUPPORT' },
};

export function readerFacts(provider: 'claude' | 'codex', invocation: ReturnType<typeof expectedReaderInvocation>) {
    return { ...invocation, status: { Uid: '1000 1000 1000 1000', Gid: '1000 1000 1000 1000', Groups: '', NoNewPrivs: '1', Seccomp: '2', Seccomp_filters: '12',
        ...Object.fromEntries(['CapAmb', 'CapBnd', 'CapEff', 'CapInh', 'CapPrm'].map(name => [name, '0'.repeat(16)])) },
        rlimits: Object.fromEntries(['NOFILE', 'NPROC', 'AS', 'FSIZE', 'CORE', 'STACK'].map(name => ['RLIMIT_' + name, [9_223_372_036_854_775_000, 9_223_372_036_854_775_000]])),
        provider: [], pinned: Object.fromEntries(EXPECTED_PINNED.filter(item => item.path.startsWith('opt/' + provider + '/'))
            .map(item => ['/' + item.path, { length: item.length, sha256: item.sha256 }])) };
}

