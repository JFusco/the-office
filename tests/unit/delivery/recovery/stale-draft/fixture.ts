import type { FixtureIdentity } from '../../support/marker-publication';
import { saveEffect } from '../../support/marker-records';
import { stoppedDraft } from '../unsent-draft/fixture';
import { admitStaleDraft } from '../../../../../server/delivery/recovery/stale-draft/admit';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

export async function staleDraft(sourceLane = 'review', options: { onDisk?: boolean; identity?: FixtureIdentity } = {}) {
    const f = await stoppedDraft(sourceLane, options), { job } = f;
    job.prerequisites ??= []; // An older admitted job has already passed the persisted job migration.
    const last = job.steps.at(-1)!;
    job.steps.unshift(...[f.base, f.input.published].map(commit => ({ ...last, result: { ...last.result, commit } })));
    for (const head of [f.base, f.input.published]) {
        const id = `harness:${job.id}:push:${head}`;
        saveEffect(f.store,job,id,'git-push','verified',f.input.at);
        f.store.putEffect({ ...f.store.getEffect(id)!, target:f.store.project.repository + ':' + job.branch,
            payload:{ head,branch:job.branch }, receipt:{ head }, verifiedAt:f.input.at });
    }
    f.git(['checkout','-q','main']);
    const next = f.commit({ 'wiki/next.md': 'new target\n' },'docs: next target');
    f.git(['checkout','-q',job.branch]);
    f.state.targetTip = next;
    const input = { ...f.input, previousTarget: f.input.target, target: next };
    const execute: Execute = async (program,args,options) => {
        if (program === 'gh' && args[1]?.includes('/git/ref/heads/'))
            return JSON.stringify({ ref: 'refs/heads/' + job.branch, object: { type:'commit',sha:f.state.remote[job.branch] } });
        if (program === 'gh' && args[1]?.includes('/compare/')) {
            const pair = args[1].split('/compare/')[1].split('...');
            return JSON.stringify({base:pair[0],common:f.git(['merge-base',...pair]).trim(),status:'ahead'});
        }
        return f.execute(program,args,options);
    };
    const release = () => ({status:'verified' as const,commit:input.release,hash:'a'.repeat(64),operation:'test',manifestDigest:'d'.repeat(64),activatedAt:input.at});
    const admit = (current = f.store) => admitStaleDraft(current,job.key,input,execute,release);
    return { ...f, input, execute, release, admit, oldAdmit:f.admit };
}
