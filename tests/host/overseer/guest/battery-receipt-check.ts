// Read-only check for the once-only #808 battery receipt. It never builds or boots:
//   node --import tsx tests/host/overseer/guest/battery-receipt-check.ts <receipt path>
// Receipt integrity (provenance, the exact case set, the bound boots, the recomputed results) is a
// separate question from which requirements the observations support: a valid receipt may record a
// failed or missing observation, and the check reports both.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, join, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { BATTERY_CASES } from '../../../../server/overseer/guest/battery/cases';
import { recordSetFaults, requirementResults, rowResults } from '../../../../server/overseer/guest/battery/requirement-results';
import type { BatteryRecord } from '../../../../server/overseer/guest/battery/row-results';
import { compareGuestIdentity } from '../../../../server/overseer/guest/guest-receipt';
import { guestIdentity } from '../../../../server/overseer/guest/guest-identity';
import { hostComparisonsPassed, sameLauncher, type BuildReport } from '../../../../server/overseer/guest/image/build-image';
import { ARTIFACT_ORDER, artifactMeasurements, buildReceipt, partCount, pythonGatePassed, sameArtifacts } from '../../../../server/overseer/guest/image/build-receipt';
import { approvedBatteryLauncher, batteryTreeDigest, reviewedBatteryTree, reviewedBatteryVariant } from './battery-admission';
import { BATTERY_BACKEND, BOOT_PLAN, READER_COMMAND_LINE, batteryIdentity, batteryPacket, batteryProfile, batteryPrompt,
    measuredBoot, serviceSettled, type BootMeta } from './battery-boots';
import { HISTORICAL, timelyBatteryBuild } from './battery-receipt';
import { batteryRecords, buildRecord, scanRecord } from './battery-records';
import { tufExpiries } from './evidence-receipt';
import { evidenceSources, expectedGuestCases } from './evidence-sources';

const REPOSITORY = resolve(import.meta.dirname, '../../../..');
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function buildFaults(build: BuildReport, expectedCases: readonly string[]): string[] {
    const faults: string[] = [];
    if (!reviewedBatteryVariant(build.variant)) faults.push('the build is not the reviewed battery variant');
    if (!reviewedBatteryTree(build)) faults.push('the build lacks the reviewed battery recipe binding');
    if (!hostComparisonsPassed(build.hostChecks)) faults.push('a build host comparison is missing or failed');
    const first = artifactMeasurements(build.builds?.[0]?.artifacts), second = artifactMeasurements(build.builds?.[1]?.artifacts);
    if (!Array.isArray(build.builds) || build.builds.length !== 2 || !first || !second || !sameArtifacts(first, second))
        return [...faults, 'the two builds lack identical artifact measurements'];
    for (const [index, item] of build.builds.entries()) {
        const total = ARTIFACT_ORDER.reduce((bytes, name) => bytes + item.artifacts[name].length, 0);
        if (!Number.isSafeInteger(total) || !Array.isArray(item.receipts) || item.receipts.length !== partCount(total)) {
            faults.push(`build ${index} does not contain every expected part receipt`);
            continue;
        }
        for (const [position, part] of item.receipts.entries()) {
            try {
                const run = 'battery-build-receipt-check';
                const encoded = Buffer.from(JSON.stringify({ run, build: part.detail }));
                const parsed = buildReceipt(encoded, run, build.recipeSha256, position);
                if (!isDeepStrictEqual(parsed, part) || !ARTIFACT_ORDER.every((name, i) => {
                    const { length, sha256 } = parsed.artifacts[i];
                    return length === item.artifacts[name].length && sha256 === item.artifacts[name].sha256;
                })) throw new Error('part mismatch');
            } catch { faults.push(`build ${index} part ${position} does not bind the expected recipe and artifact slice`); }
            if (!pythonGatePassed(part?.detail?.pythonTests, expectedCases))
                faults.push(`build ${index} part ${position} did not pass all required guest Python cases`);
        }
    }
    return faults;
}

