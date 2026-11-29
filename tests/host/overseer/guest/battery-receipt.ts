// The once-only battery evidence run for #808, on the designated Mac and the shared check slot, as
// the coordinator's confirmed host steps:
//
//   node --import tsx tests/host/overseer/guest/battery-receipt.ts <inputs> <published launcher path> <published launcher SHA-256> <#803 receipt> <new work dir> <receipt path>
//
// It builds the battery image twice and compares the builds, scans it, runs the boot plan once,
// binds everything to the current sources and writes the receipt exclusively. It refuses an
// existing receipt or work folder, so the evidence is never produced twice. battery-receipt-check.ts
// only verifies the receipt; it never builds or boots.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { arch } from 'node:os';
import { join, resolve } from 'node:path';
import { BATTERY_CASES } from '../../../../server/overseer/guest/battery/cases';
import { requirementResults, rowResults } from '../../../../server/overseer/guest/battery/requirement-results';
import type { BatteryRecord } from '../../../../server/overseer/guest/battery/row-results';
import { buildGuestImage, type BuildReport } from '../../../../server/overseer/guest/image/build-image';
import { repositoryFiles } from '../../../../server/overseer/guest/image/repository-files';
import { approvedBatteryLauncher, batteryBootInputs, batteryRecipes } from './battery-admission';
import { measuredBoot, runBatteryBoots } from './battery-boots';
import { batteryStub } from './battery-probe';
import { batteryRecords, buildRecord, scanRecord } from './battery-records';
import { scanBatteryImage } from './battery-scan';
import { tufExpiries } from './evidence-receipt';
import { evidenceSources } from './evidence-sources';

const REPOSITORY = resolve(import.meta.dirname, '../../../..');
/** The #803 receipt this battery names as prior evidence, by its exact bytes and time. */
export const HISTORICAL = Object.freeze({ issue: 803, version: 1, createdAt: '2026-11-29T14:20:29.082Z', sha256: '0d4c14b1aa654c39cd151ff28c180354aa5d8f28a56da496df8c0ba491adead8' });
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

/** Records for every planned case the run never reached, each naming why. */
export function completeRecords(records: readonly BatteryRecord[], reason: string): BatteryRecord[] {
    const present = new Set(records.map(item => item.key));
    return [...records, ...BATTERY_CASES.filter(item => !present.has(item.key)).map(item => ({ key: item.key, missing: reason, observed: {} }))];
}

export function historicalBinding(path: string) {
    const bytes = readFileSync(path), parsed = JSON.parse(bytes.toString('utf8'));
    const binding = { issue: parsed?.issue, version: parsed?.version, createdAt: parsed?.createdAt, sha256: sha(bytes) };
    if (JSON.stringify(binding) !== JSON.stringify(HISTORICAL)) throw new Error('the #803 receipt is not the recorded one');
    return { ...binding, path };
}

export const BATTERY_CUTOFF = Date.parse('2026-12-05T19:20:07Z');
export const timelyBatteryBuild = (started: number, finished: number) =>
    Number.isSafeInteger(started) && Number.isSafeInteger(finished) && started >= 0 && started <= finished && finished < BATTERY_CUTOFF;

