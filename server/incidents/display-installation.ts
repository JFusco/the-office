import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { blockedSummary } from '../../src/health/blocked-summary';
import type { ReleaseIdentity } from '../office/release-identity';
import { deployPaths } from '../release/deploy-paths';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import {
    DISPLAY_AFTER_SHA256, DISPLAY_BEFORE_SHA256, DISPLAY_EXPECTED, DISPLAY_FILE, DISPLAY_INPUT,
    DISPLAY_PROBE, DISPLAY_REVERSED, knownDisplay, type DisplayReading,
} from './display-check';

const stat = (path: string) => lstatSync(path, { throwIfNoEntry: false });

/** Local, revocable opt-in. No filenames, test inputs, commands or expected outputs are configurable. */
export function displayEnabled(data: string): boolean {
    try {
        const dir = join(data, 'overlord'), uid = process.getuid?.();
        if (uid === undefined) return false;
        for (const path of [data, dir]) {
            const entry = stat(path);
            if (!entry?.isDirectory() || entry.uid !== uid || entry.mode & 0o022) return false;
        }
        const file = join(dir, 'display-check.json'), before = stat(file);
        if (!before?.isFile() || (before.mode & 0o7777) !== 0o600 || before.uid !== uid || before.nlink !== 1) return false;
        const read = readBoundedBytesNoFollowSync(file, 512, uid);
        return 'bytes' in read && read.identity.dev === before.dev && read.identity.ino === before.ino &&
            read.identity.ctimeMs === before.ctimeMs && !stat(join(dir, 'PAUSE')) && !stat(deployPaths(data).stop) &&
            isDeepStrictEqual(JSON.parse(read.bytes.toString('utf8')), { version: 1, probe: DISPLAY_PROBE });
    } catch { return false; }
}

type Loaded = { hash: string; manifest: readonly { path: string; hash: string }[] };
export type { DisplayReading };

/** Only run the selector imported with this process, against its startup manifest. */
export function readDisplay(data: string, loaded: Loaded, identity: () => ReleaseIdentity, render = blockedSummary): DisplayReading | null {
    if (!displayEnabled(data)) return null;
    try {
        const release = identity(), files = loaded.manifest.filter(f => f.path === DISPLAY_FILE);
        if (release.status !== 'verified' || release.hash !== loaded.hash || files.length !== 1) return null;
        const selector = files[0].hash;
        if (selector !== DISPLAY_BEFORE_SHA256 && selector !== DISPLAY_AFTER_SHA256) return null;
        const text = render(DISPLAY_INPUT);
        if (text !== DISPLAY_EXPECTED && text !== DISPLAY_REVERSED) return null;
        const reading: DisplayReading = { release, selector, result: text === DISPLAY_EXPECTED ? 'passed' : 'failed' };
        return knownDisplay(reading) ? reading : null;
    } catch { /* An unproved reading holds the existing signal. */ }
    return null;
}
