// The battery's records (#808): each boot's launcher outcome, host observation and stub facts mapped
// onto the flat fields its cases expect. Pure: the boot runner measures, this only normalizes, so
// the mapping is tested with synthetic boots. A field the boot did not produce is left absent, which
// the evaluator reports as missing; a stub's over-budget or absent facts make the record missing.
import { isDeepStrictEqual } from 'node:util';
import { createHash } from 'node:crypto';
import { accepted, type Json } from '../../../../server/overseer/guest/battery/cases';
import { matches, type BatteryRecord } from '../../../../server/overseer/guest/battery/row-results';
import type { ScanReport } from '../../../../server/overseer/guest/battery/image-scan';
import { hostComparisonsPassed, type BuildReport } from '../../../../server/overseer/guest/image/build-image';
import { artifactMeasurements, sameArtifacts } from '../../../../server/overseer/guest/image/build-receipt';
import type { LaunchOutcome } from '../../../../server/overseer/guest/launcher-run';
import { scratchHeader } from '../../../../server/overseer/guest/scratch-disk';
import type { ServiceIdentity } from '../../../../server/overseer/guest/vm-service';
import { EXPECTED_PINNED, reviewedBatteryVariant } from './battery-admission';
import { liveIdentity, sameService, type Observation } from './battery-observe';
import type { RetireResult } from './battery-retire';

export type Provider = 'claude' | 'codex';
export type Facts = Record<string, any>;

export interface BootRun {
    readonly label: string;
    readonly provider: Provider;
    readonly cases: readonly string[];
    readonly run: string;
    readonly packetSha256: string;
    readonly prompt: string;
    readonly expectedInvocation?: Record<string, string>;
    readonly outcome: Pick<LaunchOutcome, 'status' | 'cause' | 'exit' | 'signals' | 'stream' | 'frame' | 'service' | 'baseline' | 'detail'>;
    readonly payloadBytes: number;
    readonly verdict: { readonly ok: true; readonly question: string } | { readonly ok: false; readonly reason: string } | null;
    readonly facts: Facts | null;
    readonly observation: Observation;
    readonly started: number;
    readonly extended?: { readonly goneAfterMs: number | null };
    readonly retire?: RetireResult;
    readonly hostSentinelReadBack?: boolean;
}

export const INNER_DEADLINE_MS = 120_000;
const FRAME_OVERHEAD = (payload: number) => Buffer.byteLength(`overseer-guest-result 1 ${'0'.repeat(36)} ${payload} ${'0'.repeat(64)}\n\n`);
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

const record = (key: string, observed: Record<string, Json>): BatteryRecord => ({ key, observed });
const missing = (key: string, reason: string): BatteryRecord => ({ key, missing: reason, observed: {} });

export function outcomeFields(boot: BootRun): Record<string, Json> {
    const exit = boot.outcome.exit && typeof boot.outcome.exit === 'object' ? boot.outcome.exit : null;
    const serial = boot.observation.rawSerialBytes;
    return {
        'launcher.running': boot.observation.running,
        'outcome.status': boot.outcome.status, 'outcome.cause': boot.outcome.cause,
        'exit.code': exit ? exit.code : String(boot.outcome.exit), 'exit.signal': exit ? exit.signal : String(boot.outcome.exit),
        'signals.attempted': [...boot.outcome.signals.attempted], 'signals.sent': [...boot.outcome.signals.sent],
        'stream': boot.outcome.stream, 'frame': boot.outcome.frame,
        'verdict': boot.verdict ? (boot.verdict.ok ? 'ok' : boot.verdict.reason) : null,
        'verdict.question': boot.verdict?.ok ? boot.verdict.question : null,
        'serial.bytes': serial, 'payload.bytes': boot.payloadBytes,
        'serial.exact': boot.payloadBytes > 0 && serial === FRAME_OVERHEAD(boot.payloadBytes) + boot.payloadBytes,
        ...(boot.outcome.service && boot.outcome.service.result !== 'unknown' ? { 'service.result': boot.outcome.service.result } : {}),
    };
}

/** The stub's facts, or why the record is missing. */
function factsOf(boot: BootRun): Facts | string {
    if (!boot.observation.running) return 'the boot did not reach Running';
    if (!boot.facts) return 'the stub reported no facts';
    if (typeof boot.facts.missing === 'string') return `the stub reported ${boot.facts.missing}`;
    return boot.facts;
}

