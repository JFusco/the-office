import { createHash } from 'node:crypto';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { ARTIFACT_ORDER, assembleArtifacts, buildReceipt, BuildReceiptError, PART_MAX_BYTES, partCount, pythonGatePassed } from '../../../../../server/overseer/guest/image/build-receipt';

import { BUILDER_FAILURE_MARKER, builderFailure, publishBuildArtifacts } from '../../../../../server/overseer/guest/image/build-image';
import { CODEX_EXECUTABLES } from '../../../../../server/overseer/guest/image/image-inputs';
import { VM_SERVICE_PATH } from '../../../../../server/overseer/guest/vm-service';
import { receiptFaults } from '../../../../host/overseer/guest/evidence-receipt-check';
import { evidenceSources, expectedGuestCases } from '../../../../host/overseer/guest/evidence-sources';
import { bootRowPassed, evidenceBootInputs, evidencePacket, expectedReaderInvocation, runEvidenceBoots, SCENARIOS, MIN_SCRATCH_BYTES } from '../../../../host/overseer/guest/image-boot-check';
import { evidenceStub } from '../../../../host/overseer/guest/image-build-check';
import { tempDir } from '../../runner-world';

const RUN = '0f1e2d3c-4b5a-4987-8a6b-5c4d3e2f1a0b', RECIPE = 'a'.repeat(64);
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const kernel = Buffer.alloc(1000, 1), initrd = Buffer.alloc(300, 2), root = Buffer.alloc(5000, 3);
const artifacts = [{ name: 'kernel.Image', length: kernel.length, sha256: sha(kernel) }, { name: 'initrd.cpio', length: initrd.length, sha256: sha(initrd) }, { name: 'root.squashfs', length: root.length, sha256: sha(root) }];
const whole = Buffer.concat([kernel, initrd, root]);

function payload(change: (build: any) => void = () => {}, extra: Record<string, unknown> = {}) {
    const build: any = { recipeSha256: RECIPE, artifacts: structuredClone(artifacts), part: { index: 0, offset: 0, length: whole.length, sha256: sha(whole), total: whole.length }, alpine: [] };
    change(build);
    return Buffer.from(JSON.stringify({ run: RUN, build, ...extra }));
}

test('a receipt for this run, recipe and part is read with its artifacts and slice', () => {
    const receipt = buildReceipt(payload(), RUN, RECIPE, 0);
    expect(receipt.artifacts.map(item => item.name)).toEqual(['kernel.Image', 'initrd.cpio', 'root.squashfs']);
    expect(receipt.part).toEqual({ index: 0, offset: 0, length: whole.length, sha256: sha(whole), total: whole.length });
    expect(receipt.detail.alpine).toEqual([]);
    expect(Object.isFrozen(receipt) && Object.isFrozen(receipt.part)).toBe(true);
});

test('another run, recipe, part, shape or slice is refused', () => {
    const refused = (bytes: Uint8Array, reason: RegExp, part = 0) => {
        expect(() => buildReceipt(bytes, RUN, RECIPE, part)).toThrow(BuildReceiptError);
        expect(() => buildReceipt(bytes, RUN, RECIPE, part)).toThrow(reason);
    };
    refused(Buffer.from([0xff]), /not UTF-8 JSON/);
    refused(Buffer.from('[1]'), /exactly \{run, build\}/);
    refused(payload(() => {}, { extra: 1 }), /exactly \{run, build\}/);
    refused(Buffer.from(JSON.stringify({ run: 'other', build: {} })), /another run/);
    refused(payload(build => { build.recipeSha256 = 'b'.repeat(64); }), /another recipe/);
    refused(payload(build => { build.artifacts.pop(); }), /three artifacts/);
    refused(payload(build => { build.artifacts.reverse(); }), /artifact 0 is not kernel.Image/);
    refused(payload(build => { build.artifacts[1].sha256 = 'X'; }), /initrd.cpio has no digest/);
    refused(payload(build => { build.artifacts[2].length = -1; }), /not a byte count/);
    refused(payload(), /part 0, not 1/, 1);
    refused(payload(build => { build.part.total += 1; }), /part total/);
    refused(payload(build => { build.part.length -= 1; }), /does not cover its slice/);
    refused(payload(build => { build.part.offset = 1; }), /does not cover its slice/);
    refused(payload(build => { build.part.sha256 = 'nope'; }), /part has no digest/);
});