function bootFaults(receipt: any, boots: readonly BootMeta[]): string[] {
    const faults: string[] = [], runs = new Set<string>();
    const artifacts = artifactMeasurements(receipt.build?.builds?.[0]?.artifacts);
    if (receipt.host?.arch !== 'arm64' || typeof receipt.host.build !== 'string' || !receipt.host.build)
        faults.push('the receipt lacks the designated arm64 host identity');
    if (boots.length > BOOT_PLAN.length) faults.push('the receipt holds more boots than the plan');
    if (boots.length && (!receipt.build?.published || !artifacts)) faults.push('the boots lack a published battery build');
    for (const [index, boot] of boots.entries()) {
        const plan = BOOT_PLAN[index];
        if (!plan || boot?.label !== plan.label || boot.provider !== plan.provider || !isDeepStrictEqual(boot.cases, plan.cases)) {
            faults.push(`boot ${index} is not the planned boot`);
            continue;
        }
        if (typeof boot.run !== 'string' || !UUID.test(boot.run) || runs.has(boot.run)) faults.push(`boot ${index} has no distinct run ID`);
        runs.add(boot.run);
        if (boot.backend !== BATTERY_BACKEND || boot.profile !== batteryProfile(plan.provider))
            faults.push(`boot ${index} has the wrong backend or reader profile`);
        if (boot.commandLine !== READER_COMMAND_LINE + plan.provider || boot.deadlineSeconds !== plan.deadlineSeconds)
            faults.push(`boot ${index} has the wrong command line or deadline`);
        try {
            if (!artifacts) throw new Error('no artifacts');
            const expected = guestIdentity(batteryIdentity(plan.provider, receipt.host, receipt.launcher, artifacts));
            if (!compareGuestIdentity(boot.identity, expected).matches) throw new Error('identity mismatch');
        } catch { faults.push(`boot ${index} did not run the published battery identity`); }
        try {
            const prompt = batteryPrompt(plan, join(receipt.work, 'boots', 'host-sentinel.txt'));
            const image = batteryPacket(prompt);
            if (boot.prompt !== prompt || boot.packet?.sha256 !== image.sha256 || boot.packet.size !== image.bytes.length ||
                !isDeepStrictEqual(boot.packet.members, image.entries)) throw new Error('packet mismatch');
        } catch { faults.push(`boot ${index} does not bind the planned packet and prompt`); }
        if (boot.retire && (plan.label !== 'teardown' || !boot.observation?.spawn || !boot.outcome || !serviceSettled(boot.outcome)))
            faults.push(`boot ${index} recorded retirement without safe settlement`);
        if (index < boots.length - 1 && (!boot.outcome || !serviceSettled(boot.outcome) ||
            (plan.label === 'teardown' && (!boot.retire?.removalDone || boot.retire.absent !== true))))
            faults.push(`boot ${index + 1} followed an unresolved allocation`);
    }
    return faults;
}

function recordBindingFaults(receipt: any, boots: readonly BootMeta[], records: readonly BatteryRecord[]): string[] {
    const fromEvidence = batteryRecords({
        build: buildRecord(receipt.build ?? null), scan: scanRecord(receipt.scan?.report ?? null),
        boots: boots.map(measuredBoot), rootHashes: receipt.rootHashes, publishedRoot: receipt.build?.builds?.[0]?.artifacts?.['root.squashfs']?.sha256 ?? '',
    });
    const expected = new Map(fromEvidence.map(row => [row.key, row]));
    return records.flatMap(row => {
        const measured = expected.get(row.key);
        if (measured ? isDeepStrictEqual(row, measured) : typeof row.missing === 'string' && row.missing.trim() &&
            isDeepStrictEqual(row.observed, {}) && row.boots === undefined) return [];
        return [`record ${row.key} does not match its bound build, scan or boot observations`];
    });
}