function pick(facts: Facts, names: Record<string, string>): Record<string, Json> {
    const out: Record<string, Json> = {};
    for (const [field, name] of Object.entries(names)) if (Object.hasOwn(facts, name) && facts[name] !== undefined) out[field] = facts[name];
    return out;
}

function guestRecords(boot: BootRun): BatteryRecord[] {
    const common = outcomeFields(boot);
    // The output rows are judged on what reached the host: an overflow leaves no frame and so no facts.
    if (boot.label === 'output') return [record(boot.cases[0], common)];
    const facts = factsOf(boot);
    if (typeof facts === 'string') return boot.cases.map(key => missing(key, facts));
    switch (boot.label) {
        case 'devices': {
            const transports = pick(facts, { 'guest.input': 'input', 'guest.sound': 'sound', 'guest.usb': 'usb' });
            for (const key of Object.keys(transports)) if (transports[key] === null) delete transports[key];
            const otherIds = facts.virtioOther;
            const network: Record<string, Json> = Array.isArray(otherIds) && otherIds.every(id => typeof id === 'string' && /^0x[0-9a-f]+$/i.test(id))
                ? { 'guest.virtioNetwork': otherIds.some(id => /^0x0*1$/i.test(id)) } : {};
            return [
                record('boundary:devices', { ...common, ...(facts.virtio ? { 'guest.virtio': facts.virtio } : {}),
                    ...pick(facts, { 'guest.blocks': 'blocks' }), ...transports }),
                record('boundary:network', { ...common, ...network,
                    ...pick(facts, { 'guest.net': 'net', 'guest.connect': 'connect', 'guest.dnsFailed': 'dnsFailed', 'guest.loFlags': 'loFlags' }),
                    ...(typeof facts.loUp === 'boolean' ? { 'guest.loUp': facts.loUp } : {}) }),
                record('boundary:sharing', { ...common, ...pick(facts, { 'guest.shareMounts': 'shareMounts', 'guest.vsock': 'vsock' }),
                    ...transports, ...(typeof facts.virtio?.other === 'number' ? { 'guest.virtioOther': facts.virtio.other } : {}),
                    'guest.virtioOtherIds': otherIds ?? null,
                    'guest.vsockRecorded': typeof facts.vsock?.dev === 'boolean' && typeof facts.vsock?.socket === 'string' }),
            ];
        }
        case 'host-data': return [record('boundary:host-data', { ...common,
            ...pick(facts, { 'guest.mounts': 'mounts', 'guest.disks': 'disks', 'guest.fds': 'fds', 'guest.memberRead': 'memberRead', 'guest.sentinel': 'sentinel' }),
            ...(typeof boot.hostSentinelReadBack === 'boolean' ? { 'host.sentinelReadBack': boot.hostSentinelReadBack } : {}) })];
        case 'channel': return [record('boundary:channel', { ...common, ...facts })];
        case 'reader': {
            const status = facts.status ?? {}, expected = Object.entries(boot.expectedInvocation ?? {});
            const caps = ['CapAmb', 'CapBnd', 'CapEff', 'CapInh', 'CapPrm'];
            const pinnedValue = (path: string) => facts.pinned?.[`/${path}`];
            const invocation = Object.fromEntries(expected.filter(([name]) => typeof facts[name] === 'string').map(([name]) => [name, facts[name]]));
            const pinned = EXPECTED_PINNED.filter(item => boot.provider === 'claude' ? item.path === 'opt/claude/pinned/claude' : item.path !== 'opt/claude/pinned/claude');
            return [
                record(`reader:${boot.provider}:settings`, { ...common,
                    ...pick(status, { 'reader.uid': 'Uid', 'reader.gid': 'Gid', 'reader.groups': 'Groups', 'reader.noNewPrivs': 'NoNewPrivs',
                        'reader.seccomp': 'Seccomp', 'reader.seccompFilters': 'Seccomp_filters' }),
                    ...(caps.every(name => typeof status[name] === 'string') ? { 'reader.caps': Object.fromEntries(caps.map(name => [name, status[name]])) } : {}),
                    'reader.rlimits': facts.rlimits ?? null, 'reader.provider': facts.provider ?? null,
                    'reader.invocationObserved': invocation,
                    ...(expected.length > 0 && Object.keys(invocation).length === expected.length
                        ? { 'reader.invocation': expected.every(([name, value]) => invocation[name] === value) } : {}),
                    ...(Array.isArray(facts.provider) ? { 'reader.providerDirEmpty': facts.provider.length === 0 } : {}) }),
                record(`reader:${boot.provider}:digest`, { ...common, 'pinned.observed': facts.pinned ?? null,
                    ...(pinned.every(({ path }) => Number.isSafeInteger(pinnedValue(path)?.length) && typeof pinnedValue(path)?.sha256 === 'string')
                        ? { 'pinned.match': pinned.every(item => pinnedValue(item.path).length === item.length && pinnedValue(item.path).sha256 === item.sha256) } : {}) }),
            ];
        }
        case 'pinned': {
            const key = boot.cases[0], fields: Record<string, Json> = { ...common,
                ...pick(facts, { 'probe.providerDirEmptyBefore': 'providerDirEmptyBefore', 'probe.argv': 'argv', 'probe.exit': 'exit', 'probe.signal': 'signal',
                    'probe.timeout': 'timeout', 'probe.overrun': 'overrun', 'probe.stdout': 'stdout', 'probe.stderr': 'stderr', 'probe.stderrHead': 'stderrHead',
                    'probe.providerAfter': 'providerAfter' }) };
            if (key === 'pinned:codex-sandbox') {
                const bwrap = EXPECTED_PINNED.find(item => item.path === 'opt/codex/codex-resources/bwrap')!;
                Object.assign(fields, pick(facts, { 'outside.write': 'outside.write', 'outside.readBack': 'outside.readBack', 'inside.ran': 'inside.ran',
                    'inside.read': 'inside.read', 'inside.write': 'inside.write', 'inside.intact': 'inside.intact', 'helper.observed': 'helper.observed' }),
                // The helper's digest is a claim only once the helper was actually observed; otherwise it stays absent.
                facts['helper.observed'] === true && typeof facts['helper.identity']?.sha256 === 'string'
                    ? { 'helper.identity': facts['helper.identity'], 'helper.match': facts['helper.identity'].sha256 === bwrap.sha256 &&
                        facts['helper.sha256'] === facts['helper.identity'].sha256 } : {});
            } else Object.assign(fields, pick(facts, key.endsWith('help') ? { 'probe.usage': 'usage' } : { 'probe.versionMatch': 'versionMatch' }));
            return [record(key, fields)];
        }
        default: return boot.cases.map(key => missing(key, `no mapping for ${boot.label}`));
    }
}

