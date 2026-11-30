import { stoppedDraft } from '../unsent-draft/fixture';
import { admitStaleDraft } from '../../../../../server/delivery/recovery/stale-draft/admit';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

export async function staleDraft() {
    const f = await stoppedDraft(), { job } = f;
    const last = job.steps.at(-1)!;
    job.steps.unshift(...[f.base, f.input.published].map(commit => ({ ...last, result: { ...last.result, commit } })));
    f.git(['checkout','-q','main']);
    const next = f.commit({ 'wiki/next.md': 'new target\n' },'docs: next target');
    f.git(['checkout','-q',job.branch]);
    f.state.targetTip = next;
    const input = { ...f.input, previousTarget: f.input.target, target: next };
    const execute: Execute = async (program,args,options) => {
        if (program === 'gh' && args[1]?.includes('/compare/')) {
            const pair = args[1].split('/compare/')[1].split('...');
            return JSON.stringify({base:pair[0],common:f.git(['merge-base',...pair]).trim(),status:'ahead'});
        }
        return f.execute(program,args,options);
    };
    const release = () => ({status:'verified' as const,commit:input.release,hash:'a'.repeat(64),operation:'test',manifestDigest:'d'.repeat(64),activatedAt:input.at});
    const admit = () => admitStaleDraft(f.store,job.key,input,execute,release);
    return { ...f, input, execute, release, admit, oldAdmit:f.admit };
}
