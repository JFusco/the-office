import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { ATTEMPT_DELAYS_MS } from '../../../../../server/delivery/attempts/attempt-backoff';
import { refusedWriter } from '../../attempts/quota/refused-writer';
import { HEAD } from '../../support/fake-github';

export function closedImplementation(setup = refusedWriter()) {
    const {f, job, work, link, dir} = setup;
    job.candidateBase = HEAD;
    job.head = '';
    job.prUrl = '';
    const open = link();
    const pull = {...open, state:'closed', merged:true, merged_by:{login:'JFusco'}, merged_at:work.endedAt, merge_commit_sha:'f'.repeat(40)};
    f.state.prs.splice(f.state.prs.indexOf(open), 1, pull);
    Object.assign(f.state.issue, {state:'closed', state_reason:'completed'});
    const event = { __typename:'ClosedEvent', id:'CE_closed', createdAt:work.endedAt, closer:{__typename:'PullRequest',
        number:pull.number, url:pull.html_url, headRefOid:pull.head.sha, mergeCommit:{oid:pull.merge_commit_sha}} };
    const issue = { number:5, url:f.issueUrl, state:'CLOSED', stateReason:'COMPLETED', assignees:{nodes:[{login:'JFusco'}], pageInfo:{hasNextPage:false}},
        timelineItems:{nodes:[event]} };
    const common = resolve(f.repo, '.git'), admin = resolve(common, 'worktrees', 'candidate');
    mkdirSync(admin, {recursive:true});
    writeFileSync(resolve(job.worktree, '.git'), 'gitdir: ' + relative(job.worktree, admin) + '\n');
    writeFileSync(resolve(admin, 'gitdir'), relative(admin, resolve(job.worktree, '.git')) + '\n');
    const registry = {worktree:job.worktree, admin, head:HEAD};
    f.delivery.execute = async (program, args, opts) => {
        if (program === 'git') {
            if (args.includes('--git-common-dir') && opts?.cwd === f.repo) return common + '\n';
            if (args.includes('--absolute-git-dir')) return registry.admin + '\n';
            if (args[0] === 'worktree' && args.includes('-z') && opts?.cwd === f.repo)
                return ['worktree ' + registry.worktree, 'HEAD ' + registry.head, 'branch refs/heads/' + job.branch, '', ''].join('\0');
            if (args.includes('--porcelain=v2')) return ['# branch.oid ' + f.state.local.head, '# branch.head ' + f.state.local.branch,
                ...(f.state.local.dirty ? ['? file.ts'] : []), ''].join('\0');
        }
        if (program === 'gh' && args[1] === 'graphql' && opts?.input?.includes('OfficeOwnerClosure')) {
            if (!opts.readOnly) throw new Error('Expected read-only query');
            return JSON.stringify({data:{repository:{issue}}});
        }
        return f.execute(program, args, opts);
    };
    function nextAttempt(advanceWriterClock?: (ms: number) => void) {
        const previous = f.store.state.workLog!.at(-1)!;
        advanceWriterClock?.(ATTEMPT_DELAYS_MS[job.writerRestarts?.length ?? 0]!);
        const restartedAt = advanceWriterClock ? f.store.clock.now().toISOString() : previous.endedAt;
        advanceWriterClock?.(1000);
        const claim = f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},'fixture','implement','delivery')!;
        advanceWriterClock?.(8000);
        f.store.finishClaim(claim.id,'completed');
        const id = crypto.randomUUID(), run = {...work,id,sessionId:id,claimId:claim.id,quotaRefusal:{...work.quotaRefusal!,worker:id}};
        if (advanceWriterClock) {
            run.startedAt = claim.claimedAt;
            run.endedAt = f.store.clock.now().toISOString();
        }
        const nextDir = resolve(dirname(dir),id);
        cpSync(dir,nextDir,{recursive:true});
        for (const name of ['assignment.json','assignment-identity.json','provider-completion.json']) {
            const path = resolve(nextDir,name);
            writeFileSync(path,readFileSync(path,'utf8').replaceAll(work.id,id).replaceAll(work.claimId!,claim.id));
        }
        (job.writerRestarts ??= []).push({workId:previous.id, stage:'implement', at:restartedAt, accepted:HEAD, abandoned:HEAD, ref:''});
        f.store.state.workLog!.push(run);
        return run;
    }
    return {...setup, pull, issue, event, nextAttempt, registry};
}
