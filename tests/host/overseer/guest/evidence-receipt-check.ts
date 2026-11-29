// Read-only check for the once-only #803 evidence receipt. This command never builds or boots:
//   node --import tsx tests/host/overseer/guest/evidence-receipt-check.ts <receipt path>
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { hostComparisonsPassed, publishedLauncher, sameLauncher, type BuildReport } from '../../../../server/overseer/guest/image/build-image';
import { ARTIFACT_ORDER, artifactMeasurements, PART_MAX_BYTES, partCount, pythonGatePassed, sameArtifacts, type ArtifactMeasurements, type BuildReceipt } from '../../../../server/overseer/guest/image/build-receipt';
import { sha256 } from '../../../../server/overseer/guest/image/package-files';
import { evidenceSources, expectedGuestCases } from './evidence-sources';
import { tufExpiries } from './evidence-receipt';
import { bootRowPassed, reviewedStubDigests, SCENARIOS, type BootRow } from './image-boot-check';

const REPOSITORY = resolve(import.meta.dirname, '../../../..');
const digest = (value: unknown) => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);

function orderedPart(receipt: BuildReceipt | undefined, index: number, total: number, recipe: string, artifacts: ArtifactMeasurements): boolean {
    if (receipt?.recipeSha256 !== recipe || !Array.isArray(receipt.artifacts) || receipt.artifacts.length !== ARTIFACT_ORDER.length) return false;
    const part = receipt.part, offset = index * PART_MAX_BYTES;
    return part?.index === index && part.total === total && part.offset === offset &&
        part.length === Math.min(PART_MAX_BYTES, total - offset) && digest(part.sha256) &&
        ARTIFACT_ORDER.every((name, i) => receipt.artifacts[i]?.name === name &&
            receipt.artifacts[i].length === artifacts[name].length && receipt.artifacts[i].sha256 === artifacts[name].sha256);
}

function buildFaults(build: Partial<BuildReport>, expected: readonly string[]): string[] {
    const faults: string[] = [];
    if (!build.published || !reviewedStubDigests(build.variant)) faults.push('the reviewed evidence variant was not published');
    if (!hostComparisonsPassed(build.hostChecks)) faults.push('a required build host comparison is missing or failed');
    const recipe = build.recipeSha256;
    if (!recipe || !digest(recipe)) faults.push('the build recipe digest is missing or invalid');
    if (!Array.isArray(build.builds) || build.builds.length !== 2) return [...faults, 'the report does not contain two builds'];
    const artifacts = build.builds.map(item => artifactMeasurements(item?.artifacts));
    if (!artifacts[0] || !artifacts[1] || !sameArtifacts(artifacts[0], artifacts[1]))
        faults.push('the two builds lack identical complete artifact measurements');
    build.builds.forEach((item, index) => {
        const measurements = artifacts[index];
        if (!measurements || !recipe) return;
        const total = ARTIFACT_ORDER.reduce((sum, name) => sum + measurements[name].length, 0);
        if (!Number.isSafeInteger(total) || !Array.isArray(item.receipts) || item.receipts.length !== partCount(total)) {
            faults.push('build ' + index + ' does not contain every expected part receipt');
            return;
        }
        item.receipts.forEach((part: BuildReceipt, position: number) => {
            if (!orderedPart(part, position, total, recipe, measurements))
                faults.push('build ' + index + ' part ' + position + ' does not bind the expected recipe and artifact slice');
            if (!pythonGatePassed(part?.detail?.pythonTests, expected))
                faults.push('build ' + index + ' part ' + position + ' did not pass all required guest Python cases');
        });
    });
    return faults;
}

/** Every reason the receipt fails to establish the required evidence for the current sources. */
export function receiptFaults(receipt: any, repository: string, readExpiries = tufExpiries): string[] {
    const faults: string[] = [];
    if (receipt?.version !== 1 || receipt?.issue !== 803) return ['the receipt is not a version 1 receipt for #803'];
    const sources = evidenceSources(repository);
    if (JSON.stringify(receipt.sources) !== JSON.stringify(sources)) {
        const changed = [...new Set([...Object.keys(sources), ...Object.keys(receipt.sources ?? {})])].filter(path => sources[path] !== receipt.sources?.[path]);
        faults.push('the receipt is stale: ' + changed.length + ' bound source(s) differ, first ' + changed.slice(0, 3).join(', '));
    }
    try {
        const launcher = publishedLauncher(receipt.launcher.path, receipt.launcher.sha256);
        if (sha256(readFileSync(launcher.path)) !== launcher.sha256) faults.push('the published launcher is no longer the measured one');
        if (!sameLauncher(receipt.build?.report?.launcher, launcher)) faults.push('the build did not use the published launcher identity');
        if (!sameLauncher(receipt.boot?.report?.launcher, launcher)) faults.push('the boots did not use the published launcher identity');
    } catch { faults.push('the published launcher identity is missing or cannot be measured'); }

    const build = receipt.build?.report;
    if (receipt.build?.exit !== 0 || receipt.build?.signal !== null || !build) faults.push('the build check did not succeed');
    else {
        try { faults.push(...buildFaults(build, expectedGuestCases(repository))); }
        catch { faults.push('the expected guest Python cases could not be read'); }
    }

    const boot = receipt.boot?.report;
    if (receipt.boot?.exit !== 0 || receipt.boot?.signal !== null || !boot) faults.push('the boot check did not succeed');
    else {
        if (boot.failures !== 0) faults.push('the boot check reported ' + boot.failures + ' failure(s)');
        const rows: (BootRow & { ok: boolean })[] = Array.isArray(boot.report) ? boot.report : [];
        if (rows.some(row => row?.ok !== true)) faults.push('a boot row failed');
        for (const scenario of SCENARIOS) {
            const named = rows.filter(row => row?.case === scenario.name);
            if (!named.length || named.some(row => !bootRowPassed(row, scenario)))
                faults.push('the boot report lacks the required evidence for "' + scenario.name + '"');
        }
        const published = artifactMeasurements(build?.builds?.[0]?.artifacts), booted = artifactMeasurements(boot.artifacts);
        if (!published || !booted || !sameArtifacts(published, booted)) faults.push('the boots did not run the published artifacts');
    }

    try {
        if (JSON.stringify(readExpiries(receipt.inputs)) !== JSON.stringify(receipt.tuf)) faults.push('the recorded TUF expiries do not match the staged files');
    } catch (error) { faults.push('the staged TUF files cannot be read: ' + (error as Error).message); }
    return faults;
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    const path = process.argv[2] ? resolve(process.argv[2]) : '';
    if (!path) { console.error('usage: evidence-receipt-check.ts <receipt path>'); process.exit(64); }
    if (!existsSync(path)) { console.error('no evidence receipt at ' + path + ' yet; expected until the post-repair evidence run'); process.exit(1); }
    let receipt: unknown;
    try { receipt = JSON.parse(readFileSync(path, 'utf8')); } catch { console.error('the evidence receipt is not JSON'); process.exit(1); }
    const faults = receiptFaults(receipt, REPOSITORY);
    if (faults.length) { console.error(faults.join('\n')); process.exit(1); }
    const r = receipt as any;
    console.log(JSON.stringify({ ok: true, createdAt: r.createdAt, sources: Object.keys(r.sources).length, artifacts: r.build.report.builds[0].artifacts, rows: r.boot.report.report.length, tuf: r.tuf }));
}
