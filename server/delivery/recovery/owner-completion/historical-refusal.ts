import { realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { ownedPath } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { scanClaudeToolRecords } from '../../../workers/claude-tool-inventory';
import { accountKey } from '../../../workers/quota/account';
import { classifyRefusal } from '../../../workers/quota/refusal';
import type { readWriterReceipts } from '../../attempts/quota/original-receipts';
import { verifyHistoricalCandidate } from './historical-candidate';

function nativeSnapshot(root: string, work: WorkTime, cwd: string) {
    try {
        const uid = process.getuid?.();
        if (uid === undefined || root !== realpathSync(root) || !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(work.id))
            throw new Error();
        const path = resolve(root, cwd.replace(/[^a-zA-Z0-9-]/g, '-'), work.id + '.jsonl');
        const access = {dataRoot:root}, ancestry = ownedPath(access, path);
        const read = readBoundedBytesNoFollowSync(path, 8 * 1024 * 1024, uid);
        if (!('bytes' in read) || root !== realpathSync(root) || !isDeepStrictEqual(ancestry, ownedPath(access, path)))
            throw new Error();
        const rows = read.bytes.toString('utf8').trimEnd().split('\n').map(line => JSON.parse(line));
        if (rows.some(row => !row || typeof row !== 'object' || Array.isArray(row))) throw new Error();
        return {rows, sha256:read.sha256};
    } catch {
        throw new Error('Missing, invalid or changed original native refusal transcript.');
    }
}

/** Read one historical session at its terminal time. Only digests and the no-tool conclusion enter the receipt. */
export function historicalRefusal(store: Store, job: TicketJob, work: WorkTime, packet: ReturnType<typeof readWriterReceipts>,
    root = resolve(homedir(), '.claude', 'projects')) {
    const at = typeof packet.at === 'string' ? Date.parse(packet.at) : NaN;
    if (!(Date.parse(work.startedAt) <= at && at <= Date.parse(work.endedAt)))
        throw new Error('Original terminal receipt time is missing or outside the worker lifetime.');
    const {rows, sha256} = nativeSnapshot(root, work, job.worktree);
    const owner = rows.find(row => row.type === 'session-owner');
    const account = accountKey(owner?.accountUuid, owner?.organizationUuid);
    try {
        if (!account || classifyRefusal(account, store.project.id, work.id, job.worktree, packet.result, new Date(at), rows)?.replaySafe !== true)
            throw new Error();
        const inventory = scanClaudeToolRecords(rows, work.id, cwd => cwd === job.worktree);
        if (inventory.calls.size || inventory.outputs.size) throw new Error();
    } catch {
        throw new Error('Missing original proof that the writer refused before using tools.');
    }
    verifyHistoricalCandidate(store, job, work, rows);
    return {refusal:{source:'historical-native' as const, at:new Date(at).toISOString(), replaySafe:true as const},
        receipts:{...packet.hashes, native:sha256}};
}