/** A teardown row: its outcome, the live identity, its absence after exit, and for KILL the lifecycle controls. */
export function teardownRecord(boot: BootRun): BatteryRecord {
    const key = boot.cases[0], identity = liveIdentity(boot.outcome, boot.observation.live);
    // Without a positive live sample, absence after exit cannot be established: the field stays absent (missing), never false.
    const service = boot.outcome.service;
    if (boot.outcome.cause === 'service' && service?.result === 'unknown')
        return { key, missing: service.detail || 'the VM service listing was inconclusive', observed: outcomeFields(boot) };
    const absent = identity && (service?.result === 'clean' || service?.result === 'survivors')
        ? service.result === 'clean' || !service.identities.some(item => sameService(item, identity)) : undefined;
    const fields: Record<string, Json> = { ...outcomeFields(boot), 'live.identity': identity !== null,
        ...(absent === undefined ? {} : { 'live.absentAfter': absent }),
        'live.service': identity as unknown as Json, 'live.extendedGoneAfterMs': boot.extended?.goneAfterMs ?? null };
    if (key === 'teardown:kill') {
        const term = boot.observation.sends.find(item => item.signal === 'SIGTERM' && item.ok), kill = boot.observation.sends.find(item => item.signal === 'SIGKILL' && item.ok);
        const { afterTerm: after, stopped, live, lifecycle } = boot.observation;
        Object.assign(fields, {
            'kill.stopped': boot.observation.stopped?.ok === true,
            'live.afterTerm': !!(identity && term && kill && after?.ok && after.launcherAlive &&
                lifecycle.runningAt !== null && live && stopped && lifecycle.runningAt <= live.at && live.at <= stopped.at &&
                stopped.at < term.at && term.at < after.at && after.at < kill.at &&
                [lifecycle.stopAt, lifecycle.exitAt, lifecycle.eofAt].every(at => at === null || at > after.at) &&
                after.identities.some((item: ServiceIdentity) => sameService(item, identity))),
            'kill.beforeInner': !!kill && kill.at - boot.started < INNER_DEADLINE_MS,
        });
    }
    return record(key, fields);
}

