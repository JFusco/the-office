// Host boot evidence for #803. Run on the designated Mac after the evidence build:
//   node --import tsx tests/host/overseer/guest/image-boot-check.ts <build dir> <published launcher path> <published launcher SHA-256> <new work dir>
import { execFileSync, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { guestVerdict } from '../../../../server/overseer/guest/guest-verdict';
import { hostComparisonsPassed, publishedLauncher, sameLauncher, type BuildReport, type PublishedLauncher } from '../../../../server/overseer/guest/image/build-image';
import { ARTIFACT_ORDER, artifactMeasurements, sameArtifacts } from '../../../../server/overseer/guest/image/build-receipt';
import { CODEX_EXECUTABLES } from '../../../../server/overseer/guest/image/image-inputs';
import { sha256 } from '../../../../server/overseer/guest/image/package-files';
import { readerRecipes } from '../../../../server/overseer/guest/image/reader-recipes';
import { runGuestLauncher, type LaunchOutcome, type LauncherSpawn } from '../../../../server/overseer/guest/launcher-run';
import { writePacketImage } from '../../../../server/overseer/guest/packet-file';
import { packetImage, packetImageSize, PACKET_ENTRY_NAMES, PACKET_LIMITS, type PacketMember } from '../../../../server/overseer/guest/packet-image';
import { createServiceObserver, VM_SERVICE_PATH, type ServiceIdentity } from '../../../../server/overseer/guest/vm-service';
import { createRunDirectories } from '../../../../server/overseer/run-directories';
import { validateRunnerRoot } from '../../../../server/overseer/runner-root';
import { EVIDENCE_CHOICE, evidenceStub } from './image-build-check';

type Provider = 'claude' | 'codex';
type Expect = { status: LaunchOutcome['status']; frame: LaunchOutcome['frame']; cause?: LaunchOutcome['cause']; verdict?: boolean };
interface Scenario { name: string; provider: Provider; prompt: string; deadlineSeconds: number; expect: Expect; packet?: 'smallest' | 'largest' }

export const SCENARIOS: readonly Scenario[] = [
    { name: 'claude success', provider: 'claude', prompt: 'scenario:success', deadlineSeconds: 120, expect: { status: 'accepted', frame: 'ok', verdict: true } },
    { name: 'codex success', provider: 'codex', prompt: 'scenario:success', deadlineSeconds: 120, expect: { status: 'accepted', frame: 'ok', verdict: true } },
    { name: 'claude descendant left running', provider: 'claude', prompt: 'scenario:descendant', deadlineSeconds: 120, expect: { status: 'accepted', frame: 'ok', verdict: true } },
    { name: 'codex nonzero exit', provider: 'codex', prompt: 'scenario:nonzero', deadlineSeconds: 120, expect: { status: 'refused', frame: 'truncated', cause: 'frame' } },
    { name: 'claude inner timeout', provider: 'claude', prompt: 'scenario:inner-timeout', deadlineSeconds: 120, expect: { status: 'refused', frame: 'truncated', cause: 'frame' } },
    { name: 'codex host deadline on a hang', provider: 'codex', prompt: 'scenario:hang', deadlineSeconds: 12, expect: { status: 'refused', frame: 'truncated', cause: 'deadline' } },
    { name: 'claude largest packet', provider: 'claude', prompt: 'scenario:success', deadlineSeconds: 180, expect: { status: 'accepted', frame: 'ok', verdict: true }, packet: 'largest' },
    { name: 'claude smallest packet', provider: 'claude', prompt: '', deadlineSeconds: 120, expect: { status: 'accepted', frame: 'ok', verdict: true }, packet: 'smallest' },
];

const STUBS = ['claude', 'codex'] as const;
export const MIN_SCRATCH_BYTES = 10 * 1024 * 1024;
const DISK_SLOTS = ['verdict', 'root', 'packet', 'scratch'] as const;
const HOME = '/run/r/home';
const capabilities = ['CapInh', 'CapPrm', 'CapEff', 'CapBnd', 'CapAmb'];
const choices = readerRecipes({ claude: EVIDENCE_CHOICE, codex: EVIDENCE_CHOICE });
const digestFields = (fields: readonly string[]) => sha256(Buffer.from(fields.map(item => item + '\0').join('')));

export function expectedReaderInvocation(provider: Provider, prompt: Uint8Array) {
    return {
        argvSha256: digestFields(choices.selections[provider].argv),
        envSha256: digestFields([
            'PATH=/usr/bin:/bin:/usr/sbin:/sbin', 'LANG=en_US.UTF-8', 'LC_ALL=en_US.UTF-8', 'HOME=/run/r/home', 'TMPDIR=/run/r/tmp',
            (provider === 'claude' ? 'CLAUDE_CONFIG_DIR' : 'CODEX_HOME') + '=/run/r/provider',
            'OFFICE_DATA_ROOT=/run/r/office-data', 'OFFICE_NO_POLL=1',
        ].sort()),
        cwd: HOME, stdinSha256: sha256(prompt),
    };
}

interface StubFacts {
    status?: Record<string, string>;
    namespace?: { uidMap?: string[]; gidMap?: string[]; before?: string; child?: string; after?: string } | null;
    devices?: {
        access?: Record<string, { read?: boolean; write?: boolean }>;
        descriptors?: Record<string, string>;
        inherited?: string[];
    };
    argvSha256?: string;
    envSha256?: string;
    cwd?: string;
    stdinSha256?: string;
    members?: PacketMember[];
    availableBytes?: number;
    bwrapSha256?: string;
}

function validReaderFacts(facts: StubFacts | null, provider: Provider, prompt: Uint8Array): boolean {
    const { status, namespace, devices } = facts ?? {};
    if (!status || status.Uid !== '1000 1000 1000 1000' || status.Gid !== '1000 1000 1000 1000' || status.Groups !== '' ||
        status.NoNewPrivs !== '1' || !capabilities.every(name => status[name] === '0000000000000000')) return false;
    const mapping = JSON.stringify(['0', '1000', '1']);
    const hostname = namespace?.before === 'overseer-reader-probe' ? 'overseer-reader-probe-alt' : 'overseer-reader-probe';
    if (!namespace?.before || namespace.after !== namespace.before || namespace.child !== hostname ||
        JSON.stringify(namespace.uidMap) !== mapping || JSON.stringify(namespace.gidMap) !== mapping) return false;
    const descriptors = devices?.descriptors;
    if (!descriptors || descriptors['0'] !== '/run/r/snapshot/prompt.txt' ||
        typeof descriptors['1'] !== 'string' || !/^pipe:\[\d+\]$/.test(descriptors['1']) || descriptors['2'] !== '/dev/null' ||
        !Array.isArray(devices.inherited) || devices.inherited.length !== 0 ||
        Object.values(descriptors).some(path => typeof path !== 'string' || /^\/dev\/(?:hvc0|vd[a-z]+)(?:$| )/.test(path)) ||
        !DISK_SLOTS.every(role => devices.access?.[role]?.read === false && devices.access?.[role]?.write === false)) return false;
    return Object.entries(expectedReaderInvocation(provider, prompt)).every(([key, expected]) => facts?.[key as keyof StubFacts] === expected) &&
        (provider !== 'codex' || facts?.bwrapSha256 === CODEX_EXECUTABLES.bwrap.sha256);
}

function scenarioPrompt(scenario: Scenario): Buffer {
    return Buffer.from(scenario.packet === 'largest' ? scenario.prompt.padEnd(512) : scenario.prompt);
}

export function evidencePacket(scenario: Scenario) {
    const prompt = scenarioPrompt(scenario);
    const { entryMaxBytes } = PACKET_LIMITS;
    const [evidence, schema] = scenario.packet === 'largest' ? [Buffer.alloc(entryMaxBytes, 0x20), Buffer.alloc(entryMaxBytes - 3072, 0x20)]
        : scenario.packet === 'smallest' ? [Buffer.alloc(0), Buffer.alloc(0)] : [Buffer.from('{"synthetic":true}'), Buffer.from('{}')];
    return packetImage([{ name: 'evidence.json', bytes: evidence }, { name: 'provider-schema.json', bytes: schema }, { name: 'prompt.txt', bytes: prompt }]);
}

function extractedPacketMatches(row: BootRow, bound: NonNullable<Scenario['packet']>): boolean {
    const expectedBytes = bound === 'smallest' ? 2560 : PACKET_LIMITS.imageMaxBytes;
    const guest = row.stubFacts?.members, host = row.packetMembers;
    if (row.packetBytes !== expectedBytes || !Array.isArray(guest) || !Array.isArray(host) ||
        guest.length !== PACKET_ENTRY_NAMES.length || host.length !== PACKET_ENTRY_NAMES.length) return false;
    return PACKET_ENTRY_NAMES.every((name, i) => {
        const expected = host[i], observed = guest.find(member => member?.name === name);
        return expected?.name === name && Number.isSafeInteger(expected.size) && expected.size >= 0 && expected.size <= PACKET_LIMITS.entryMaxBytes &&
            typeof expected.sha256 === 'string' && /^[a-f0-9]{64}$/.test(expected.sha256) &&
            observed?.size === expected.size && observed?.sha256 === expected.sha256;
    }) && packetImageSize(host.map(item => item.size)) === expectedBytes;
}

const sameService = (a: ServiceIdentity, b: ServiceIdentity) => a.pid === b.pid && a.uid === b.uid && a.start === b.start && a.executable === b.executable;

export interface BootRow {
    case: string;
    status: LaunchOutcome['status'];
    cause: LaunchOutcome['cause'];
    exit: LaunchOutcome['exit'];
    stream: LaunchOutcome['stream'];
    frame: LaunchOutcome['frame'];
    signals: LaunchOutcome['signals'];
    service: string | null;
    running: boolean;
    seconds: number;
    runningService: ServiceIdentity | null;
    verdict: string | null;
    stubFacts: StubFacts | null;
    packetBytes: number;
    packetMembers: readonly PacketMember[];
    rawSerialBytes: number;
    payloadBytes: number;
    scratchAvailableBytes: number | null;
}

export function bootRowPassed(row: BootRow, scenario: Scenario): boolean {
    if (row.running !== true || row.status !== scenario.expect.status || row.frame !== scenario.expect.frame ||
        row.cause !== (scenario.expect.cause ?? null) || row.service !== 'clean' || row.stream !== 'eof' ||
        row.signals?.attempted?.length !== 0 || row.signals?.sent?.length !== 0 ||
        typeof row.exit !== 'object' || row.exit?.signal !== null ||
        row.exit.code !== (scenario.expect.cause === 'deadline' ? 71 : 0)) return false;
    if (!scenario.expect.verdict) {
        if (row.rawSerialBytes !== 0 || row.payloadBytes !== 0 || row.verdict !== null) return false;
        if (scenario.expect.cause !== 'deadline') return scenario.prompt !== 'scenario:inner-timeout' ||
            (Number.isFinite(row.seconds) && row.seconds >= EVIDENCE_CHOICE.deadlineSeconds);
        const running = row.runningService;
        return running?.executable === VM_SERVICE_PATH && Number.isSafeInteger(running.pid) && running.pid > 0 &&
            running.uid === process.getuid?.() && typeof running.start === 'string' && running.start.length > 0;
    }
    const overhead = Buffer.byteLength('overseer-guest-result 1 ' + '0'.repeat(36) + ' ' + row.payloadBytes + ' ' + '0'.repeat(64) + '\n\n');
    if (row.verdict !== 'ok' || !Number.isSafeInteger(row.payloadBytes) || row.payloadBytes <= 0 ||
        row.rawSerialBytes !== overhead + row.payloadBytes || !validReaderFacts(row.stubFacts, scenario.provider, scenarioPrompt(scenario))) return false;
    if (scenario.packet && !extractedPacketMatches(row, scenario.packet)) return false;
    return scenario.packet !== 'largest' || (Number.isSafeInteger(row.scratchAvailableBytes) &&
        row.scratchAvailableBytes === row.stubFacts?.availableBytes && row.scratchAvailableBytes! >= MIN_SCRATCH_BYTES);
}

export function reviewedStubDigests(variant: BuildReport['variant'] | undefined): boolean {
    return variant?.kind === 'evidence' && STUBS.every(provider => variant.stubs?.[provider] === sha256(evidenceStub(provider)));
}

export function evidenceBootInputs(built: string, launcher: PublishedLauncher) {
    const folder = realpathSync(built), published = join(folder, 'artifacts');
    const report: Partial<BuildReport> = JSON.parse(readFileSync(join(folder, 'build-report.json'), 'utf8'));
    if (report?.published !== published || !reviewedStubDigests(report.variant) ||
        !hostComparisonsPassed(report.hostChecks) || !sameLauncher(report.launcher, launcher))
        throw new Error('the build did not publish the reviewed evidence variant with this launcher');
    const first = artifactMeasurements(report.builds?.[0]?.artifacts), second = artifactMeasurements(report.builds?.[1]?.artifacts);
    if (report.builds?.length !== 2 || !first || !second || !sameArtifacts(first, second))
        throw new Error('the evidence build is missing identical artifact measurements');
    for (const name of ARTIFACT_ORDER) {
        const path = join(published, name);
        if (realpathSync(path) !== path) throw new Error('the published artifact path changed: ' + name);
        const bytes = readFileSync(path), expected = first[name];
        if (bytes.length !== expected.length || sha256(bytes) !== expected.sha256) throw new Error('the published artifact changed: ' + name);
    }
    return { boot: { kernel: join(published, 'kernel.Image'), initrd: join(published, 'initrd.cpio'), root: join(published, 'root.squashfs') }, artifacts: first };
}

/** Capture Running directly from the launcher's diagnostics and sample the service while it is live. */
function observeLaunch(scenario: Scenario, started: number) {
    const deadline = started + scenario.deadlineSeconds * 1000;
    let running = false, rawSerialBytes = 0, pending: Promise<readonly ServiceIdentity[]> | undefined;
    const observe: LauncherSpawn = (command, args, options) => {
        const child = spawn(command, [...args], options);
        let trailing = '';
        child.stdout?.on('data', (chunk: Buffer) => { rawSerialBytes += chunk.length; });
        child.stderr?.on('data', (chunk: Buffer) => {
            const lines = (trailing + chunk.toString('utf8')).split('\n');
            trailing = lines.pop()!.slice(-4096);
            for (const line of lines) {
                if (running || performance.now() >= deadline) break;
                let event;
                try { event = JSON.parse(line); } catch { continue; }
                if (event?.event !== 'started' || event.state !== 'running') continue;
                running = true;
                if (scenario.expect.cause !== 'deadline') continue;
                const budget = Math.min(3000, deadline - performance.now());
                pending = createServiceObserver({}).baseline(budget).then(sample =>
                    sample.ok && performance.now() < deadline && child.exitCode === null && child.signalCode === null ? sample.identities : [],
                () => []);
            }
        });
        return child;
    };
    return { spawn: observe, async evidence(outcome: LaunchOutcome) {
        const baseline = outcome.baseline;
        const live = baseline?.ok ? (await pending ?? []).filter(item => !baseline.identities.some(old => sameService(old, item))) : [];
        // A clean controlled post-exit observation contains no identity absent from this baseline.
        const runningService = live.length === 1 && outcome.service?.result === 'clean' ? live[0] : null;
        return { running, rawSerialBytes, runningService };
    } };
}

export async function runEvidenceBoots(built: string, launcher: PublishedLauncher, work: string, launch = runGuestLauncher) {
    const { boot, artifacts } = evidenceBootInputs(built, launcher);
    const hostBuild = execFileSync('/usr/bin/sw_vers', ['-buildVersion'], { encoding: 'utf8' }).trim();
    mkdirSync(resolve(work), { mode: 0o700 });
    const base = realpathSync(resolve(work));
    const report = [];
    for (const scenario of SCENARIOS) {
        const paths = validateRunnerRoot(join(base, 'runner-' + report.length), {});
        const run = createRunDirectories(paths, randomUUID());
        const image = evidencePacket(scenario);
        const packet = writePacketImage(paths, run, image);
        const identity = {
            host: { os: { build: hostBuild, arch: 'arm64' } },
            launcher,
            kernel: { sha256: artifacts['kernel.Image'].sha256, commandLine: 'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.reader=' + scenario.provider },
            initrd: { sha256: artifacts['initrd.cpio'].sha256 },
            root: { sha256: artifacts['root.squashfs'].sha256, readOnly: true },
            resources: { cpus: 1, memoryMiB: 512 },
            devices: [{ role: 'packet', kind: 'block', readOnly: true }, { role: 'scratch', kind: 'block', readOnly: false }, { role: 'verdict', kind: 'serial', hostInput: false }],
        };
        const started = performance.now(), probe = observeLaunch(scenario, started);
        const outcome = await launch({ paths, run, identity, boot, packet, deadlineSeconds: scenario.deadlineSeconds, spawn: probe.spawn });
        const verdict = outcome.payload ? guestVerdict(outcome.payload, run.id) : null;
        let stubFacts: StubFacts | null = null;
        if (verdict?.ok) {
            try { stubFacts = JSON.parse(verdict.verdict.causalExplanation); } catch { /* missing probe fails the row */ }
        }
        const observation = await probe.evidence(outcome);
        const row: BootRow = {
            case: scenario.name, packetBytes: packet.size, packetMembers: image.entries,
            status: outcome.status, cause: outcome.cause, exit: outcome.exit, stream: outcome.stream, frame: outcome.frame,
            signals: outcome.signals, service: outcome.service?.result ?? null, verdict: verdict ? (verdict.ok ? 'ok' : verdict.reason) : null,
            stubFacts, scratchAvailableBytes: stubFacts?.availableBytes ?? null, payloadBytes: outcome.payload?.length ?? 0,
            ...observation, seconds: (performance.now() - started) / 1000,
        };
        report.push({ ...row, ok: bootRowPassed(row, scenario), run: run.id, commandLine: identity.kernel.commandLine,
            detail: outcome.detail, stderrTail: outcome.stderr.tail.slice(-1500) });
    }
    const output = { artifacts, launcher, hostBuild, failures: report.filter(row => !row.ok).length, report };
    writeFileSync(join(base, 'boot-report.json'), JSON.stringify(output, null, 2), { mode: 0o600, flag: 'wx' });
    return output;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    const [built, launcherPath, launcherSha256, work] = process.argv.slice(2);
    if (!built || !launcherPath || !launcherSha256 || !work) {
        console.error('usage: image-boot-check.ts <build dir> <published launcher path> <published launcher SHA-256> <new work dir>');
        process.exit(64);
    }
    const report = await runEvidenceBoots(built, publishedLauncher(launcherPath, launcherSha256), work);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.failures ? 1 : 0;
}
