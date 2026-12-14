import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { ReleaseIdentity } from '../office/release-identity';
import { installedPins } from './display-release';
import { deployPaths } from '../release/deploy-paths';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { displaySpec, DISPLAY_INPUT, DISPLAY_PROBE, knownDisplay, type DisplayReading } from './display-check';

const stat = (path: string) => lstatSync(path, { throwIfNoEntry: false });

/** Private display configuration must name each JSON object member once. */
export function parseUniqueJson(text: string): unknown {
    const value: unknown = JSON.parse(text);
    const objects: Set<string>[] = [];
    // JSON.parse has checked the grammar. A string followed by a colon is a
    // member name, and matching whole strings keeps their contents out of the scan.
    for (const [token, name, colon] of text.matchAll(/[{}]|("(?:[^"\\]|\\.)*")(\s*:)?/g)) {
        if (token === '{') objects.push(new Set());
        else if (token === '}') objects.pop();
        else if (colon) {
            const key: string = JSON.parse(name);
            const members = objects.at(-1)!;
            if (members.has(key)) throw new SyntaxError('Duplicate JSON object member');
            members.add(key);
        }
    }
    return value;
}

/** Local, revocable opt-in. No filenames, test inputs, commands or expected outputs are configurable. */
export function selectedDisplay(data: string): string | undefined {
    try {
        const dir = join(data, 'overlord'), uid = process.getuid?.();
        if (uid === undefined) return;
        for (const path of [data, dir]) {
            const entry = stat(path);
            if (!entry?.isDirectory() || entry.uid !== uid || entry.mode & 0o022) return;
        }
        const file = join(dir, 'display-check.json'), before = stat(file);
        if (!before?.isFile() || (before.mode & 0o7777) !== 0o600 || before.uid !== uid || before.nlink !== 1) return;
        const read = readBoundedBytesNoFollowSync(file, 512, uid);
        if (!('bytes' in read) || read.identity.dev !== before.dev || read.identity.ino !== before.ino ||
            read.identity.ctimeMs !== before.ctimeMs || stat(join(dir, 'PAUSE')) || stat(deployPaths(data).stop)) return;
        const flag = parseUniqueJson(read.bytes.toString('utf8'));
        if (!flag || typeof flag !== 'object' || !('probe' in flag)) return;
        const spec = displaySpec(flag.probe);
        if (spec && isDeepStrictEqual(flag, { version: 1, probe: spec.probe })) return spec.probe;
    } catch { /* Disabled until a valid, private selection can be read. */ }
}

export function displayEnabled(data: string, probe: string = DISPLAY_PROBE): boolean {
    return selectedDisplay(data) === probe;
}

type Loaded = { hash: string; manifest: readonly { path: string; hash: string }[] };
export type { DisplayReading };

/** Only run the selector imported with this process, against its startup manifest. */
export function readDisplay(data: string, loaded: Loaded, identity: () => ReleaseIdentity,
    renderSummary?: (input: typeof DISPLAY_INPUT) => string, root?: string): DisplayReading | null {
    const spec = displaySpec(selectedDisplay(data));
    if (!spec) return null;
    try {
        const release = identity(), files = loaded.manifest.filter(f => f.path === spec.file);
        if (release.status !== 'verified' || release.hash !== loaded.hash || files.length !== 1) return null;
        const selector = files[0].hash;
        if (selector !== spec.before && selector !== spec.after) return null;
        const control = spec.control?.read();
        if (spec.control && !isDeepStrictEqual(control, spec.control.expected)) return null;
        const legacy = spec.probe === DISPLAY_PROBE;
        const actual = legacy && renderSummary ? renderSummary(DISPLAY_INPUT) : spec.render();
        const passed = selector === spec.after;
        const pins = root && passed && spec.control ? installedPins(root, spec) : undefined;
        if (!isDeepStrictEqual(actual, passed ? spec.expected : spec.observed) || !displayEnabled(data, spec.probe)) return null;
        const reading: DisplayReading = { release, selector, result: passed ? 'passed' : 'failed',
            ...pins && { comparison: { ...pins, control, observed: actual } },
            ...legacy ? {} : { probe: spec.probe } };
        return knownDisplay(reading) ? reading : null;
    } catch { return null; }
}