export async function writeBatteryReceipt(input: {
    inputs: string; launcherPath: string; launcherSha256: string; historicalPath: string; work: string; receiptPath: string;
}, {
    repository = REPOSITORY, clock = Date.now, approve = approvedBatteryLauncher, bindHistorical = historicalBinding,
    hostInfo = () => ({ build: execFileSync('/usr/bin/sw_vers', ['-buildVersion'], { encoding: 'utf8' }).trim(), arch: arch() }),
    readExpiries = tufExpiries, build = buildGuestImage, admit = batteryBootInputs, scanImage = scanBatteryImage, runBoots = runBatteryBoots,
} = {}) {
    const launcher = approve(input.launcherPath, input.launcherSha256);
    const { inputs, receiptPath } = input;
    if (existsSync(receiptPath) || existsSync(input.work)) throw new Error('the battery receipt or its work folder already exists; the battery run is once-only');
    const historical = bindHistorical(input.historicalPath);
    const host = hostInfo();
    if (host.arch !== 'arm64' || !host.build) throw new Error('the battery requires the designated arm64 Mac');
    const tuf = readExpiries(inputs);
    const sourcesBefore = evidenceSources(repository);
    const started = clock();
    if (!timelyBatteryBuild(started, started)) throw new Error('the signed battery build window has expired');
    mkdirSync(input.work, { mode: 0o700 });
    const work = realpathSync(input.work), built = join(work, 'build');
    const log = (event: Record<string, unknown>) => console.error(JSON.stringify({ at: new Date(clock()).toISOString(), ...event }));

    let report: BuildReport | null = null, failure: string | null = null, finished: number | null = null;
    try {
        report = await build({
            inputs, out: built, launcher, hostBuild: host.build, repository: repositoryFiles(repository),
            recipes: batteryRecipes(), variant: { kind: 'battery', claude: batteryStub('claude'), codex: batteryStub('codex') }, log,
        });
        finished = clock();
        if (!timelyBatteryBuild(started, finished)) failure = 'both builds did not complete before the signed cutoff';
    } catch (error) { failure = `the build failed: ${(error as Error).message}`; log({ event: 'build-failed', detail: failure }); }

    let scan: ReturnType<typeof scanBatteryImage> | null = null, boots: Awaited<ReturnType<typeof runBatteryBoots>> | null = null;
    if (report?.published && !failure) {
        try {
            const published = admit(built, launcher);
            try { scan = scanImage({ inputs, repository, published, work }); log({ event: 'scanned', entries: scan.report.entries }); }
            catch (error) { log({ event: 'scan-failed', detail: (error as Error).message }); }
            boots = await runBoots(built, launcher, join(work, 'boots'), host);
            failure = boots.failure;
        } catch (error) { failure = `battery admission or boot failed: ${(error as Error).message}`; }
    }
    const records = completeRecords(batteryRecords({
        build: buildRecord(report), scan: scanRecord(scan?.report ?? null), boots: (boots?.meta ?? []).map(measuredBoot),
        rootHashes: boots?.rootHashes ?? [], publishedRoot: report?.builds[0]?.artifacts['root.squashfs'].sha256 ?? '',
    }), failure ?? 'the battery stopped before this case');
    const rows = rowResults(records);
    const sources = evidenceSources(repository);
    if (JSON.stringify(sources) !== JSON.stringify(sourcesBefore)) throw new Error('the sources changed during the battery run');
    const receipt = {
        version: 1, issue: 808, createdAt: new Date(clock()).toISOString(), inputs, work, launcher, host,
        historical, sources, tuf, build: report, buildTiming: { started, finished }, scan, boots: boots?.meta ?? [], rootHashes: boots?.rootHashes ?? [],
        records, rows, requirements: requirementResults(rows),
    };
    writeFileSync(receiptPath, `${JSON.stringify(receipt, null, 2)}\n`, { mode: 0o600, flag: 'wx' });
    return receipt;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    const [inputs, launcherPath, launcherSha256, historicalPath, work, receiptPath] = process.argv.slice(2);
    if (!inputs || !launcherPath || !launcherSha256 || !historicalPath || !work || !receiptPath) {
        console.error('usage: battery-receipt.ts <inputs> <published launcher path> <published launcher SHA-256> <#803 receipt> <new work dir> <receipt path>');
        process.exit(64);
    }
    try {
        const receipt = await writeBatteryReceipt({ inputs: resolve(inputs), launcherPath, launcherSha256, historicalPath: resolve(historicalPath),
            work: resolve(work), receiptPath: resolve(receiptPath) });
        console.log(JSON.stringify({ receipt: resolve(receiptPath), rows: receipt.rows.map(row => [row.key, row.result]),
            requirements: receipt.requirements.map(item => [item.key, item.result]) }));
    } catch (error) { console.error((error as Error).message); process.exit(1); }
}
