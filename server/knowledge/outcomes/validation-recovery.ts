import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { artifact, digest, readArtifact } from '../../store/readback-evidence';
import { recovery } from '../sharing/methods';
import { recordObservedAction, type CheckResult } from './observed';

/** Only called inside the accepted validation read-back transaction, after ownership and native receipt checks. */
export function observeRecovery(store:Store,job:TicketJob,original:string,reader:string,path:string,checkpoint:string) {
    const step=job.steps.at(-1);
    if (!store.state.knowledge?.enabled || step?.stage!=='validate' || step.workerId!==reader || step.result.commit!==job.head ||
        step.result.outcome!=='passed' || original===reader || !step.result.receipts.some(r=>r.action==='validation-readback' &&
            r.target===original && r.verified && !r.uncertain)) return;
    const stopped=store.state.workLog?.find(w=>w.id===original && w.status==='failed' && w.requestId===job.id && w.stage==='github-validate');
    const fresh=store.state.workLog?.find(w=>w.id===reader && w.status==='completed' && w.requestId===job.id && w.stage===recovery.stage);
    if (!stopped?.sessionId || !fresh?.sessionId || fresh.sessionId===stopped.sessionId) return;
    let check:CheckResult={result:'unknown',reason:'The original proof could not be read.'};
    let change=digest(checkpoint);
    try {
        const proof=JSON.parse(readArtifact(store,path).bytes.toString()), a=proof.assessment;
        if (proof.originalWorkId!==original || proof.readerId!==reader || proof.readerSessionId!==fresh.sessionId ||
            proof.originalSessionId!==stopped.sessionId || digest(a)!==step.nativeResultSha256 || a.outcome!=='passed' ||
            !a.checksVerified || !a.completeNativeExecution || !a.effectsVerified || a.commit!==job.head ||
            a.checkpointSha256!==checkpoint || !proof.evidenceDigests.some((f:{sha256:string})=>f.sha256===checkpoint)) return;
        const logs=step.result.evidence.filter(e=>e.kind==='checks' && e.commit===job.head && e.path!==path)
            .map(e=>proof.evidenceDigests.find((f:{path:string})=>f.path===e.path));
        if (!logs.length || logs.some(f=>!f)) return;
        change=digest(logs.map(f=>f.sha256).sort());
        const intact=proof.evidenceDigests.every((f:ReturnType<typeof artifact>)=>isDeepStrictEqual(f,artifact(store,f.path)));
        check=intact ? {result:'confirmed',reason:'The stopped checkpoint and independent read-back match the retained checks.'} :
            {result:'contradicted',reason:'Recovered evidence changed before acceptance.'};
    } catch { /* Unreadable evidence cannot confirm a recovery. */ }
    recordObservedAction(store,recovery,{subject:{kind:'job',id:job.id},assignmentId:reader,eventId:'validation-readback:'+reader,
        inputSha256:digest([job.head,checkpoint]),resultSha256:digest(step.result),source:'checkpoint:'+checkpoint,
        delivery:{head:job.head,change},...check});
}