test('parts are assembled only when contiguous, matching and reproducible, and each artifact matches', () => {
    const receipt = buildReceipt(payload(), RUN, RECIPE, 0);
    const built = assembleArtifacts([receipt], [whole]);
    expect([...built.keys()]).toEqual(['kernel.Image', 'initrd.cpio', 'root.squashfs']);
    expect(Buffer.from(built.get('root.squashfs')!).equals(root)).toBe(true);
    expect(() => assembleArtifacts([receipt], [Buffer.concat([kernel, initrd, Buffer.alloc(5000, 4)])])).toThrow(/part 0 does not match its receipt/);
    expect(() => assembleArtifacts([], [])).toThrow(/do not pair/);
    expect(() => assembleArtifacts([receipt, receipt], [whole, whole])).toThrow(/2 parts, not 1/);
    const lying = buildReceipt(payload(build => { build.artifacts[2].sha256 = 'c'.repeat(64); }), RUN, RECIPE, 0);
    expect(() => assembleArtifacts([lying], [whole])).toThrow(/root.squashfs does not match its digest/);
    expect([partCount(0), partCount(1), partCount(PART_MAX_BYTES), partCount(PART_MAX_BYTES + 1)]).toEqual([1, 1, 1, 2]);
});

const artifactBytes = new Map<string, Uint8Array>([['kernel.Image', kernel], ['initrd.cpio', initrd], ['root.squashfs', root]]);
const prepared = { kernel: sha(kernel), initrd: sha(initrd), pythonPassed: true };
const comparisons = [
    'kernel.Image reproducible', 'initrd.cpio reproducible', 'root.squashfs reproducible',
    'kernel.Image equals the host unwrap', 'initrd.cpio equals the host writer', 'guest Python gate',
];

test('all build comparisons must pass before the three verified files appear together at mode 0600', () => {
    const out = tempDir(), destination = join(out, 'artifacts');
    const result = publishBuildArtifacts(artifactBytes, artifactBytes, prepared, out, (path, data, options) => {
        expect(existsSync(destination)).toBe(false);
        writeFileSync(path, data, options);
    });
    expect(result.hostChecks).toEqual(Object.fromEntries(comparisons.map(name => [name, true])));
    expect(result.published).toBe(destination);
    expect(readdirSync(out)).toEqual(['artifacts']);
    expect(readdirSync(destination).sort()).toEqual([...ARTIFACT_ORDER].sort());
    for (const [name, bytes] of artifactBytes) {
        const path = join(destination, name);
        expect(statSync(path).mode & 0o777).toBe(0o600);
        expect(readFileSync(path)).toEqual(bytes);
    }
});

test('each comparison on its own can deny publication', () => {
    const out = tempDir();
    for (const [index, comparison] of comparisons.entries()) {
        const b = new Map(artifactBytes), expected = { ...prepared };
        if (index < 3) b.set(ARTIFACT_ORDER[index], Buffer.from('different bytes'));
        if (index === 3) expected.kernel = RECIPE;
        if (index === 4) expected.initrd = RECIPE;
        if (index === 5) expected.pythonPassed = false;
        expect(publishBuildArtifacts(artifactBytes, b, expected, out)).toEqual({
            hostChecks: Object.fromEntries(comparisons.map(name => [name, name !== comparison])),
            published: '',
        });
        expect(readdirSync(out)).toEqual([]);
    }
});

test.each([2, 3])('write failure on artifact %i leaves no final directory or staging', failOn => {
    const out = tempDir();
    let writes = 0;
    expect(() => publishBuildArtifacts(artifactBytes, artifactBytes, prepared, out, (path, data, options) => {
        if (++writes === failOn) throw new Error('injected write failure');
        writeFileSync(path, data, options);
    })).toThrow('injected write failure');
    expect(writes).toBe(failOn);
    expect(readdirSync(out)).toEqual([]);
});

