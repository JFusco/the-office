import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import type { StageResult, WorkTime } from '../../../../../src/shared';
import type { staleDraft } from './fixture';

/** Synthetic provider writes the same owned receipt files as a terminated native stage. */
export function saveWorker(f: Pick<Awaited<ReturnType<typeof staleDraft>>, 'store' | 'job'>, result: StageResult) {
    const { store, job } = f, claim = currentAssignment()!.claim;
    const id = randomUUID(), session = randomUUID(), readOnly = job.stage === 'review';
    const role = readOnly ? 'lead' : 'developer', provider = readOnly ? 'codex' : 'claude';
    const stage = 'github-' + job.stage, dir = resolve(store.dataRoot, 'sessions', id);
    mkdirSync(dir,{recursive:true});
    const profile = workerProfile(stage,readOnly);
    const records = {
        'provider.json':{project:store.project.id,repository:store.project.repository,role,provider,readOnly,session},
        'result.json':{session,result},
        'assignment.json':{id,stage,role,lane:'delivery',claimId:claim.id,work:claim.work,
            scope:{repository:store.project.repository,worktree:job.worktree,artifacts:dir},profile:profile.name},
        'assignment-identity.json':{attemptId:id,requestId:job.id,projectId:store.project.id,repository:store.project.repository,role,threadId:session},
        'capabilities.json':profile,
    };
    for (const [name,body] of Object.entries(records)) writeFileSync(resolve(dir,name),JSON.stringify(body));
    (store.state.workLog ??= []).push({id,requestId:job.id,stage,role,provider,ticket:job.key,sessionId:session,
        lane:'delivery',claimId:claim.id,status:'completed',executionStatus:'completed',
        processId:2147483646,endedAt:store.clock.now().toISOString()} as WorkTime);
}
