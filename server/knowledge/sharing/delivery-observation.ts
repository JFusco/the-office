import type { GitHubRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { positiveProviderId } from '../../github/workflow-comparison';
import { digest } from '../../store/readback-evidence';
import { checkedProjectKey } from '../lesson-for-project';
import { corroborationSource, methodKey } from '../outcomes/observed';
import { deliveryMethods } from './methods';

const workflow = '.github/workflows/quality.yml';
// Reviewed Quality definitions. A workflow only corroborates the PR identity and success.
// The check of the method itself was completed independently at acceptance.
export const qualityDefinitions = new Set([
    '8c24c25aaae27d801dd83d0c38b07a4f7dd6371a', 'c6f39bb34966b61796463f1095d1acbc3e02a984',
    'eebfa3cdc8deb51f40ceff26b77ee0ff5f2defae', 'a2505e069f19bf81cc85e15e6b08b111fe894b3c',
]);

function eligible(store:Store,run:GitHubRun) {
    const target=run.comparison, state=store.state.github, local=store.state.knowledge;
    if (!target || !local?.enabled || !state || state.status!=='idle' || state.error || !state.runs.includes(run) ||
        target.path!==workflow || target.slug!==store.project.repository.toLowerCase() || !positiveProviderId(target.repository) ||
        !positiveProviderId(target.pr) || run.event!=='pull_request' || run.name!=='Quality' ||
        run.status!=='completed' || run.conclusion!=='success' || !positiveProviderId(run.attempt) ||
        !positiveProviderId(run.workflowId) || !positiveProviderId(run.id) ||
        ![target.base,run.head].every(s=>/^[a-f0-9]{40}$/.test(s)) ||
        run.url.toLowerCase()!=='https://github.com/'+target.slug+'/actions/runs/'+run.id ||
        state.runs.some(other=>other!==run && other.head===run.head && other.workflowId===run.workflowId &&
            (other.id>run.id || other.id===run.id && other.attempt>=run.attempt))) return [];
    const jobs=store.state.coordination?.jobs?.filter(j=>j.head===run.head && j.branch===run.branch && j.pr===target.pr);
    if (jobs?.length!==1 || jobs[0].status==='cancelled') return [];
    const [job]=jobs, project=checkedProjectKey(store.project);
    return (local.observedActions ?? []).flatMap(row=>{
        if (row.corroboration || row.project!==project || row.subject.kind!=='job' || row.subject.id!==job.id ||
            row.delivery?.head!==run.head || row.result!=='confirmed' || !/^[a-f0-9]{64}$/.test(row.delivery.change)) return [];
        const method=deliveryMethods.find(m=>methodKey(m)===row.method);
        if (!method || !job.steps.some(s=>s.result.commit===run.head && s.result.outcome==='passed' &&
            s.stage===(method.stage==='validation-readback'?'validate':method.stage.replace(/^github-/,'')) &&
            digest(s.result)===row.resultSha256)) return [];
        const proof={...method.registered,repository:target.repository,workflowId:run.workflowId,workflow:run.id,
            attempt:run.attempt,head:run.head,change:row.delivery.change};
        return [{row,proof}];
    });
}

/** Add a receipt to a private observation once, using the ordinary poll. No candidate scripts or provider writes. */
export async function observeDeliveryMethods(store:Store,execute:typeof command) {
    if (!store.state.knowledge?.observedActions?.some(r=>r.delivery && !r.corroboration && r.result==='confirmed')) return false;
    let changed=false;
    for (const run of store.state.github?.runs ?? []) {
        const pending=eligible(store,run);
        if (!pending.length) continue;
        const identity=digest([run,pending]);
        const definition=async (sha:string)=>(await execute('git',['rev-parse',sha+':'+workflow],
            {cwd:store.project.repo,readOnly:true,timeout:3000,
            env:{GIT_NO_LAZY_FETCH:'1', GIT_NO_REPLACE_OBJECTS:'1'}})).trim();
        try {
            const base=await definition(run.comparison!.base);
            if (!qualityDefinitions.has(base) || await definition(run.head)!==base) continue;
        } catch { continue; }
        const current=eligible(store,run);
        if (digest([run,current])!==identity) continue;
        store.transaction(()=>{
            for (const {row,proof} of current) {
                row.corroboration=proof;
                row.delivery!.binding=corroborationSource(row.inputSha256,proof,row.resultSha256,row.lesson);
            }
        });
        changed=true;
    }
    return changed;
}