test('the builder failure record must have its marker and returns trimmed diagnostics', () => {
    const path = join(tempDir(), 'scratch');
    for (const [contents, expected] of [
        ['unmarked diagnostic', ''],
        [BUILDER_FAILURE_MARKER + '  tardy part  \n\0\0', '\nthe builder reported:\ntardy part'],
    ]) {
        writeFileSync(path, Buffer.concat([Buffer.alloc(512), Buffer.from(contents)]));
        const fd = openSync(path, 'r');
        try { expect(builderFailure(fd)).toBe(expected); } finally { closeSync(fd); }
    }
});

const guestCases = ['test_guest_ports.Port.test_expected', 'test_reader_init.Port.test_expected', 'test_reader_result.Port.test_expected'];
const pythonResult = {
    exit: 0, cases: guestCases, ran: guestCases.length, passed: guestCases.length, failed: 0, errors: 0, skipped: 0,
    output: guestCases.map(name => 'test_expected (' + name + ') ... ok').join('\n') + '\n\n----------------------------------------------------------------------\nRan 3 tests in 0.003s\n\nOK\n',
};

test('the Python gate requires named passes, successful exit, exact counts and zero skips', () => {
    expect(pythonGatePassed(pythonResult, guestCases)).toBe(true);
    for (const change of [{ exit: 1 }, { ran: 2 }, { passed: 2 }, { skipped: 1 }, { failed: 1 }, { errors: 1 },
        { cases: guestCases.slice(1) }, { output: pythonResult.output.replace('OK', 'OK (skipped=1)') },
        { output: pythonResult.output.replace(guestCases[0], 'test_guest_ports.Port.test_another') }]) {
        expect(pythonGatePassed({ ...pythonResult, ...change }, guestCases)).toBe(false);
    }
    expect(pythonGatePassed({}, guestCases)).toBe(false);
});

function buildFixture(published: string, launcher: { path: string; sha256: string }) {
    const part = buildReceipt(payload(build => { build.pythonTests = pythonResult; }), RUN, RECIPE, 0);
    return {
        published, launcher, recipeSha256: RECIPE,
        variant: { kind: 'evidence', stubs: { claude: sha(evidenceStub('claude')), codex: sha(evidenceStub('codex')) } },
        hostChecks: Object.fromEntries(comparisons.map(name => [name, true])),
        builds: Array.from({ length: 2 }, () => ({
            artifacts: Object.fromEntries(artifacts.map(({ name, length, sha256 }) => [name, { length, sha256 }])),
            receipts: [structuredClone(part)],
        })),
    };
}

function bootFixture(scenario: typeof SCENARIOS[number]) {
    const packet = evidencePacket(scenario);
    const prompt = Buffer.from(scenario.packet === 'largest' ? scenario.prompt.padEnd(512) : scenario.prompt);
    const accepted = scenario.expect.verdict === true, deadline = scenario.expect.cause === 'deadline';
    const payloadBytes = accepted ? 500 : 0;
    const fields = ['CapInh', 'CapPrm', 'CapEff', 'CapBnd', 'CapAmb'].map(name => [name, '0000000000000000']);
    const stubFacts = accepted ? {
        ...expectedReaderInvocation(scenario.provider, prompt),
        status: { ...Object.fromEntries(fields), Uid: '1000 1000 1000 1000', Gid: '1000 1000 1000 1000', Groups: '', NoNewPrivs: '1' },
        namespace: { uidMap: ['0', '1000', '1'], gidMap: ['0', '1000', '1'], before: 'reader', child: 'overseer-reader-probe', after: 'reader' },
        devices: {
            descriptors: { '0': '/run/r/snapshot/prompt.txt', '1': 'pipe:[123]', '2': '/dev/null' }, inherited: [] as string[],
            access: Object.fromEntries(['verdict', 'root', 'packet', 'scratch'].map(role => [role, { read: false, write: false }])),
        },
        bwrapSha256: CODEX_EXECUTABLES.bwrap.sha256, members: packet.entries.map(member => ({ ...member })),
        availableBytes: MIN_SCRATCH_BYTES,
    } : null;
    return {
        case: scenario.name, ok: true, status: scenario.expect.status, frame: scenario.expect.frame, cause: scenario.expect.cause ?? null,
        stream: 'eof' as const, exit: { code: deadline ? 71 : 0, signal: null }, signals: { attempted: [], sent: [] },
        running: true, service: 'clean', runningService: deadline ? { pid: 321, uid: process.getuid!(), start: 'Sun Nov 29 07:00:00 2026', executable: VM_SERVICE_PATH } : null,
        verdict: accepted ? 'ok' : null, stubFacts, packetBytes: packet.bytes.length, packetMembers: packet.entries,
        rawSerialBytes: accepted ? 500 + Buffer.byteLength('overseer-guest-result 1 ' + RUN + ' 500 ' + RECIPE + '\n\n') : 0, payloadBytes,
        scratchAvailableBytes: stubFacts?.availableBytes ?? null, seconds: 21,
    };
}

