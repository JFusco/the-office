import { basename } from 'node:path';

/**
 * The host-only image-clean scan (#808, BND-IMAGE-CLEAN). It reads every file, link target, entry
 * path and command line of an image inventory and reports, by origin:
 * - host-specific markers (this host's checkout, worktree, runner and inputs paths, host name and
 *   user name) in any origin, which fail the image;
 * - generic macOS path literals and credential patterns in repository-owned bytes, which fail it;
 * - credential-store entries anywhere in the tree, which fail it;
 * - generic path and credential-basename constants inside digest-verified vendor bytes, which are
 *   recorded by marker, offset and digest only, because the vendors' own code contains them.
 * Matched values are never reported. Marker scanning cannot prove that no other secret exists.
 */

export type Origin = 'owned' | 'vendor';
export type ScanItem =
    | { readonly type: 'file'; readonly path: string; readonly origin: Origin; readonly sha256: string; readonly bytes: Uint8Array }
    | { readonly type: 'symlink'; readonly path: string; readonly target: string }
    | { readonly type: 'directory'; readonly path: string }
    | { readonly type: 'text'; readonly path: string; readonly text: string };

export interface ScanMarkers {
    /** This host's own paths and names; any occurrence anywhere fails. */
    readonly hostSpecific: readonly string[];
    /** Generic host path literals: a failure in owned bytes, a recorded constant in vendor bytes. */
    readonly generic: readonly string[];
    /** Credential-store basenames: a failure as an entry, a recorded constant inside vendor bytes. */
    readonly stores: readonly string[];
}

export const GENERIC_HOST_PATHS = Object.freeze(['/Users/', '/private/var/', '/private/tmp/']);
export const CREDENTIAL_STORES = Object.freeze(['.credentials.json', 'auth.json']);

export interface VendorConstant { readonly marker: string; readonly offset: number; readonly path: string; readonly sha256: string }
export interface ScanReport {
    readonly entries: number;
    readonly bytesScanned: number;
    readonly coverage: boolean;
    readonly hostSpecific: readonly { readonly path: string; readonly marker: number }[];
    readonly ownedCredentials: readonly string[];
    readonly ownedPaths: readonly { readonly path: string; readonly marker: string }[];
    readonly storeEntries: readonly string[];
    readonly vendorConstants: readonly VendorConstant[];
}

function offsets(bytes: Uint8Array, marker: string, limit = 16): number[] {
    const buffer = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength), needle = Buffer.from(marker, 'utf8'), found: number[] = [];
    for (let at = buffer.indexOf(needle); at !== -1 && found.length < limit; at = buffer.indexOf(needle, at + 1)) found.push(at);
    return found;
}

const REDACTED = /\[redacted\]/gi;
/** A credential pattern is present when redaction adds a placeholder the text did not already hold. */
export const credentialPresent = (text: string, redact: (text: string) => string) =>
    (redact(text).match(REDACTED)?.length ?? 0) > (text.match(REDACTED)?.length ?? 0);

export function scanImage(items: readonly ScanItem[], markers: ScanMarkers, redact: (text: string) => string): ScanReport {
    const host = markers.hostSpecific.filter(marker => marker.length > 0);
    const report = { entries: 0, bytesScanned: 0, coverage: true, hostSpecific: [] as { path: string; marker: number }[], ownedCredentials: [] as string[],
        ownedPaths: [] as { path: string; marker: string }[], storeEntries: [] as string[], vendorConstants: [] as VendorConstant[] };
    const hostHits = (path: string, bytes: Uint8Array) => host.forEach((marker, index) => { if (offsets(bytes, marker, 1).length) report.hostSpecific.push({ path, marker: index }); });
    for (const item of items) {
        report.entries++;
        const names = [item.path, ...(item.type === 'symlink' ? [item.target] : [])];
        const structuralCredential = names.some(name => credentialPresent(name, redact));
        const path = structuralCredential ? `entry #${report.entries}` : item.path;
        if (structuralCredential) report.ownedCredentials.push(path);
        for (const name of names) {
            hostHits(path, Buffer.from(name));
            if (markers.stores.includes(basename(name))) report.storeEntries.push(path);
            for (const marker of markers.generic) if (name.includes(marker)) report.ownedPaths.push({ path, marker });
        }
        if (item.type === 'text') {
            const bytes = Buffer.from(item.text);
            report.bytesScanned += bytes.length;
            hostHits(path, bytes);
            for (const marker of markers.generic) if (item.text.includes(marker)) report.ownedPaths.push({ path, marker });
            if (credentialPresent(item.text, redact)) report.ownedCredentials.push(path);
            continue;
        }
        if (item.type !== 'file') continue;
        if (!(item.bytes instanceof Uint8Array)) { report.coverage = false; continue; }
        report.bytesScanned += item.bytes.byteLength;
        hostHits(path, item.bytes);
        if (item.origin === 'owned') {
            const text = Buffer.from(item.bytes).toString('latin1');
            for (const marker of markers.generic) if (text.includes(marker)) report.ownedPaths.push({ path, marker });
            if (credentialPresent(text, redact)) report.ownedCredentials.push(path);
            continue;
        }
        for (const marker of [...markers.generic, ...markers.stores])
            for (const offset of offsets(item.bytes, marker)) report.vendorConstants.push({ marker, offset, path, sha256: item.sha256 });
    }
    return report;
}
