import type { StageResult, TicketJob } from '../../../../../src/shared';

export function freshStageResult(job: TicketJob, head: string, path: string, review: boolean): StageResult {
    return { outcome:'passed',summary:'Fixture stage passed',commit:head,worktree:job.worktree,branch:job.branch,prId:job.pr,
        evidence:[{id:crypto.randomUUID(),kind:review?'review':'checks',commit:head,path,summary:'Fixture check',
            environment:'isolated fixture',url:'',observedAt:new Date().toISOString()}],receipts:[],findings:[],
        previewUrl:'',qaRunDir:'',paidRuns:0,blocker:'',approach:null };
}