test('boot preflight refuses mismatched or incomplete provenance before any reader launch', async () => {
    const built = tempDir(), published = join(built, 'artifacts'), reportPath = join(built, 'build-report.json');
    const launcher = { path: join(built, 'launcher'), sha256: RECIPE };
    mkdirSync(published);
    for (const [name, bytes] of artifactBytes) writeFileSync(join(published, name), bytes);
    const report = buildFixture(published, launcher);
    const record = (data: unknown) => writeFileSync(reportPath, JSON.stringify(data));
    const launch = async () => { throw new Error('unexpected launch'); };
    const run = () => runEvidenceBoots(built, launcher, join(built, 'work'), launch);
    await expect(run()).rejects.toThrow(/build-report\.json/);
    record(report);
    expect(evidenceBootInputs(built, launcher).artifacts).toEqual(report.builds[0].artifacts);
    record({ ...report, variant: { kind: 'production' } });
    await expect(run()).rejects.toThrow(/reviewed evidence variant/);
    record({ ...report, published: '' });
    await expect(run()).rejects.toThrow(/reviewed evidence variant/);
    record({ ...report, variant: { ...report.variant, stubs: { ...report.variant.stubs, codex: RECIPE } } });
    await expect(run()).rejects.toThrow(/reviewed evidence variant/);
    record({ ...report, launcher: { ...launcher, path: launcher.path + '-alternate' } });
    await expect(run()).rejects.toThrow(/reviewed evidence variant/);
    record(report);
    writeFileSync(join(published, 'initrd.cpio'), Buffer.alloc(initrd.length, 9));
    await expect(run()).rejects.toThrow(/published artifact changed/);
});

function receiptFixture() {
    const repository = tempDir(), path = join(repository, 'launcher');
    writeFileSync(path, 'synthetic launcher bytes', { mode: 0o600 });
    const launcher = { path, sha256: sha(readFileSync(path)) };
    const suites = join(repository, 'tests/unit/overseer/guest/image');
    mkdirSync(suites, { recursive: true });
    for (const name of ['test_guest_ports.py', 'test_reader_init.py', 'test_reader_result.py'])
        writeFileSync(join(suites, name), 'class Port(unittest.TestCase):\n    def test_expected(self): pass\n');
    expect(expectedGuestCases(repository)).toEqual(guestCases);
    const build = buildFixture(join(repository, 'artifacts'), launcher);
    const boot = { launcher, failures: 0, artifacts: structuredClone(build.builds[0].artifacts), report: SCENARIOS.map(bootFixture) };
    const receipt = {
        version: 1, issue: 803, inputs: repository, sources: evidenceSources(repository), launcher,
        build: { exit: 0, signal: null, report: build }, boot: { exit: 0, signal: null, report: boot }, tuf: [],
    };
    return { receipt, repository, check: () => receiptFaults(receipt, repository, () => []) };
}

