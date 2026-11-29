import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import { existsSync, readdirSync, readFileSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from 'vitest';
import { tempDir } from './runner-world';

const BUILD = resolve(__dirname, '../../../scripts/build-guest-launcher.mjs');
const load = (): Promise<any> => import(pathToFileURL(BUILD).href);
const REPOSITORY = resolve(__dirname, '../../..');
const ENTITLED = '<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "https://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict><key>com.apple.security.virtualization</key><true/></dict></plist>';

/** A command runner that records every call, writes a binary for each compile and answers codesign. */
function fakeExecute({ entitlements = ENTITLED, onCompile }: { entitlements?: string | ((file: string) => string); onCompile?: (output: string) => void } = {}) {
    const calls: string[][] = [];
    const execute = (command: string, args: string[]) => {
        calls.push([command, ...args]);
        if (command === 'xcrun' && args[0] === 'swiftc' && args[1] === '--version') return 'swift-driver version: 1.120.5 Apple Swift version 6.1.2\nTarget: arm64-apple-macosx15.0\n';
        if (command === 'xcrun' && args.includes('--show-sdk-version')) return '15.5\n';
        if (command === 'xcrun' && args.includes('swiftc')) { const output = args[args.length - 1]; writeFileSync(output, 'compiled guest launcher'); onCompile?.(output); return ''; }
        if (command === 'codesign' && args[0] === '-d') return typeof entitlements === 'string' ? entitlements : entitlements(args.at(-1)!);
        return '';
    };
    return { calls, execute };
}
const host = { platform: 'darwin', arch: 'arm64' };

test('the compile uses the fixed source order, the pinned target and the Virtualization framework', async () => {
    const build = await load();
    const names = build.PRODUCTION_SOURCES.map((path: string) => path.split('/').pop());
    expect(names).toEqual(['Diagnostics.swift', 'LaunchDescription.swift', 'Digests.swift', 'MachineConfiguration.swift', 'DeviceInventory.swift', 'MachineRun.swift', 'main.swift']);
    expect(build.swiftcArgs(['/a.swift', '/b.swift'], '/out')).toEqual(['--sdk', 'macosx', 'swiftc', '-O', '-whole-module-optimization', '-swift-version', '5',
        '-target', 'arm64-apple-macos15.0', '-framework', 'Virtualization', '/a.swift', '/b.swift', '-o', '/out']);
    expect(build.swiftcArgs(['/a.swift'], '/out', { selfTest: true })).toContain('-parse-as-library');
    // The self-test shares construction and comparison, not the entry, measurement or lifecycle.
    expect(build.SELF_TEST_SOURCES.map((path: string) => path.split('/').pop())).toEqual(['Diagnostics.swift', 'LaunchDescription.swift', 'MachineConfiguration.swift', 'DeviceInventory.swift', 'DeviceInventorySelfTest.swift']);
    for (const path of [...build.PRODUCTION_SOURCES, ...build.SELF_TEST_SOURCES, build.ENTITLEMENTS]) expect(existsSync(path), path).toBe(true);
});

test('signing is ad hoc with the hardened runtime and the repository entitlements, and is verified strictly', async () => {
    const build = await load();
    expect(build.codesignSignArgs('/f')).toEqual(['--force', '--sign', '-', '--options', 'runtime', '--entitlements', build.ENTITLEMENTS, '/f']);
    expect(build.codesignVerifyArgs('/f')).toEqual(['--verify', '--strict', '/f']);
    expect(build.codesignEntitlementsArgs('/f')).toEqual(['-d', '--entitlements', '-', '--xml', '/f']);
    // The committed entitlements file itself holds exactly the one key.
    expect(build.parseEntitlements(readFileSync(build.ENTITLEMENTS, 'utf8'))).toEqual({ 'com.apple.security.virtualization': true });
});

test('the entitlements must be exactly the virtualization key as the Boolean true', async () => {
    const { parseEntitlements } = await load();
    expect(parseEntitlements(ENTITLED)).toEqual({ 'com.apple.security.virtualization': true });
    const wrap = (inner: string) => `<?xml version="1.0" encoding="UTF-8"?><plist version="1.0"><dict>${inner}</dict></plist>`;
    for (const [xml, reason] of [
        ['', /no entitlements/],
        ['   ', /no entitlements/],
        [wrap(''), /0 entitlements/],
        [wrap('<key>com.apple.security.virtualization</key><false/>'), /Boolean true/],
        [wrap('<key>com.apple.security.virtualization</key><string>true</string>'), /Boolean true/],
        [wrap('<key>com.apple.security.virtualization</key><integer>1</integer>'), /Boolean true/],
        [wrap('<key>com.apple.security.virtualization</key><true/><key>com.apple.security.network.client</key><true/>'), /2 entitlements/],
        [wrap('<key>com.apple.security.get-task-allow</key><true/>'), /not com.apple.security.virtualization/],
        [wrap('<key>com.apple.security.virtualization</key><dict><key>x</key><true/></dict>'), /Boolean true/],
        [wrap('junk<key>com.apple.security.virtualization</key><true/>'), /other than keys/],
        ['<plist version="1.0"><array/></plist>', /one plist dictionary/],
    ] as const) expect(() => parseEntitlements(xml), xml).toThrow(reason);
});

test('the destination must be absolute, in an existing folder physically outside the repository, and new', async () => {
    const { resolveOutput } = await load();
    const base = tempDir();
    expect(resolveOutput(join(base, 'guest-launcher'))).toBe(join(realpathSync(base), 'guest-launcher'));
    expect(() => resolveOutput('relative/guest-launcher')).toThrow(/absolute/);
    expect(() => resolveOutput(join(base, 'missing', 'guest-launcher'))).toThrow(/must exist/);
    expect(() => resolveOutput(join(REPOSITORY, 'guest-launcher'))).toThrow(/outside the repository/);
    expect(() => resolveOutput(join(REPOSITORY, 'scripts', 'guest-launcher'))).toThrow(/outside the repository/);
    // A linked parent that leads into the repository is still inside it.
    symlinkSync(join(REPOSITORY, 'scripts'), join(base, 'linked'));
    expect(() => resolveOutput(join(base, 'linked', 'guest-launcher'))).toThrow(/outside the repository/);
    writeFileSync(join(base, 'taken'), 'someone else');
    expect(() => resolveOutput(join(base, 'taken'))).toThrow(/already exists/);
});

test('a build publishes by exclusive link, verifies the published file and returns its digest', async () => {
    const { buildLauncher } = await load();
    const base = tempDir(), out = join(base, 'guest-launcher');
    const { calls, execute } = fakeExecute();
    const receipt = buildLauncher({ out, execute, ...host });
    expect(receipt).toEqual({
        path: join(realpathSync(base), 'guest-launcher'),
        sha256: createHash('sha256').update('compiled guest launcher').digest('hex'),
        swiftVersion: 'swift-driver version: 1.120.5 Apple Swift version 6.1.2',
        sdkVersion: '15.5', deploymentTarget: 'arm64-apple-macos15.0',
        entitlements: { 'com.apple.security.virtualization': true },
    });
    const staged = calls.find(call => call.includes('-o'))!.at(-1)!;
    expect(calls.map(call => call.slice(0, 2).join(' '))).toEqual([
        'xcrun swiftc', 'xcrun --sdk', 'xcrun --sdk', 'codesign --force', 'codesign --verify', 'codesign -d', 'codesign --verify', 'codesign -d',
    ]);
    // Signing and the first checks run on the staged file, the last two on the published one.
    expect(calls[3].at(-1)).toBe(staged);
    expect(calls[6].at(-1)).toBe(receipt.path);
    expect(readdirSync(base)).toEqual(['guest-launcher']);
});

test('a destination claimed during the build is never replaced, and staging is cleaned up', async () => {
    const { buildLauncher } = await load();
    const base = tempDir(), out = join(base, 'guest-launcher');
    const { execute } = fakeExecute({ onCompile: () => writeFileSync(out, 'competing file') });
    expect(() => buildLauncher({ out, execute, ...host })).toThrow(/could not be claimed: it already exists/);
    expect(readFileSync(out, 'utf8')).toBe('competing file');
    expect(readdirSync(base)).toEqual(['guest-launcher']);
});

test('both signing read-backs allow plist indentation and require the literal key', async () => {
    const { buildLauncher } = await load();
    const key = 'com.apple.security.virtualization';
    const formatted = ENTITLED.replace('<dict>', '<dict>\n    ').replace('<true/>', '\n    <true />\n');
    const good = join(tempDir(), 'guest-launcher');
    expect(buildLauncher({ out: good, execute: fakeExecute({ entitlements: formatted }).execute, ...host }).entitlements).toEqual({ [key]: true });
    for (const failPublished of [false, true]) {
        for (const invalidKey of [` ${key}`, `${key} `, key.replace('security.', 'security. ')]) {
            const base = tempDir(), out = join(base, 'guest-launcher');
            const entitlements = (file: string) => (file === out) === failPublished ? formatted.replace(key, invalidKey) : formatted;
            expect(() => buildLauncher({ out, execute: fakeExecute({ entitlements }).execute, ...host })).toThrow(/not com.apple.security.virtualization/);
            expect(readdirSync(base)).toEqual(failPublished ? ['guest-launcher'] : []);
        }
    }
});

test('wrong entitlements stop the build before anything is published; another host is refused', async () => {
    const { buildLauncher, runSelfTest } = await load();
    const base = tempDir(), out = join(base, 'guest-launcher');
    const extra = ENTITLED.replace('<true/>', '<true/><key>com.apple.security.get-task-allow</key><true/>');
    expect(() => buildLauncher({ out, execute: fakeExecute({ entitlements: extra }).execute, ...host })).toThrow(/2 entitlements/);
    expect(existsSync(out)).toBe(false);
    expect(readdirSync(base)).toEqual([]);
    expect(() => buildLauncher({ out, execute: fakeExecute().execute, platform: 'linux', arch: 'arm64' })).toThrow(/only on macOS arm64/);
    expect(() => runSelfTest({ execute: fakeExecute().execute, platform: 'darwin', arch: 'x64' })).toThrow(/only on macOS arm64/);
});

test('the self-test is built, signed the same way, run, and its failure reported with its output', async () => {
    const { runSelfTest } = await load();
    const ok = fakeExecute();
    const original = ok.execute;
    const passing = (command: string, args: string[]) => command.endsWith('device-inventory-self-test') ? '{"case":"summary","status":"passed"}\n' : original(command, args);
    expect(runSelfTest({ execute: passing, ...host }).output).toBe('{"case":"summary","status":"passed"}\n');
    const failing = (command: string, args: string[]) => {
        if (command.endsWith('device-inventory-self-test')) throw Object.assign(new Error('exit 1'), { stdout: '{"case":"a network device","status":"failed"}\n', stderr: '' });
        return original(command, args);
    };
    expect(() => runSelfTest({ execute: failing, ...host })).toThrow(/a network device/);
    expect(ok.calls.some(call => call.includes('-parse-as-library'))).toBe(true);
});

test('the published file must be one physical, single-link file before any receipt is given', async () => {
    const { buildLauncher } = await load();
    const base = tempDir(), out = join(base, 'guest-launcher');
    // The staged name kept beside the published one leaves two links.
    const kept = { ...fs, unlinkSync: () => {} };
    expect(() => buildLauncher({ out, execute: fakeExecute().execute, files: kept, ...host })).toThrow(/not one regular file/);

    const other = tempDir(), published = join(realpathSync(other), 'guest-launcher');
    const moved = { ...fs, realpathSync: (path: string) => (path === published ? '/elsewhere/guest-launcher' : fs.realpathSync(path)) };
    expect(() => buildLauncher({ out: join(other, 'guest-launcher'), execute: fakeExecute().execute, files: moved, ...host })).toThrow(/not physical/);
});
