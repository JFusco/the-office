import { lstatSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { attemptTimestamp, type Run } from './provider-evidence';
import { zipInventory } from './zip-inventory';
import { logArchiveLimit, type WorkflowAuditTransport } from './transport';
import type { originalWorkflowEvidence } from './original-evidence';

export function localCacheRoot() {
    return process.env.XDG_CACHE_HOME ? join(process.env.XDG_CACHE_HOME, 'gh') : join(homedir(), '.cache', 'gh');
}

export async function attemptArchive(transport: WorkflowAuditTransport, run: Run) {
    const read = await transport.binary('actions/runs/' + run.id + '/attempts/' + run.run_attempt + '/logs', logArchiveLimit);
    if ('reason' in read) return read;
    const inventory = zipInventory(read.value.bytes);
    const archive = { sha256: read.value.sha256, size: read.value.bytes.length };
    return inventory ? { value: { ...archive, ...inventory } } : { reason: 'invalid-zip' as const, archive };
}

type Original = ReturnType<typeof originalWorkflowEvidence>;

export function originalCacheObservation(original: Original, cacheRoot: string, run: Run, attempts: Run[], latest: number,
    provider: Awaited<ReturnType<typeof attemptArchive>>) {
    const unavailable = (reason: string) => ({ cache: { disposition: reason }, assertCurrent() {} });
    if (!('id' in original.worker)) return unavailable('attempt-linkage-unavailable');
    const historical = original.cache?.environment.split('\n');
    if (!original.cache || !historical || historical.length !== 3 || historical[2] !== '' ||
        !isAbsolute(historical[0] || historical[1]) ||
        resolve(historical[0] ? join(historical[0], 'gh') : join(historical[1], '.cache', 'gh')) !== cacheRoot)
        return unavailable('historical-cli-or-cache-root-unconfirmed');

    const timestamps = attempts.map(attemptTimestamp), timestamp = attemptTimestamp(run);
    if (attempts.length !== latest || timestamps.some(value => value === undefined)) return unavailable('attempt-inventory-unavailable');
    if (timestamps.filter(value => value === timestamp).length !== 1) return unavailable('ambiguous-attempt-cache-key');

    const name = 'run-log-' + run.id + '-' + timestamp + '.zip', path = join(cacheRoot, name);
    const read = () => {
        try {
            if (!isAbsolute(cacheRoot) || !lstatSync(cacheRoot).isDirectory() || realpathSync(cacheRoot) !== cacheRoot)
                return { reason: 'not-owned' } as const;
        } catch (error) {
            return { reason: (error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'unreadable' } as const;
        }
        return readBoundedBytesNoFollowSync(path, logArchiveLimit);
    };
    const initial = read();
    if (!('bytes' in initial)) {
        if (initial.reason === 'missing') return unavailable('missing-local-cache');
        if (initial.reason === 'changed') return unavailable('cache-changed');
        return unavailable('unsafe-or-unreadable-cache');
    }
    const { birthtimeMs, mtimeMs } = initial.identity;
    const start = Date.parse(original.worker.startedAt), end = Date.parse(original.worker.endedAt);
    const local = { name, sha256: initial.sha256, size: initial.bytes.length,
        createdAt: new Date(birthtimeMs).toISOString(), modifiedAt: new Date(mtimeMs).toISOString(),
        cliVersion: original.cache.version, witnesses: original.cache.witnesses };
    const withLocal = (disposition: string) => ({
        cache: { disposition, local },
        assertCurrent() {
            const current = read();
            if (!('bytes' in current) || current.sha256 !== initial.sha256 || !isDeepStrictEqual(current.identity, initial.identity))
                throw new Error('Original workflow cache evidence changed during audit');
        },
    });
    if (!(birthtimeMs >= start && birthtimeMs <= end && mtimeMs >= start && mtimeMs <= end)) return withLocal('cache-timing-mismatch');
    if ('archive' in provider && provider.archive && provider.archive.sha256 !== initial.sha256) return withLocal('cache-byte-mismatch');
    if (!('value' in provider) || !provider.value) return withLocal(provider.reason === 'invalid-zip' ? 'invalid-zip' : 'provider-archive-unavailable');
    if (initial.sha256 !== provider.value.sha256) return withLocal('cache-byte-mismatch');
    return withLocal(provider.value.count === 0 ? 'verified-empty' : 'verified-nonempty');
}
