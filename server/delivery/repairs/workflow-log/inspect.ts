import { lstatSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import type { BinaryFileIdentity } from '../../../workers/binary-write-observation';
import { logArchiveLimit } from '../../recovery/workflow-audit/transport';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { checkPrivateLogFile, logDestination } from './destination';
import { ownerSchema, receiptSchema } from './receipt';

function sameIdentity(actual: BinaryFileIdentity | undefined, expected: BinaryFileIdentity | undefined) {
    return !!actual && !!expected && actual.dev === expected.dev && actual.ino === expected.ino && actual.size === expected.size;
}

function readPrivateFile(path: string, limit: number) {
    const read = readBoundedBytesNoFollowSync(path, limit, process.getuid!());
    if ('bytes' in read) checkPrivateLogFile(path, read.identity);
    return read;
}

export function inspectWorkflowLog(store: Store, job: TicketJob): { reason: string; bytes?: Buffer; drift?: string; captureLaunch?: 'not-started' } {
    const ref = job.ciDiagnosticInput;
    if (!ref) return { reason: 'no-receipt' };
    const owner = ref.state === 'selection-gap' ? ref : ref.owner;
    if (ref.version !== 1 || !owner || owner.job !== job.id || owner.project !== store.project.id ||
        owner.repository !== store.project.repository || owner.merge !== job.mergeCommit) return { reason: 'owner-mismatch' };
    if (ref.state === 'selection-gap') return { reason: ref.reason };
    if (ref.state === 'refused') return { reason: ref.reason === 'unsafe-destination' && ownerSchema.safeParse(ref.owner).success ?
        ref.reason : 'owner-mismatch' };
    if (ref.state !== 'complete') return { reason: 'incomplete-reservation' };
    try {
        const paths = logDestination(store.dataRoot, owner as typeof ref.owner);
        const read = readPrivateFile(paths.receipt, 8192);
        if (!('bytes' in read) || read.sha256 !== ref.receiptSha256)
            return { reason: 'missing-receipt-evidence' };
        const r = receiptSchema.parse(JSON.parse(read.bytes.toString()));
        if (!isDeepStrictEqual(owner, r.owner) || r.disposition !== ref.disposition) return { reason: 'receipt-mismatch' };
        paths.check();
        const w = r.writer;
        if (r.disposition === 'unknown') {
            // Version 1 records the executable before calling the runner for either launch.
            if (r.reason === 'executable-uncertain' && r.before === 'absent' && !r.executable && !w) {
                const archive = lstatSync(paths.archive, { throwIfNoEntry: false });
                paths.check();
                return archive ? { reason: r.reason, drift: 'archive-present-after-refusal' } :
                    { reason: r.reason, captureLaunch: 'not-started' };
            }
            const baseline = w?.named;
            if (!baseline) return { reason: r.reason };
            try {
                const current = baseline.sha256 ? readPrivateFile(paths.archive, logArchiveLimit) : undefined;
                const same = current ? 'bytes' in current && sameIdentity(current.identity, baseline.identity) &&
                    current.sha256 === baseline.sha256 : sameIdentity(checkPrivateLogFile(paths.archive), baseline.identity);
                paths.check();
                if (same) return { reason: r.reason };
            } catch { /* A failed comparison leaves the original refusal intact. */ }
            return { reason: r.reason, drift: 'retained-writer-evidence-differs' };
        }
        try {
            const a = readPrivateFile(paths.archive, logArchiveLimit);
            paths.check();
            if ('bytes' in a && sameIdentity(a.identity, w?.final) && a.sha256 === w?.sha256)
                return { reason: 'observed', bytes: a.bytes };
        } catch { /* Private retained archive evidence is unavailable. */ }
        return { reason: 'missing-archive-evidence' };
    } catch { return { reason: 'missing-receipt-evidence' }; }
}
