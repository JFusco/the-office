import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob, LearningSubject } from '../../../src/shared';
import { artifact, digest, readArtifact } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { validation } from '../sharing/methods';
import { recordObservedAction } from './observed';

type Run = {name:string; command:string[]; exitCode:number};
type Receipt = { job:string; head:string; manifest:string; files:ReturnType<typeof artifact>[]; change:string };
const sealed = new WeakMap<StageResult,Receipt>();

/** Only the harness can seal a completed check set. Worker JSON cannot stand in for this receipt. */
export function sealChecks(store:Store, job:TicketJob, result:StageResult, dir:string, expected:Omit<Run,'exitCode'>[], runs:Run[]) {
    if (!store.state.knowledge?.enabled || result.outcome !== 'passed' || result.commit !== job.head ||
        !runs.length || expected.length !== runs.length || runs.some((r,i)=>r.exitCode !== 0 ||
            expected[i].name !== r.name || !isDeepStrictEqual(expected[i].command,r.command))) return;
    try {
        const manifest = readArtifact(store, resolve(dir,'manifest.json'));
        const value = JSON.parse(manifest.bytes.toString());
        if (value.commit !== job.head || value.worktree !== job.worktree || !isDeepStrictEqual(value.runs,runs)) return;
        const logs = runs.flatMap((run,i)=>{
            const slug = (runs.length > 1 ? (i+1)+'-' : '') + run.name.replace(/[^\w.-]+/g,'_');
            return ['stdout','stderr'].map(stream=>artifact(store,resolve(dir,slug+'.'+stream+'.log')));
        });
        sealed.set(result,{job:job.id,head:job.head,manifest:manifest.file.sha256, files:[manifest.file,...logs],
            change:digest([runs.map(r=>r.command),logs.map(file=>file.sha256)])});
    } catch { /* Optional measurement never changes a validation verdict. */ }
}

export function observeChecks(store:Store, subject:LearningSubject, eventId:string, value:unknown) {
    if (!value || typeof value !== 'object' || subject.kind!=='job') return;
    const result = value as StageResult, receipt = sealed.get(result);
    if (!receipt || receipt.job !== subject.id || receipt.head !== result.commit || result.outcome !== 'passed') return;
    const job = store.state.coordination?.jobs?.find(j=>j.id===subject.id);
    if (job?.head !== receipt.head || !job.steps.some(s=>s.stage==='validate' && s.result===result)) return;
    let outcome:'confirmed'|'contradicted'|'unknown' = 'confirmed';
    try {
        if (receipt.files.some(f=>!isDeepStrictEqual(artifact(store,f.path),f))) outcome='contradicted';
    } catch { outcome='unknown'; }
    recordObservedAction(store,validation,{subject,eventId,assignmentId:'harness:'+receipt.manifest,
        inputSha256:digest([receipt.head,receipt.manifest]), resultSha256:digest(result), source:'manifest:'+receipt.manifest,
        delivery:{head:receipt.head,change:receipt.change},result:outcome,reason:outcome==='confirmed' ?
            'All configured checks exited successfully and their retained logs match.' :
            outcome==='contradicted' ? 'A retained check changed after execution.' : 'The original check logs are unavailable.'});
}
