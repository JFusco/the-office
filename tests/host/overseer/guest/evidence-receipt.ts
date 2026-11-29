// The once-only guest evidence run for #803 (coordinator decision 6), on the designated Mac and the shared
// check slot, after the repair and before the focused recheck:
//
//   node --import tsx tests/host/overseer/guest/evidence-receipt.ts <inputs> <published launcher path> <published launcher SHA-256> <new work dir> <receipt path>
//
// It runs image-build-check.ts once and image-boot-check.ts once on that build, reads the signed expiry
// of the staged TUF metadata, binds all of it to the current sources and writes the receipt
// exclusively. It refuses an existing receipt or work folder, so the evidence is never produced twice.
// evidence-receipt-check.ts only verifies the receipt; it never builds or boots.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { publishedLauncher } from '../../../../server/overseer/guest/image/build-image';
import { SIGSTORE_INPUTS } from '../../../../server/overseer/guest/image/image-inputs';
import { evidenceSources } from './evidence-sources';

const REPOSITORY = resolve(import.meta.dirname, '../../../..');
export const TUF_EXPIRY_ROLES = Object.freeze(['sigstore-timestamp', 'sigstore-snapshot', 'sigstore-targets', 'sigstore-root-16']);

/** The signed version and expiry of each staged TUF object, read from the digest-checked file. */
export function tufExpiries(inputs: string) {
    return TUF_EXPIRY_ROLES.map(role => {
        const input = SIGSTORE_INPUTS.find(item => item.role === role)!;
        const bytes = readFileSync(join(inputs, input.sha256));
        if (bytes.length !== input.length || createHash('sha256').update(bytes).digest('hex') !== input.sha256) throw new Error(`${role} is not the recorded object`);
        const signed = JSON.parse(bytes.toString('utf8')).signed;
        return { role, sha256: input.sha256, version: signed.version, expires: signed.expires };
    });
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
    const [inputArg, launcherPath, launcherSha256, workArg, receiptArg] = process.argv.slice(2);
    if (!inputArg || !launcherPath || !launcherSha256 || !workArg || !receiptArg) {
        console.error('usage: evidence-receipt.ts <inputs> <published launcher path> <published launcher SHA-256> <new work dir> <receipt path>');
        process.exit(64);
    }
    const [inputs, work, receiptPath] = [inputArg, workArg, receiptArg].map(arg => resolve(arg));
    const launcher = publishedLauncher(launcherPath, launcherSha256);
    if (createHash('sha256').update(readFileSync(launcher.path)).digest('hex') !== launcher.sha256) {
        console.error('the published launcher does not match the signing receipt');
        process.exit(65);
    }
    if (existsSync(receiptPath) || existsSync(work)) { console.error('the evidence receipt or its work folder already exists; the evidence run is once-only'); process.exit(65); }
    mkdirSync(work, { mode: 0o700 });
    const run = (script: string, args: string[]) => {
        const result = spawnSync(process.execPath, ['--import', 'tsx', join(REPOSITORY, 'tests/host/overseer/guest', script), ...args],
            { cwd: REPOSITORY, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
        writeFileSync(join(work, `${script}.stderr.log`), result.stderr ?? '', { mode: 0o600 });
        let report: unknown = null;
        try { report = JSON.parse(result.stdout); } catch { /* recorded as null */ }
        return { exit: result.status, signal: result.signal, report };
    };
    const sourcesBefore = evidenceSources(REPOSITORY);
    const build = run('image-build-check.ts', [inputs, join(work, 'build'), launcher.path, launcher.sha256]);
    const boot = run('image-boot-check.ts', [join(work, 'build'), launcher.path, launcher.sha256, join(work, 'boots')]);
    const sources = evidenceSources(REPOSITORY);
    if (JSON.stringify(sources) !== JSON.stringify(sourcesBefore)) { console.error('the sources changed during the evidence run'); process.exit(1); }
    const receipt = {
        version: 1, issue: 803, createdAt: new Date().toISOString(), inputs, work,
        launcher,
        sources, build, boot, tuf: tufExpiries(inputs),
    };
    writeFileSync(receiptPath, `${JSON.stringify(receipt, null, 2)}\n`, { mode: 0o600, flag: 'wx' });
    console.log(JSON.stringify({ receipt: receiptPath, buildExit: build.exit, bootExit: boot.exit }));
    process.exitCode = build.exit === 0 && boot.exit === 0 ? 0 : 1;
}
