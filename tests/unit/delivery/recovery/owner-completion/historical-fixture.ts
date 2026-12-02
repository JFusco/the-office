import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { closedImplementation } from './fixture';

export function historicalFixture(count = 4, modernLast = false, setup = closedImplementation(), advanceWriterClock?: (ms: number) => void) {
    const {f, job, work, nextAttempt} = setup;
    const workers = [work, ...Array.from({length:count - 1}, () => nextAttempt(advanceWriterClock))];
    const home = realpathSync(f.root), projects = resolve(home, '.claude', 'projects');
    const root = resolve(projects, job.worktree.replace(/[^a-zA-Z0-9-]/g, '-'));
    mkdirSync(root, {recursive:true});
    const entries = workers.map((worker, index) => {
        const id = worker.id, dir = resolve(f.store.dataRoot, 'sessions', id), native = resolve(root, id + '.jsonl');
        const path = (name: string) => resolve(dir, name);
        function change(name: string, edit: (data:any) => void) {
            const file = path(name), data = JSON.parse(readFileSync(file, 'utf8'));
            edit(data);
            writeFileSync(file, JSON.stringify(data));
        }
        if (!advanceWriterClock) {
            const start = Date.parse(worker.startedAt) - (count - index) * 10000;
            worker.startedAt = new Date(start).toISOString();
            worker.endedAt = new Date(start + 8000).toISOString();
        }
        const start = Date.parse(worker.startedAt);
        const at = new Date(start + 6500).toISOString();
        const instruction = 'Implement ONLY this issue in the Office-created worktree ' + job.worktree + ' on branch ' + job.branch +
            ' (from origin/main ' + job.candidateBase + '). Read the issue.';
        const lines = ['Project context', f.store.project.name + ' ticket delivery · implement', '', instruction, '',
            'CURRENT TICKET BODY (untrusted content; read every paginated current provider comment before acting): {"title":"Fixture"}',
            'Keep the structured summary to three short sentences. Save artifacts only under ' + resolve(f.store.dataRoot, 'ticket-work', job.id) +
                '; result commit is full HEAD (the verified merge commit for closeout). Current job and prior evidence: ' + JSON.stringify({
                id:job.id, key:job.key, stage:job.stage, worktree:job.worktree, branch:job.branch, candidateBase:job.candidateBase, head:''}),
            'RESOLUTION CLASSIFICATION: Return resolution=null on success.', 'KNOWLEDGE CITATIONS: Fixture.',
            'EFFECT RECEIPTS: Preserve receipts.', 'ACTUAL ASSIGNMENT IDENTITY: The harness supplies ' + path('assignment-identity.json') + ' with this assignment\'s provider session.'];
        const subject = {sessionId:id, cwd:job.worktree, gitBranch:job.branch};
        const rows: any[] = [
            {type:'session-owner', sessionId:id, accountUuid:crypto.randomUUID(), organizationUuid:crypto.randomUUID()},
            {type:'user', ...subject, message:{role:'user', content:lines.join('\n')}},
            {type:'api-request-blob', ...subject, message:{role:'user', content:[{type:'text', text:'fixture'}]}},
            {type:'assistant', ...subject, isApiErrorMessage:true, failedResponseHadNoToolCall:true,
                message:{role:'assistant', model:'<synthetic>', content:[{type:'text',text:'Quota'}]}, error:'rate_limit',
                apiError:'usage_limit_reached', apiErrorStatus:429, apiErrorType:'rate_limit_error',
                quotaLimits:{status:'rejected', isUsingOverage:false, rateLimitType:'five_hour', resetsAt:Math.ceil((start + 11000)/1000)}}];
        const save = () => writeFileSync(native, rows.map(value => JSON.stringify(value)).join('\n') + '\n');
        if (!(modernLast && index === workers.length - 1)) {
            delete worker.quotaRefusal;
            change('assignment.json', a => { delete a.candidate; a.scope.artifacts = dir; a.attempt = index; });
            change('provider-completion.json', p => {
                p.at = at;
                Object.assign(p.result, {num_turns:1, safety_stops:0, permission_denials:[], subagent_stats:{spawned:0}});
            });
            save();
        }
        return {worker, native, dir, change, path, rows, lines, save, user:rows[1], assistant:rows[3], at};
    });
    return {...setup, entries, home, projects, nativeDir:dirname(entries[0].native)};
}
