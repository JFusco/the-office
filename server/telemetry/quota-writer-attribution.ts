import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { digest } from '../store/readback-evidence';
import { parseWorkerResult } from '../workers/parse-result';
import type { WorkTime } from '../../src/shared';
import { attributedThread } from './attributed-thread';
import { codexHome, readCodexRollout } from './codex-rollout-file';
import { nativeFileIdentity, strictCodexFamily, type NativeThread } from './strict-codex-family';
import { codexUsage } from './run-usage';

interface Receipt {
    worker: string; claim: string; session: string; route: string; cwd: string;
    model: string; effort: string; result: string; root: string;
    guardian: {id: string; sha256: string} | null; usage: string; cost: string;
}

// These versions preserve the request, turn and completion records used below.
const attributedCliVersions = new Set(['0.171.0', '0.177.3']);

async function nativeThread(thread: NativeThread, role: 'writer' | 'guardian', model: string, effort: string) {
    const file = await readCodexRollout(thread.path);
    if ('reason' in file || nativeFileIdentity(thread.path) !== thread.identity)
        throw new Error('Quota writer native evidence is unavailable or changed');
    const usage = attributedThread(file.text,thread,role,model,effort);
    if (!usage.cliVersion || !attributedCliVersions.has(usage.cliVersion) || !usage.requests.length)
        throw new Error('Unsupported or empty quota writer attribution');
    return {file,usage};
}

/** Attribute the charged requests to a completed native writer and any direct approval guardian. */
export class QuotaAttribution {
    private constructor(readonly receipt: Receipt, private sources: NativeThread[], private result: unknown) {}
    matchesResult(result: unknown) { return isDeepStrictEqual(this.result,result); }
    current() { return this.sources.every(s => nativeFileIdentity(s.path) === s.identity); }

    static async read(work: WorkTime, home = codexHome()) {
        const {accounting,requestedModel:model,requestedEffort:effort} = work;
        if (!work.quotaWriter || !work.writerRouteSha256 || !work.claimId || !work.sessionId ||
            work.role !== 'developer' || work.provider !== 'codex' || work.executionStatus !== 'completed' ||
            !model || !effort || !accounting || accounting.provenance !== 'live' ||
            accounting.evidenceId !== 'codex:' + work.sessionId || !accounting.sourceSha256)
            throw new Error('Missing terminal quota writer attribution');
        const family = await strictCodexFamily(home,work.sessionId,work.startedAt);
        if (family.children.length > 1 || family.root.path !== accounting.sourcePath)
            throw new Error('Ambiguous quota writer thread family');
        const writer = await nativeThread(family.root,'writer',model,effort);
        if (writer.file.sha256 !== accounting.sourceSha256) throw new Error('Original billed writer rollout changed');

        const rows = writer.file.text.trim().split('\n').map(line => JSON.parse(line));
        const cwd = rows[0]?.payload?.cwd;
        const completed = rows.filter(row => row.type === 'event_msg' && row.payload?.type === 'task_complete');
        if (typeof cwd !== 'string' || !cwd || completed.length !== 1 || typeof completed[0].payload.last_agent_message !== 'string')
            throw new Error('Expected the original single native writer completion');
        const { result } = parseWorkerResult(completed[0].payload.last_agent_message,z.unknown(),true);
        let guardian: Receipt['guardian'] = null;
        const usage = writer.usage;
        const child = family.children[0];
        if (child) {
            const verified = await nativeThread(child,'guardian','codex-auto-review','low');
            guardian = {id:child.id,sha256:verified.file.sha256};
            usage.requests.push(...verified.usage.requests);
            usage.models = [...new Set([...usage.models,...verified.usage.models])];
            usage.efforts = [...new Set([...usage.efforts,...verified.usage.efforts])];
        }
        if (new Set(usage.requests.map(r => r.responseId)).size !== usage.requests.length ||
            !isDeepStrictEqual(codexUsage(usage),accounting.usage))
            throw new Error('Quota writer attribution disagrees with the complete recorded usage');
        const proof = new QuotaAttribution({worker:work.id,claim:work.claimId,session:work.sessionId,route:work.writerRouteSha256,
            model,effort,cwd,result:digest(result),root:writer.file.sha256,guardian,usage:digest(accounting.usage),cost:digest(accounting.cost)},
            [family.root,...family.children],result);
        if (!proof.current()) throw new Error('Quota writer evidence changed during attribution');
        return proof;
    }
}
