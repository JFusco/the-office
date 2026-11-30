import { isDeepStrictEqual } from 'node:util';
import type { WorkTime } from '../../src/shared';
import { digest } from '../store/readback-evidence';
import { readCodexRollout, codexHome } from './codex-rollout-file';
import { nativeFileIdentity, strictCodexFamily, type NativeThread } from './strict-codex-family';
import { attributedThread } from './attributed-thread';
import { codexUsage } from './run-usage';

interface Seal { worker: string; claim: string; session: string; rootSha256: string; guardian: string; guardianSha256: string; usage: string; cost: string }

/** The receipt identifies both billed roles; authorization uses only the verified original writer's role. */
export class WriterAttribution {
    private constructor(private readonly workerDigest: string, private readonly model: string, private readonly effort: string, private readonly sources: NativeThread[]) {}
    matches(worker: WorkTime, model: string, effort: string) {
        return this.workerDigest === digest(worker) && this.model === model && this.effort === effort &&
            this.sources.every(s => nativeFileIdentity(s.path) === s.identity);
    }
    static async read(worker: WorkTime, seal: Seal, home = codexHome()) {
        const before = digest(worker);
        const accounting = worker.accounting, model = worker.requestedModel, effort = worker.requestedEffort;
        if (!model || !effort || !accounting || worker.provider !== 'codex' || worker.status !== 'completed' ||
            worker.id !== seal.worker || worker.claimId !== seal.claim || worker.sessionId !== seal.session ||
            accounting.evidenceId !== 'codex:' + seal.session || accounting.provenance !== 'live' ||
            accounting.sourceSha256 !== seal.rootSha256 || digest(accounting.usage) !== seal.usage || digest(accounting.cost) !== seal.cost)
            throw new Error('Original writer accounting or valuation changed');
        const family = await strictCodexFamily(home,seal.session,worker.startedAt);
        const [guardian] = family.children;
        if (family.root.path !== accounting.sourcePath || family.children.length !== 1 || guardian.id !== seal.guardian ||
            guardian.parent !== seal.session) throw new Error('Original native thread family changed');
        const root = await readCodexRollout(family.root.path), child = await readCodexRollout(guardian.path);
        if ('reason' in root || 'reason' in child || root.sha256 !== seal.rootSha256 || child.sha256 !== seal.guardianSha256)
            throw new Error('Original native writer or guardian bytes changed');
        const writer = attributedThread(root.text,family.root,'writer',model,effort);
        const approval = attributedThread(child.text,guardian,'guardian','codex-auto-review','low');
        if (writer.cliVersion !== '0.171.0' || approval.cliVersion !== writer.cliVersion) throw new Error('Unknown native writer or guardian version');
        const requests = [...writer.requests,...approval.requests];
        const aggregate = {...writer,requests,models:[...new Set([...writer.models,...approval.models])],efforts:[...new Set([...writer.efforts,...approval.efforts])]};
        if (new Set(requests.map(r=>r.responseId)).size !== requests.length || !isDeepStrictEqual(codexUsage(aggregate),accounting.usage))
            throw new Error('The original complete usage no longer matches the verified threads');
        const receipt = new WriterAttribution(before,model,effort,[family.root,guardian]);
        if (!receipt.matches(worker,model,effort)) throw new Error('Original writer changed during native read-back');
        return receipt;
    }
}
