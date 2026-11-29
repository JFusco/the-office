// The battery's own boot entry point (#808). It admits only a `battery` build whose stubs are the
// reviewed battery stubs and whose pinned placements are exactly the admitted Claude binary, the
// verified Codex member and the verified bwrap helper. The #803 entry point stays evidence-only.
import { isDeepStrictEqual } from 'node:util';
import { readFileSync } from 'node:fs';
import { publishedLauncher, type BuildReport, type PublishedLauncher } from '../../../../server/overseer/guest/image/build-image';
import { CLAUDE_INPUTS, CODEX_EXECUTABLES } from '../../../../server/overseer/guest/image/image-inputs';
import { BWRAP_PATH, PINNED_PATHS } from '../../../../server/overseer/guest/image/provider-files';
import { sha256 } from '../../../../server/overseer/guest/image/package-files';
import type { InventoryEntry } from '../../../../server/overseer/guest/image/reader-layout';
import { readerRecipes } from '../../../../server/overseer/guest/image/reader-recipes';
import { BATTERY_CHOICE, batteryStubDigest } from './battery-probe';
import { publishedBootInputs } from './published-boot';

const claude = CLAUDE_INPUTS.find(item => item.role === 'claude-binary')!;

/** The pinned placements a reviewed battery build records, in byte order of path, as `pinnedPlacements()` sorts them. */
export const EXPECTED_PINNED = Object.freeze([
    { path: PINNED_PATHS.claude, mode: 0o755, length: claude.length, sha256: claude.sha256, source: { kind: 'input', role: 'claude-binary' } },
    { path: BWRAP_PATH, mode: 0o755, length: CODEX_EXECUTABLES.bwrap.length, sha256: CODEX_EXECUTABLES.bwrap.sha256, source: { kind: 'executable', member: CODEX_EXECUTABLES.bwrap.member } },
    { path: PINNED_PATHS.codex, mode: 0o755, length: CODEX_EXECUTABLES.codex.length, sha256: CODEX_EXECUTABLES.codex.sha256, source: { kind: 'executable', member: CODEX_EXECUTABLES.codex.member } },
] satisfies Extract<BuildReport['variant'], { kind: 'battery' }>['pinned']);

export function reviewedBatteryVariant(variant: BuildReport['variant'] | undefined, stubDigest = batteryStubDigest): boolean {
    if (variant?.kind !== 'battery') return false;
    return (['claude', 'codex'] as const).every(provider => variant.stubs?.[provider] === stubDigest(provider)) && isDeepStrictEqual(variant.pinned, EXPECTED_PINNED);
}

export const BATTERY_LAUNCHER_SHA256 = '953d09489ab3eb1e42ddb6461d35ba29622583f243657482257d90ee1af5c42a';

export function approvedBatteryLauncher(path: string, digest: string, measure = (file: string) => sha256(readFileSync(file))): PublishedLauncher {
    const launcher = publishedLauncher(path, digest);
    if (launcher.sha256 !== BATTERY_LAUNCHER_SHA256 || measure(launcher.path) !== BATTERY_LAUNCHER_SHA256)
        throw new Error('the published launcher is not the approved #808 launcher');
    return launcher;
}

export function batteryRecipes() {
    return readerRecipes({ claude: BATTERY_CHOICE, codex: BATTERY_CHOICE }).files;
}

/** The builder's exact serialized recipe, whose digest each build part measured. */
export function reviewedBatteryTree(report: Partial<BuildReport>): readonly InventoryEntry[] | null {
    if (typeof report.batteryRecipe !== 'string' || sha256(Buffer.from(report.batteryRecipe)) !== report.recipeSha256) return null;
    try {
        const recipe = JSON.parse(report.batteryRecipe);
        if (recipe?.version !== 1 || !Array.isArray(recipe.tree)) return null;
        const tree: InventoryEntry[] = recipe.tree;
        for (const [name, bytes] of batteryRecipes()) {
            const entries = tree.filter(item => item.path === `etc/overseer/${name}`);
            const entry = entries[0];
            if (entries.length !== 1 || entry.type !== 'file' || entry.length !== bytes.byteLength || entry.sha256 !== sha256(bytes)) return null;
        }
        return tree;
    } catch { return null; }
}

export const batteryTreeDigest = (tree: readonly InventoryEntry[]) => sha256(Buffer.from(JSON.stringify(tree)));

export function batteryBootInputs(built: string, launcher: PublishedLauncher, stubDigest = batteryStubDigest) {
    return publishedBootInputs(built, launcher, report => reviewedBatteryVariant(report.variant, stubDigest) && reviewedBatteryTree(report) !== null &&
        report.builds?.every(build => Array.isArray(build.receipts) && build.receipts.length > 0 && build.receipts.every(part => part.recipeSha256 === report.recipeSha256)) === true, 'battery');
}
