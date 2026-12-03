import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { artifact, readArtifact, digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';

export function pushArguments(head: string, branch: string, expectedOld?: string) {
    const ref = 'refs/heads/' + branch;
    if (!expectedOld) return ['push','origin',head + ':' + ref];
    if (!/^[a-f0-9]{40}$/.test(expectedOld) || !/^[a-f0-9]{40}$/.test(head) || expectedOld === head)
        throw new Error('An explicit different expected-old SHA is required');
    return ['push','--porcelain',`--force-with-lease=${ref}:${expectedOld}`,'origin',head + ':' + ref];
}

/** Porcelain's blank flag is a real fast-forward. A successful no-op cannot authenticate a write. */
export function forwardUpdate(output: string, head: string, branch: string, expectedOld: string) {
    const updates = output.split(/\r?\n/).filter(s => /^[ =*+!\-]\t/.test(s));
    if (updates.length !== 1) return false;
    const [flag,refs,range] = updates[0].split('\t');
    const match = range?.match(/^([a-f0-9]{4,40})\.\.([a-f0-9]{4,40})$/);
    return flag === ' ' && refs === head + ':refs/heads/' + branch && !!match && expectedOld.startsWith(match[1]) && head.startsWith(match[2]);
}

export function hasForwardReceipt(store: Store, job: Pick<import('../../../src/shared').TicketJob,'id'|'branch'|'worktree'|'freshTarget'|'publishedTargets'|'unsentDraftRecovery'>, head: string, expectedOld: string) {
    const root = resolve(store.dataRoot,'ticket-work',job.id,'push-'+head);
    try {
        const capture = readArtifact(store,resolve(root,'intent.json'));
        const intent = JSON.parse(capture.bytes.toString());
        const fresh = job.freshTarget?.integrated === head ? job.freshTarget : undefined;
        const episode = fresh ?? job.publishedTargets?.find(e => e.forwardResult?.head === head);
        const saved = episode?.forwardResult, proof = episode?.forwardProof;
        const records = [job.unsentDraftRecovery,...(job.publishedTargets || []).map(grant => grant.previousDraft)];
        const draft = records.find(record => record?.input.head === head && record.input.published === expectedOld && record.push?.id === saved?.effect);
        const id = `harness:${job.id}:push:${head}`;
        const push = fresh?.push ?? draft?.push;
        if (!saved || !push || push.id !== saved.effect || push.claim !== saved.claim || saved.effect !== id || saved.intent !== digest(capture.file) ||
            !forwardUpdate(saved.output,head,job.branch,expectedOld) || saved.expectedOld !== expectedOld ||
            episode?.input.published !== expectedOld || intent.version !== 2 || intent.expectedOld !== expectedOld ||
            intent.effectId !== id || !isDeepStrictEqual(intent.command,['git',...pushArguments(head,job.branch,expectedOld)]) ||
            !isDeepStrictEqual(intent.candidate,{head,branch:job.branch,worktree:job.worktree})) return false;
        if (!saved.nativeFiles.some(f => f.path === intent.trace) || saved.nativeFiles.some(f => f.digest !== digest(artifact(store,f.path)))) return false;
        const path = resolve(root,'completion.json');
        if (!existsSync(path)) return !proof;
        const done = readArtifact(store,path), result = JSON.parse(done.bytes.toString());
        return (!proof || proof.path === path && proof.sha256 === done.file.sha256 && proof.ownership === digest(done.file.ownership)) &&
            done.file.sha256 === saved.completionSha && result.effectId === id && result.disposition === 'command-completed' &&
            result.forwardUpdate === true && isDeepStrictEqual(result.intent,capture.file);
    } catch { return false; }
}
