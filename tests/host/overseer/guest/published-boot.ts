// The publication checks every reader boot entry point shares (#803, #808): the build published two
// identical artifact sets with this launcher and passed every host comparison, and the three files at
// their physical published paths still have the measured lengths and digests.
import { readFileSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { hostComparisonsPassed, sameLauncher, type BuildReport, type PublishedLauncher } from '../../../../server/overseer/guest/image/build-image';
import { ARTIFACT_ORDER, artifactMeasurements, sameArtifacts, type ArtifactMeasurements } from '../../../../server/overseer/guest/image/build-receipt';
import { sha256 } from '../../../../server/overseer/guest/image/package-files';

export interface PublishedBoot {
    readonly boot: { readonly kernel: string; readonly initrd: string; readonly root: string };
    readonly artifacts: ArtifactMeasurements;
    readonly report: BuildReport;
}

/** The checked boot inputs of one build folder; `variant` accepts only the entry point's own variant. */
export function publishedBootInputs(built: string, launcher: PublishedLauncher, variant: (report: Partial<BuildReport>) => boolean, label: string): PublishedBoot {
    const folder = realpathSync(built), published = join(folder, 'artifacts');
    const report: Partial<BuildReport> = JSON.parse(readFileSync(join(folder, 'build-report.json'), 'utf8'));
    if (report?.published !== published || !variant(report) || !hostComparisonsPassed(report.hostChecks) || !sameLauncher(report.launcher, launcher))
        throw new Error(`the build did not publish the reviewed ${label} variant with this launcher`);
    const first = artifactMeasurements(report.builds?.[0]?.artifacts), second = artifactMeasurements(report.builds?.[1]?.artifacts);
    if (report.builds?.length !== 2 || !first || !second || !sameArtifacts(first, second))
        throw new Error(`the ${label} build is missing identical artifact measurements`);
    for (const name of ARTIFACT_ORDER) {
        const path = join(published, name);
        if (realpathSync(path) !== path) throw new Error('the published artifact path changed: ' + name);
        const bytes = readFileSync(path), expected = first[name];
        if (bytes.length !== expected.length || sha256(bytes) !== expected.sha256) throw new Error('the published artifact changed: ' + name);
    }
    return { boot: { kernel: join(published, 'kernel.Image'), initrd: join(published, 'initrd.cpio'), root: join(published, 'root.squashfs') }, artifacts: first, report: report as BuildReport };
}
