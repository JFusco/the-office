import { isDeepStrictEqual } from 'node:util';
import { lstatSync } from 'node:fs';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import type { BinaryFileIdentity } from '../../../workers/binary-write-observation';
import { logArchiveLimit } from '../../recovery/workflow-audit/transport';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { logDestination } from './destination';
import { receiptSchema } from './receipt';

function sameIdentity(actual: BinaryFileIdentity | undefined, expected: BinaryFileIdentity | undefined) {
    return !!actual && !!expected && actual.dev === expected.dev && actual.ino === expected.ino && actual.size === expected.size;
}

export function inspectWorkflowLog(store: Store, job: TicketJob): { reason: string; bytes?: Buffer; drift?: string } {
    const ref = job.ciDiagnosticInput;
    if (!ref) return { reason: 'no-receipt' };
    const owner = ref.state === 'selection-gap' ? ref : ref.owner;
    if (ref.version !== 1 || !owner || owner.job !== job.id || owner.project !== store.project.id ||
        owner.repository !== store.project.repository || owner.merge !== job.mergeCommit) return { reason: 'owner-mismatch' };
    if (ref.state === 'selection-gap') return { reason: ref.reason };
    if (ref.state !== 'complete') return { reason: 'incomplete-reservation' };
    try {
        const paths = logDestination(store.dataRoot, owner as typeof ref.owner), uid = process.getuid!();
        const read = readBoundedBytesNoFollowSync(paths.receipt, 8192, uid);
        if (!('bytes' in read) || read.sha256 !== ref.receiptSha256 || (lstatSync(paths.receipt).mode & 0o777) !== 0o600)
            return { reason: 'missing-receipt-evidence' };
        const r = receiptSchema.parse(JSON.parse(read.bytes.toString()));
        if (!isDeepStrictEqual(owner, r.owner) || r.disposition !== ref.disposition) return { reason: 'receipt-mismatch' };
        paths.check();
        const w = r.writer;
        if (r.disposition === 'unknown') {
            const baseline = w?.named;
            if (!baseline) return { reason: r.reason };
            try {
                const named = lstatSync(paths.archive, { throwIfNoEntry: false });
                let same = sameIdentity(named, baseline.identity);
                if (same && baseline.sha256) {
                    const current = readBoundedBytesNoFollowSync(paths.archive, logArchiveLimit, uid);
                    same = 'bytes' in current && sameIdentity(current.identity, baseline.identity) && current.sha256 === baseline.sha256;
                }
                paths.check();
                if (same) return { reason: r.reason };
            } catch { /* A failed comparison leaves the original refusal intact. */ }
            return { reason: r.reason, drift: 'retained-writer-evidence-differs' };
        }
        const a = readBoundedBytesNoFollowSync(paths.archive, logArchiveLimit, uid);
        paths.check();
        if ('bytes' in a && ((lstatSync(paths.archive, { throwIfNoEntry: false })?.mode ?? 0) & 0o777) === 0o600 &&
            sameIdentity(a.identity, w?.final) && a.sha256 === w?.sha256) return { reason: 'observed', bytes: a.bytes };
        return { reason: 'missing-archive-evidence' };
    } catch { return { reason: 'missing-receipt-evidence' }; }
}
