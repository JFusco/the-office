// Builds, signs and publishes the Overseer's guest launcher (#794), the Swift binary on Apple's
// Virtualization framework in server/overseer/guest/launcher/. A maintainer's host step on the
// designated Mac. The binary is never committed, and its published SHA-256 is what
// GuestIdentity.launcher.sha256 records. See docs/overseer.md, "Guest backend (in progress)".
//
//   pnpm build:guest-launcher -- --out <absolute path outside the repository>
//   node scripts/build-guest-launcher.mjs --self-test
//
// The build compiles the sources in a fixed order and ad-hoc signs with the hardened runtime and
// exactly the virtualization entitlement, verifying both. It publishes by an exclusive hard link from a
// staging folder on the destination's filesystem, so an existing or concurrently claimed destination is
// never replaced. The published file is verified and hashed again before any receipt is printed.
//
// `--self-test` builds DeviceInventorySelfTest.swift with the shared configuration and comparison
// sources, signs it the same way, runs it and reports its cases.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(import.meta.url);
export const REPOSITORY = resolve(dirname(SCRIPT), '..');
export const LAUNCHER_DIR = resolve(REPOSITORY, 'server/overseer/guest/launcher');
export const ENTITLEMENTS = resolve(LAUNCHER_DIR, 'guest-launcher.entitlements');
export const SELF_TEST = resolve(REPOSITORY, 'tests/host/overseer/guest/DeviceInventorySelfTest.swift');
export const DEPLOYMENT_TARGET = 'arm64-apple-macos15.0';
export const VIRTUALIZATION_ENTITLEMENT = 'com.apple.security.virtualization';

/** The production sources in their fixed compile order, `main.swift` last. */
export const PRODUCTION_SOURCES = Object.freeze(['Diagnostics.swift', 'LaunchDescription.swift', 'Digests.swift', 'MachineConfiguration.swift', 'DeviceInventory.swift', 'MachineRun.swift', 'main.swift']
    .map(name => resolve(LAUNCHER_DIR, name)));
/** The shared configuration and comparison sources, with the self-test entry in place of `main.swift`. */
export const SELF_TEST_SOURCES = Object.freeze([...['Diagnostics.swift', 'LaunchDescription.swift', 'MachineConfiguration.swift', 'DeviceInventory.swift']
    .map(name => resolve(LAUNCHER_DIR, name)), SELF_TEST]);

/** `xcrun` arguments for one compile; a self-test is parsed as a library so its `@main` is the entry. */
export function swiftcArgs(sources, output, { selfTest = false } = {}) {
    return ['--sdk', 'macosx', 'swiftc', '-O', '-whole-module-optimization', '-swift-version', '5', '-target', DEPLOYMENT_TARGET,
        '-framework', 'Virtualization', ...(selfTest ? ['-parse-as-library'] : []), ...sources, '-o', output];
}
export const codesignSignArgs = file => ['--force', '--sign', '-', '--options', 'runtime', '--entitlements', ENTITLEMENTS, file];
export const codesignVerifyArgs = file => ['--verify', '--strict', file];
export const codesignEntitlementsArgs = file => ['-d', '--entitlements', '-', '--xml', file];

/**
 * The entitlements `codesign -d --entitlements - --xml` printed, which must be exactly
 * `com.apple.security.virtualization` as the Boolean true. Empty output, any other key, a nested value,
 * or a string or number in place of the Boolean is refused.
 */
export function parseEntitlements(xml) {
    if (typeof xml !== 'string' || !xml.trim()) throw new Error('codesign printed no entitlements');
    const outer = /^\s*(?:<\?xml[^>]*\?>)?\s*(?:<!DOCTYPE[^>]*>)?\s*<plist version="1\.0">\s*<dict>([\s\S]*)<\/dict>\s*<\/plist>\s*$/.exec(xml);
    if (!outer) throw new Error('the entitlements are not one plist dictionary');
    const body = outer[1].trim();
    const entries = [...body.matchAll(/<key>([^<]*)<\/key>\s*(<true\s*\/>|<false\s*\/>|<string>[^<]*<\/string>|<integer>[^<]*<\/integer>|<real>[^<]*<\/real>|<(array|dict)>[\s\S]*?<\/\3>|<(array|dict)\s*\/>)/g)];
    let consumed = 0;
    for (const entry of entries) {
        if (body.slice(consumed, entry.index).trim()) throw new Error('the entitlements hold something other than keys and values');
        consumed = entry.index + entry[0].length;
    }
    if (body.slice(consumed).trim()) throw new Error('the entitlements hold something other than keys and values');
    if (entries.length !== 1) throw new Error(`the launcher holds ${entries.length} entitlements, not exactly ${VIRTUALIZATION_ENTITLEMENT}`);
    const [, key, value] = entries[0];
    if (key !== VIRTUALIZATION_ENTITLEMENT) throw new Error(`the launcher's entitlement is ${key}, not ${VIRTUALIZATION_ENTITLEMENT}`);
    if (!/^<true\s*\/>$/.test(value)) throw new Error(`${VIRTUALIZATION_ENTITLEMENT} must be the Boolean true`);
    return Object.freeze({ [key]: true });
}