test('generated files preserve the source binding while edits and added sources invalidate it', () => {
    const { receipt, repository, check } = receiptFixture();
    expect(check()).toEqual([]);
    const image = join(repository, 'server/overseer/guest/image');
    mkdirSync(join(image, '__pycache__'), { recursive: true });
    writeFileSync(join(image, '__pycache__/reader_init.cpython-314.pyc'), 'cache');
    writeFileSync(join(image, '__pycache__/cache-marker'), 'cache metadata');
    writeFileSync(join(image, 'reader_init.pyc'), 'legacy cache');
    writeFileSync(join(repository, 'tests/.DS_Store'), 'Finder metadata');
    expect(evidenceSources(repository)).toEqual(receipt.sources);
    expect(check()).toEqual([]);
    const changes = ['server/overseer/guest/image/helper.ts', 'server/overseer/guest/image/helper.py', 'tests/host/overseer/guest/stubs/claude', 'package.json'];
    for (const name of changes) {
        const path = join(repository, name);
        mkdirSync(join(path, '..'), { recursive: true });
        writeFileSync(path, 'new source');
        expect(check()[0]).toContain('the receipt is stale');
        receipt.sources = evidenceSources(repository);
        writeFileSync(path, 'edited source');
        expect(check()[0]).toContain('the receipt is stale');
        receipt.sources = evidenceSources(repository);
    }
    expect(check()).toEqual([]);
});

test('the receipt requires a complete report from each of the two builds', () => {
    const { receipt, check } = receiptFixture();
    expect(check()).toEqual([]);
    const report = receipt.build.report;
    const complete = structuredClone(report);
    for (const name of comparisons) {
        delete report.hostChecks[name];
        expect(check()).toContain('a required build host comparison is missing or failed');
        report.hostChecks[name] = true;
    }
    for (const i of [0, 1]) {
        for (const name of ARTIFACT_ORDER) {
            delete report.builds[i].artifacts[name];
            expect(check()).toContain('the two builds lack identical complete artifact measurements');
            report.builds[i] = structuredClone(complete.builds[i]);
        }
        report.builds[i].receipts = [];
        expect(check()).toContain('build ' + i + ' does not contain every expected part receipt');
        report.builds[i] = structuredClone(complete.builds[i]);
        for (const evidence of [undefined, { ...pythonResult, skipped: 1 }, { ...pythonResult, exit: 1 }, { ...pythonResult, cases: [] }]) {
            report.builds[i].receipts[0].detail.pythonTests = evidence;
            expect(check()).toContain('build ' + i + ' part 0 did not pass all required guest Python cases');
        }
        report.builds[i] = structuredClone(complete.builds[i]);
        report.builds[i].receipts[0] = { ...report.builds[i].receipts[0], part: { ...report.builds[i].receipts[0].part, index: 1 } };
        expect(check()).toContain('build ' + i + ' part 0 does not bind the expected recipe and artifact slice');
        report.builds[i] = structuredClone(complete.builds[i]);
    }
    receipt.boot.report.artifacts['kernel.Image'].sha256 = RECIPE;
    expect(check()).toContain('the boots did not run the published artifacts');
});

test('the receipt binds both report launchers by physical path and SHA-256', () => {
    const { receipt, repository, check } = receiptFixture();
    const alternate = join(repository, 'alternate');
    writeFileSync(alternate, readFileSync(receipt.launcher.path));
    for (const [stage, complaint] of [['build', 'the build'], ['boot', 'the boots']] as const) {
        for (const identity of [undefined, { ...receipt.launcher, path: alternate }, { ...receipt.launcher, sha256: RECIPE }]) {
            Object.assign(receipt[stage].report, { launcher: identity });
            expect(check()).toContain(complaint + ' did not use the published launcher identity');
        }
        receipt[stage].report.launcher = receipt.launcher;
    }
    writeFileSync(receipt.launcher.path, 'changed');
    expect(check()).toContain('the published launcher is no longer the measured one');
});

