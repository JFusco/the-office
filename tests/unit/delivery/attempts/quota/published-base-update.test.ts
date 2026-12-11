import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import * as policy from '../../../../../server/office/project-policy';
import { Agents, ResultSchema } from '../../../../../server/workers/agents';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import type { command } from '../../../../../server/workers/process';
import { accountKey } from '../../../../../server/workers/quota/account';
import { QuotaObservations } from '../../../../../server/workers/quota/observations';
import { QuotaRouting } from '../../../../../server/workers/quota/routing';
import { GitHubMaintenance } from '../../../../../server/maintenance/maintenance';
import { acceptStageResult } from '../../../../../server/delivery/pipeline/accept-stage-result';
import { deliveryInputSha256 } from '../../../../../server/github/github-context';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { digest } from '../../../../../server/store/readback-evidence';
import { claimedDelivery, registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { freshStageResult } from '../../support/fresh-stage-result';
import { records, writeThread } from '../../../telemetry/attribution/records';

afterEach(() => { delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks(); cleanupFakes(); vi.unstubAllEnvs(); });

const PR = 140;
const ROUTE = {stage:'update-base' as const,role:'developer' as const,provider:'codex' as const,model:'gpt-6-astra',effort:'high'};

/**
 * A hands-off job whose published PR is behind main, a Claude account refusal from another project,
 * and a quota route for base updates. Real Git in isolated checkouts; GitHub and the models are injected.
 */
function publishedBaseUpdate() {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((project,input) => ({...original(project,input),handsOff:true}));
    const f = fakeGitHub(92,{onDisk:true}), job = f.candidate({stage:'update-base',pr:PR,existingPR:true});
    registerDeliveryFixture(f.store,job);
    const repository = f.store.project.repository;
    const gitIn = (cwd: string) => (args: string[]) => execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
    const git = gitIn(job.worktree), primary = gitIn(f.store.project.repo);
    for (const run of [git,primary]) {
        run(['init','-q','-b','main']);run(['config','user.name','Fixture']);run(['config','user.email','fixture@example.invalid']);
        run(['config','commit.gpgsign','false']);run(['remote','add','origin','https://github.com/'+repository+'.git']);
    }
    git(['add','package.json']);git(['commit','-qm','test: baseline']);
    const baseline = git(['rev-parse','HEAD']);
    git(['commit','--allow-empty','-qm','test: advance main']);
    const target = git(['rev-parse','HEAD']);
    git(['checkout','-q','-b',job.branch,baseline]);git(['commit','--allow-empty','-qm','fix: published candidate']);
    primary(['commit','--allow-empty','-qm','test: primary checkout']);
    Object.assign(job,{head:git(['rev-parse','HEAD']),candidateBase:baseline});
    const remote = {number:PR,html_url:`https://github.com/${repository}/pull/${PR}`,state:'open',draft:false,title:'fix: published candidate',
        body:'Closes #92',head:{sha:job.head,ref:job.branch,repo:{full_name:repository}},base:{ref:'main',sha:baseline,repo:{full_name:repository}},
        merged_at:null,merge_commit_sha:null,updated_at:'2026-12-11T12:00:00Z'};
    f.state.prs.push(remote);
    // The fake answers every GitHub read; Git and the target tip come from the real isolated checkout.
    const execute: typeof command = async (program,args,options) => {
        if (program === 'git') return git(args);
        if (program === 'gh' && args.some(arg => /\/commits\/main$/.test(arg))) return JSON.stringify({sha:target});
        return f.execute(program,args,options);
    };
    // Candidate read-back runs Git where it is asked to and reads the issue from the fake.
    const maintenance: typeof command = async (program,args,options) => {
        if (program === 'git') return gitIn(options?.cwd ?? job.worktree)(args);
        if (program === 'gh' && args[0] === 'issue' && args[1] === 'view')
            return JSON.stringify({number:f.state.issue.number,state:f.state.issue.state.toUpperCase(),url:f.issueUrl});
        return f.execute(program,args,options);
    };
    const member = crypto.randomUUID(), org = crypto.randomUUID(), login = {key:accountKey(member,org)!,projects:resolve(f.root,'claude')};
    const now = Date.now(), refusal = {worker:crypto.randomUUID(),project:'other-project',account:login.key,at:new Date(now - 60_000).toISOString(),
        until:new Date(now + 86_400_000).toISOString(),basis:'cooldown' as const,replaySafe:true,window:'seven_day' as const};
    const control = resolve(f.root,'control.sqlite');
    let db = new DatabaseSync(control);
    new QuotaObservations(db).record(refusal);
    const home = resolve(f.root,'codex'); vi.stubEnv('CODEX_HOME',home);
    const launches: string[] = [];
    const adapter: typeof command = async (program,args,options) => {
        if (program === 'git') return git(args);
        expect(program).toBe('codex');
        if (args[0] === 'login') return 'Logged in using ChatGPT';
        if (args[0] === 'mcp') return '[]';
        launches.push(program);
        expect(args).toEqual(expect.arrayContaining(['--model',ROUTE.model,`model_reasoning_effort="${ROUTE.effort}"`,'--approve-for-me']));
        const output = args[args.indexOf('--add-dir')+1], check = resolve(output,'checks.txt');
        git(['merge','--no-ff','--no-edit','-q','main']);
        const head = git(['rev-parse','HEAD']);
        writeFileSync(check,'pnpm build and focused tests passed at '+head);
        const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
        const final = {...freshStageResult(job,head,check,false),prerequisites:[],resolution:null,
            ...(schema.properties.knowledgeCitations ? {knowledgeCitations:[]} : {})};
        const session = crypto.randomUUID(), text = JSON.stringify(final), rows = records(session,null);
        Object.assign(rows[0].payload,{cwd:job.worktree});Object.assign(rows.at(-1)!.payload,{last_agent_message:text});
        writeThread(home,f.store.state.workLog!.at(-1)!.startedAt,session,null,rows);
        const lines = [{type:'thread.started',thread_id:session},{type:'turn.started'},{type:'item.completed',item:{type:'agent_message',text}},
            {type:'turn.completed',usage:{input_tokens:40,output_tokens:4}}].map(row => JSON.stringify(row));
        options?.onSpawn?.(2147483646); lines.forEach(line => options?.onLine?.(line)); return lines.join('\n');
    };
    LOCAL_BINDINGS.delivery = {quotaRoutes:[ROUTE]};
    let current = {store:f.store,engine:f.engine,delivery:f.delivery};
    /** Wire one runtime (the first, or one after a restart) to the shared quota database and the injected runners. */
    const wire = () => {
        const quota = new QuotaRouting(new QuotaObservations(db),async () => login);
        const agents = new Agents(current.store,adapter); agents.quota = quota;
        current.engine.agents = agents; current.delivery.execute = execute;
        current.engine.maintenance = new GitHubMaintenance(current.store,agents,maintenance);
        return agents;
    };
    wire();
    const restart = () => {
        current.store.save(); db.close(); db = new DatabaseSync(control);
        current = f.reopen();
        wire();
        return {...current,job:current.delivery.jobs.find(j => j.id === job.id)!};
    };
    /** One quota-writer run of the base update and the harness acceptance that follows it. */
    const runAndAccept = (between: () => void = () => {}) => claimedDelivery(current.store,job,async () => {
        const opts = {cwd:job.worktree,ticket:job.key,requestId:job.id,stage:'github-update-base',artifactsRoot:f.artifactRoot(job)};
        const beforeWorkers = new Set((current.store.state.workLog ?? []).map(work => work.id));
        const {id,stage,head,branch,worktree} = job, candidateAtStart = JSON.stringify({id,stage,head,branch,worktree});
        const result = await current.engine.agents.run('developer','Merge the current target into the published candidate.',ResultSchema,opts);
        between();
        await acceptStageResult.call(current.delivery,{job,result,project:current.store.project,root:opts.artifactsRoot,issue:{number:92},
            role:'developer',continuation:undefined,reviewStart:null,inputSha256:deliveryInputSha256(current.store,job.key),
            beforeWorkers,candidateAtStart,technicalPhase:false});
        return result;
    });
    /** The service stops after acceptance saves the sealed step and before the candidate advances. */
    const stopBeforeBaseRead = () => {
        const wired = current.delivery.execute;
        current.delivery.execute = async (program,args,options) => {
            if (program === 'gh' && args.some(arg => /\/commits\/main$/.test(arg))) throw new Error('Synthetic stop before the base read');
            return wired(program,args,options);
        };
    };
    /** The interrupted run, a restart and the queued saved-result reconciliation under its own claim. */
    const restartAndReconcile = async (beforeReconcile: () => void = () => {}) => {
        stopBeforeBaseRead();
        await expect(runAndAccept()).rejects.toThrow('Synthetic stop');
        const step = job.steps.at(-1)!;
        expect(step).toMatchObject({stage:'update-base',quotaWriter:true});
        job.status = 'blocked';
        const {store,engine,job:reopened} = restart();
        const workers = store.state.workLog!.length;
        // The saved-result reconciliation is bound to the job's accepted head and its update-base board move.
        const request = enqueueRequest(store,'reconcile-base-update',reopened.key,reopened.head);
        reopened.boardUpdates = [{head:reopened.head,stage:'update-base'} as never];
        const claim = store.claimWork({kind:'reconciliation',id:request.id,projectId:store.project.id},'fixture',request.action,'delivery')!;
        beforeReconcile();
        const outcome = withAssignment(claim,'delivery',() => executeRequest(store,engine,{execute:current.delivery.execute} as never,request));
        return {store,job:reopened,saved:step.result,workers,outcome,request};
    };
    return {...f,job,git,target,remote,launches,runAndAccept,restartAndReconcile,close:() => db.close()};
}

test('the harness accepts the quota writer base update of a published PR as a sealed step', async () => {
    const f = publishedBaseUpdate();
    try {
        const accepted = f.job.head;
        const result = await f.runAndAccept();
        const worker = f.store.state.workLog!.at(-1)!;
        expect(f.launches).toEqual(['codex']);
        expect(worker).toMatchObject({quotaWriter:true,provider:'codex',role:'developer',stage:'github-update-base',
            requestedModel:ROUTE.model,requestedEffort:ROUTE.effort,observedModel:ROUTE.model,observedEffort:ROUTE.effort});
        expect(f.job.steps.at(-1)).toMatchObject({stage:'update-base',workerId:worker.id,quotaWriter:true,
            boundWriterSha256:worker.writerRouteSha256,nativeResultSha256:digest(result)});
        expect(result.prId).toBe(PR);
        expect(f.git(['rev-list','--parents','-n','1',result.commit]).split(' ').slice(1).sort()).toEqual([accepted,f.target].sort());
        expect(f.job).toMatchObject({head:result.commit,pr:PR,status:'queued'});
        expect(f.job.stage).not.toBe('update-base');
        expect(f.state.mutations).toEqual([]);
    } finally { f.close(); }
});

test('after a restart, reconcile-base-update adopts the saved quota result without relaunching the writer', async () => {
    const f = publishedBaseUpdate();
    try {
        const accepted = f.job.head;
        const {store,job,saved,workers,outcome,request} = await f.restartAndReconcile(() => expect(f.job.head).toBe(accepted));
        await outcome;
        expect(request).toMatchObject({status:'completed'});
        expect(f.launches).toEqual(['codex']);
        expect(store.state.workLog).toHaveLength(workers);
        expect(job.steps.at(-1)!.result).toEqual(saved);
        expect(job).toMatchObject({head:saved.commit,pr:PR,status:'queued'});
        expect(job.stage).not.toBe('update-base');
        expect(f.state.mutations).toEqual([]);
    } finally { f.close(); }
});

test('a changed remote PR head is refused at acceptance', async () => {
    const f = publishedBaseUpdate();
    try {
        const accepted = f.job.head;
        // Someone pushes to the PR while the writer works.
        await expect(f.runAndAccept(() => { f.remote.head.sha = 'c'.repeat(40); }))
            .rejects.toThrow('The original bound pull request or its accepted remote head changed');
        expect(f.launches).toEqual(['codex']);
        expect(f.job).toMatchObject({head:accepted,stage:'update-base'});
        expect(f.job.steps.filter(s => s.stage === 'update-base')).toEqual([]);
        expect(f.state.mutations).toEqual([]);
    } finally { f.close(); }
});

test('a changed remote PR head is refused when reconcile-base-update reads the saved result back', async () => {
    const f = publishedBaseUpdate();
    try {
        const accepted = f.job.head;
        const {store,job,workers,outcome,request} = await f.restartAndReconcile(() => { f.remote.head.sha = 'c'.repeat(40); });
        await outcome;
        expect(request).toMatchObject({status:'blocked',detail:expect.stringContaining('Published repair identity changed')});
        expect(f.launches).toEqual(['codex']);
        expect(store.state.workLog).toHaveLength(workers);
        expect(job).toMatchObject({head:accepted,stage:'update-base',status:'blocked'});
        expect(f.state.mutations).toEqual([]);
    } finally { f.close(); }
});