/**
 * The physical destination: an absolute path whose existing parent resolves outside the physical
 * repository, and which does not exist yet.
 */
export function resolveOutput(out, { files = fs, repository = REPOSITORY } = {}) {
    if (typeof out !== 'string' || !isAbsolute(out) || resolve(out) !== out || out.endsWith(sep)) throw new Error('--out must be an absolute, normalized file path');
    let parent;
    try { parent = files.realpathSync(dirname(out)); }
    catch { throw new Error(`--out's folder ${dirname(out)} must exist`); }
    const repo = files.realpathSync(repository);
    if (parent === repo || parent.startsWith(repo + sep)) throw new Error(`--out must be outside the repository (${repo})`);
    const destination = join(parent, basename(out));
    let exists = true;
    try { files.lstatSync(destination); } catch (error) { if (error?.code === 'ENOENT') exists = false; else throw error; }
    if (exists) throw new Error(`${destination} already exists; the launcher is never replaced`);
    return destination;
}

const run = (execute, command, args) => execute(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');

function requireHost(platform, arch) {
    if (platform !== 'darwin' || arch !== 'arm64') throw new Error(`the guest launcher builds only on macOS arm64, not ${platform} ${arch}`);
}

function versions(execute) {
    return {
        swiftVersion: run(execute, 'xcrun', ['swiftc', '--version']).split('\n').find(line => line.trim()) ?? '',
        sdkVersion: run(execute, 'xcrun', ['--sdk', 'macosx', '--show-sdk-version']).trim(),
        deploymentTarget: DEPLOYMENT_TARGET,
    };
}

function signAndVerify(execute, file) {
    run(execute, 'codesign', codesignSignArgs(file));
    run(execute, 'codesign', codesignVerifyArgs(file));
    return parseEntitlements(run(execute, 'codesign', codesignEntitlementsArgs(file)));
}

/** Compiles, signs, verifies and publishes; returns the receipt only after the published file is verified. */
export function buildLauncher({ out, execute = execFileSync, files = fs, platform = process.platform, arch = process.arch, repository = REPOSITORY } = {}) {
    requireHost(platform, arch);
    const destination = resolveOutput(out, { files, repository });
    const facts = versions(execute);
    const staging = files.mkdtempSync(join(dirname(destination), '.guest-launcher-'));
    try {
        const staged = join(staging, 'guest-launcher');
        run(execute, 'xcrun', swiftcArgs(PRODUCTION_SOURCES, staged));
        signAndVerify(execute, staged);
        try { files.linkSync(staged, destination); }
        catch (error) { throw new Error(`${destination} could not be claimed: ${error?.code === 'EEXIST' ? 'it already exists' : error?.message}`); }
        files.unlinkSync(staged);
        const stat = files.lstatSync(destination);
        if (!stat.isFile() || stat.nlink !== 1) throw new Error(`${destination} is not one regular file after publishing`);
        if (files.realpathSync(destination) !== destination) throw new Error(`${destination} is not physical after publishing`);
        const entitlements = signAndVerifyPublished(execute, destination);
        return Object.freeze({ path: destination, sha256: sha256(files.readFileSync(destination)), ...facts, entitlements });
    } finally {
        files.rmSync(staging, { recursive: true, force: true });
    }
}

function signAndVerifyPublished(execute, file) {
    run(execute, 'codesign', codesignVerifyArgs(file));
    return parseEntitlements(run(execute, 'codesign', codesignEntitlementsArgs(file)));
}

/** Builds and runs the native device-inventory self-test; returns its output, or throws with it. */
export function runSelfTest({ execute = execFileSync, files = fs, platform = process.platform, arch = process.arch } = {}) {
    requireHost(platform, arch);
    const staging = files.mkdtempSync(join(files.realpathSync(tmpdir()), 'guest-inventory-self-test-'));
    try {
        const binary = join(staging, 'device-inventory-self-test');
        run(execute, 'xcrun', swiftcArgs(SELF_TEST_SOURCES, binary, { selfTest: true }));
        signAndVerify(execute, binary);
        try { return { ...versions(execute), output: run(execute, binary, []) }; }
        catch (error) { throw new Error(`the self-test failed:\n${error?.stdout ?? ''}${error?.stderr ?? ''}`); }
    } finally {
        files.rmSync(staging, { recursive: true, force: true });
    }
}

if (process.argv[1] && resolve(process.argv[1]) === SCRIPT) {
    const args = process.argv.slice(2).filter(arg => arg !== '--');
    try {
        if (args.length === 1 && args[0] === '--self-test') {
            const result = runSelfTest();
            process.stdout.write(result.output);
            console.error(JSON.stringify({ swiftVersion: result.swiftVersion, sdkVersion: result.sdkVersion, deploymentTarget: result.deploymentTarget }));
        } else if (args.length === 2 && args[0] === '--out') {
            console.log(JSON.stringify(buildLauncher({ out: args[1] })));
        } else {
            throw new Error('usage: build-guest-launcher.mjs --out <absolute path> | --self-test');
        }
    } catch (error) {
        console.error(`The guest launcher was not built: ${error instanceof Error ? error.message : String(error)}`);
        process.exitCode = 1;
    }
}