test('the receipt associates each packet bound with a successful named row and all three extracted members', () => {
    const { receipt, check } = receiptFixture();
    const rows = receipt.boot.report.report;
    expect(check()).toEqual([]);
    rows.push({ ...rows[0], case: 'additional validated case' });
    expect(check()).toEqual([]);
    for (const [name, bytes] of [['claude smallest packet', 2560], ['claude largest packet', 67_108_864]] as const) {
        const index = rows.findIndex(row => row.case === name), row = rows[index], before = structuredClone(row);
        const refuses = rows.find(item => item.status === 'refused')!;
        const missing = 'the boot report lacks the required evidence for "' + name + '"';
        expect(row.packetBytes).toBe(bytes);
        rows[index] = { ...rows[0] };
        expect(check()).toContain(missing);
        rows[index] = { ...refuses, case: name, packetBytes: bytes };
        expect(check()).toContain(missing);
        rows[index] = row;
        row.packetBytes++;
        refuses.packetBytes = bytes;
        expect(check()).toContain(missing);
        row.packetBytes = bytes;
        row.stubFacts!.members.pop();
        expect(check()).toContain(missing);
        for (const change of [{ sha256: RECIPE }, { name: 'unexpected.json' }, { size: -1 }]) {
            rows[index] = structuredClone(before);
            Object.assign(rows[index].stubFacts!.members[0], change);
            expect(check()).toContain(missing);
        }
        rows[index] = before;
    }
    const largest = rows.find(row => row.case === 'claude largest packet')!;
    for (const value of [null, NaN, MIN_SCRATCH_BYTES - 1, MIN_SCRATCH_BYTES + 0.5]) {
        Object.assign(largest, { scratchAvailableBytes: value });
        Object.assign(largest.stubFacts!, { availableBytes: value });
        expect(check()).toContain('the boot report lacks the required evidence for "claude largest packet"');
    }
});

test('successful rows require measured reader restrictions and exact invocation', () => {
    for (const scenario of SCENARIOS.slice(0, 2)) {
        const row = bootFixture(scenario);
        expect(bootRowPassed(row, scenario)).toBe(true);
        const valid = row.stubFacts!;
        for (const patch of [
            { status: { ...valid.status, Uid: '0 0 0 0' } }, { status: { ...valid.status, CapBnd: '0000000000000001' } },
            { status: { ...valid.status, NoNewPrivs: '0' } },
            { namespace: { ...valid.namespace, uidMap: ['0', '0', '1'] } }, { namespace: { ...valid.namespace, gidMap: [] } },
            { namespace: { ...valid.namespace, child: valid.namespace.before } }, { namespace: { ...valid.namespace, after: 'changed' } },
            { devices: { ...valid.devices, inherited: ['7'] } },
            { devices: { ...valid.devices, access: { ...valid.devices.access, verdict: { read: false, write: true } } } },
            { devices: { ...valid.devices, access: { ...valid.devices.access, scratch: undefined } } },
            { argvSha256: undefined }, { envSha256: RECIPE }, { cwd: '/tmp' }, { stdinSha256: RECIPE },
        ]) {
            expect(bootRowPassed({ ...row, stubFacts: { ...valid, ...patch } } as typeof row, scenario)).toBe(false);
        }
        if (scenario.provider === 'codex')
            expect(bootRowPassed({ ...row, stubFacts: { ...valid, bwrapSha256: RECIPE } }, scenario)).toBe(false);
    }
});

test('refusal rows require Running, clean EOF and serial silence, and the outer deadline requires service identity', () => {
    for (const scenario of SCENARIOS.filter(scenario => scenario.expect.status === 'refused')) {
        const row = bootFixture(scenario);
        expect(bootRowPassed(row, scenario)).toBe(true);
        expect(bootRowPassed({ ...row, running: false }, scenario)).toBe(false);
        expect(bootRowPassed({ ...row, stream: 'not-drained' }, scenario)).toBe(false);
        expect(bootRowPassed({ ...row, rawSerialBytes: 1 }, scenario)).toBe(false);
        expect(bootRowPassed({ ...row, exit: { code: 65, signal: null } }, scenario)).toBe(false);
        if (scenario.expect.cause === 'deadline') {
            expect(bootRowPassed({ ...row, runningService: null }, scenario)).toBe(false);
            expect(bootRowPassed({ ...row, signals: { attempted: ['SIGTERM'], sent: ['SIGTERM'] } }, scenario)).toBe(false);
            expect(bootRowPassed({ ...row, service: 'unknown' }, scenario)).toBe(false);
        } else if (scenario.prompt === 'scenario:inner-timeout') {
            expect(bootRowPassed({ ...row, seconds: 1 }, scenario)).toBe(false);
        }
    }
});