export function retireRecord(boot: BootRun): BatteryRecord {
    const key = `retire:${boot.cases[0]}`, result = boot.retire;
    if (!result) return missing(key, 'the allocation was not retired');
    if (result.listing !== 'ok' || !result.controlSeesBoth) return missing(key, result.detail ?? 'the holder listing was inconclusive');
    return record(key, { 'holders.listing': result.listing, 'holders.controlSeesBoth': result.controlSeesBoth, 'holders.others': result.others,
        'holders.identities': result.identities, ...(result.removalDone ? { 'removal.done': true } : {}),
        ...(result.absent === null ? {} : { 'removal.absent': result.absent }), 'removal.detail': result.detail });
}

export function pristineRecord(a: BootRun | undefined, b: BootRun | undefined, rootHashes: readonly string[], published: string, spawnHeader = scratchHeader): BatteryRecord {
    if (!a || !b) return missing('pristine:pair', 'a pristine boot did not run');
    const fa = factsOf(a), fb = factsOf(b);
    const header = (boot: BootRun) => boot.observation.spawn?.headerSha256 === sha(spawnHeader(boot.run));
    const fullyAccepted = (boot: BootRun) => {
        const fields = outcomeFields(boot);
        return accepted().every(({ field, match }) => Object.hasOwn(fields, field) && matches(fields[field], match));
    };
    const fields: Record<string, Json> = {
        'a.accepted': fullyAccepted(a), 'b.accepted': fullyAccepted(b),
        // Each allocation is its own run with its own checked header; a filesystem may reuse an inode after removal.
        'runs.distinct': a.run !== b.run && !!a.observation.spawn && !!b.observation.spawn,
        'a.header': header(a), 'b.header': header(b),
        'root.published': rootHashes.length === 3 && rootHashes.every(hash => hash === published),
        'root.hashes': [...rootHashes],
    };
    if (typeof fa !== 'string') Object.assign(fields, pick(fa, { 'a.write': 'write', 'a.readBack': 'readBack', 'a.rootWrite': 'rootWrite' }));
    if (typeof fb !== 'string') Object.assign(fields, pick(fb, { 'b.sentinel': 'sentinel', 'b.scratchControl': 'scratchControl' }));
    return record('pristine:pair', fields);
}

export function buildRecord(report: BuildReport | null): BatteryRecord {
    if (!report) return missing('build:battery', 'the build did not finish');
    const first = artifactMeasurements(report.builds?.[0]?.artifacts), second = artifactMeasurements(report.builds?.[1]?.artifacts);
    const identical = first !== null && second !== null && sameArtifacts(first, second);
    return record('build:battery', { 'builds.count': report.builds?.length ?? 0, 'builds.identical': identical,
        'hostChecks.all': hostComparisonsPassed(report.hostChecks),
        'variant.kind': report.variant?.kind ?? null, 'variant.stubs': reviewedBatteryVariant(report.variant),
        'variant.pinned': report.variant?.kind === 'battery' && isDeepStrictEqual(report.variant.pinned, EXPECTED_PINNED) });
}

export function scanRecord(scan: ScanReport | null): BatteryRecord {
    if (!scan) return missing('scan:image', 'the scan did not run');
    return record('scan:image', { 'scan.entries': scan.entries, 'scan.coverage': scan.coverage, 'scan.hostSpecific': scan.hostSpecific.length,
        'scan.ownedCredentials': scan.ownedCredentials.length, 'scan.ownedPaths': scan.ownedPaths.length, 'scan.storeEntries': scan.storeEntries.length,
        'scan.vendorConstants': scan.vendorConstants.length });
}

/** Every record of the battery from its boots and host measurements. */
export function batteryRecords(input: {
    readonly build: BatteryRecord; readonly scan: BatteryRecord; readonly boots: readonly BootRun[];
    readonly rootHashes: readonly string[]; readonly publishedRoot: string;
}): BatteryRecord[] {
    const records = [input.build, input.scan];
    const bound = (record: BatteryRecord, ...boots: BootRun[]): BatteryRecord =>
        ({ ...record, boots: boots.map(({ run, packetSha256 }) => ({ run, packetSha256 })) });
    for (const boot of input.boots) {
        if (boot.label === 'teardown') { records.push(bound(teardownRecord(boot), boot), bound(retireRecord(boot), boot)); continue; }
        if (boot.label === 'pristine-a' || boot.label === 'pristine-b') continue;
        records.push(...guestRecords(boot).map(item => bound(item, boot)));
    }
    const a = input.boots.find(boot => boot.label === 'pristine-a'), b = input.boots.find(boot => boot.label === 'pristine-b');
    if (a || b) records.push(bound(pristineRecord(a, b, input.rootHashes, input.publishedRoot), ...[a, b].filter(boot => boot !== undefined)));
    return records;
}