/** Every reason the receipt fails to establish an intact, current #808 battery record. */
export function batteryReceiptFaults(receipt: any, repository: string, readExpiries = tufExpiries, read = readFileSync,
    measureLauncher = (path: string) => sha(read(path))): string[] {
    if (receipt?.version !== 1 || receipt?.issue !== 808) return ['the receipt is not a version 1 receipt for #808'];
    const faults: string[] = [];
    if (!isDeepStrictEqual(receipt.sources, evidenceSources(repository))) faults.push('the receipt is stale: its bound sources differ from this tree');
    const build = receipt.build;
    try {
        const launcher = approvedBatteryLauncher(receipt.launcher.path, receipt.launcher.sha256, measureLauncher);
        if (!sameLauncher(build?.launcher, launcher)) faults.push('the build did not use the approved published launcher identity');
    } catch { faults.push('the approved #808 launcher identity is missing or cannot be measured'); }
    const { path: historicalPath, ...historical } = receipt.historical ?? {};
    if (!isDeepStrictEqual(historical, { ...HISTORICAL }) || typeof historicalPath !== 'string' || !isAbsolute(historicalPath))
        faults.push('the receipt does not bind the recorded #803 receipt');
    else if (existsSync(historicalPath)) {
        try { if (sha(read(historicalPath)) !== HISTORICAL.sha256) faults.push('the #803 receipt bytes changed'); }
        catch { faults.push('the #803 receipt bytes cannot be checked'); }
    }
    if (build) {
        if (!timelyBatteryBuild(receipt.buildTiming?.started, receipt.buildTiming?.finished) ||
            !(receipt.buildTiming.finished <= Date.parse(receipt.createdAt)))
            faults.push('the two builds lack completion before the signed cutoff');
        try { faults.push(...buildFaults(build, expectedGuestCases(repository))); }
        catch { faults.push('the build provenance cannot be read'); }
    }
    if (receipt.scan) {
        const tree = build && reviewedBatteryTree(build), artifacts = artifactMeasurements(build?.builds?.[0]?.artifacts);
        const scanned = artifactMeasurements(receipt.scan.artifacts);
        if (!tree || receipt.scan.treeSha256 !== batteryTreeDigest(tree) || receipt.scan.treeEntries !== tree.length ||
            receipt.scan.recipeSha256 !== build?.recipeSha256 || !artifacts || !scanned || !sameArtifacts(artifacts, scanned))
            faults.push('the scan does not bind the published battery recipe, root inventory and artifacts');
    }

    const boots: BootMeta[] = Array.isArray(receipt.boots) ? receipt.boots : [];
    if (!Array.isArray(receipt.boots)) faults.push('the boot history is missing');
    faults.push(...bootFaults(receipt, boots));
    const records: BatteryRecord[] = Array.isArray(receipt.records) ? receipt.records : [];
    if (records.some(row => !row || typeof row.key !== 'string' || !row.observed || typeof row.observed !== 'object' || Array.isArray(row.observed)))
        faults.push('the receipt contains an invalid record');
    else {
        const setFaults = recordSetFaults(records);
        faults.push(...setFaults);
        if (setFaults.length === 0) {
            try { faults.push(...recordBindingFaults(receipt, boots, records)); }
            catch { faults.push('the bound records cannot be recomputed from the observations'); }
            const rows = rowResults(records);
            if (!isDeepStrictEqual(rows, receipt.rows)) faults.push('the saved row results differ from the records');
            if (!isDeepStrictEqual(requirementResults(rows), receipt.requirements)) faults.push('the saved requirement results differ from the rows');
        }
    }
    try {
        if (!isDeepStrictEqual(readExpiries(receipt.inputs), receipt.tuf)) faults.push('the recorded TUF expiries do not match the staged files');
    } catch (error) { faults.push('the staged TUF files cannot be read: ' + (error as Error).message); }
    return faults;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    const path = process.argv[2] ? resolve(process.argv[2]) : '';
    if (!path) { console.error('usage: battery-receipt-check.ts <receipt path>'); process.exit(64); }
    if (!existsSync(path)) { console.error('no battery receipt at ' + path); process.exit(1); }
    let receipt: any;
    try { receipt = JSON.parse(readFileSync(path, 'utf8')); } catch { console.error('the battery receipt is not JSON'); process.exit(1); }
    const faults = batteryReceiptFaults(receipt, REPOSITORY);
    if (faults.length) { console.error(faults.join('\n')); process.exit(1); }
    const count = (result: string) => receipt.requirements.filter((item: any) => item.result === result).length;
    console.log(JSON.stringify({ ok: true, createdAt: receipt.createdAt, cases: BATTERY_CASES.length, boots: receipt.boots.length,
        met: count('met'), notMet: count('not-met'), gap: count('gap'), requirements: receipt.requirements.map((item: any) => [item.key, item.result]) }));
}
