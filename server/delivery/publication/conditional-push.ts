import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readArtifact, digest } from '../../store/readback-evidence';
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

export function hasForwardReceipt(store: Store, job: Pick<import('../../../src/shared').TicketJob,'id'|'branch'|'worktree'|'publishedTargets'>, head: string, expectedOld: string) {
    const root = resolve(store.dataRoot,'ticket-work',job.id,'push-'+head);
    try {
        const capture = readArtifact(store,resolve(root,'intent.json')), done = readArtifact(store,resolve(root,'completion.json'));
        const intent = JSON.parse(capture.bytes.toString()), result = JSON.parse(done.bytes.toString());
        const proof = capture.file, sealed = job.publishedTargets?.find(e => e.forwardProof?.path === done.file.path)?.forwardProof;
        if (!sealed || sealed.sha256 !== done.file.sha256 || sealed.ownership !== digest(done.file.ownership)) return false;
        return intent.version === 2 && intent.expectedOld === expectedOld && intent.effectId === `harness:${job.id}:push:${head}` &&
            result.effectId === intent.effectId && result.disposition === 'command-completed' && result.forwardUpdate === true &&
            isDeepStrictEqual(intent.command,['git',...pushArguments(head,job.branch,expectedOld)]) &&
            isDeepStrictEqual(intent.candidate,{head,branch:job.branch,worktree:job.worktree}) && isDeepStrictEqual(result.intent,proof);
    } catch { return false; }
}
