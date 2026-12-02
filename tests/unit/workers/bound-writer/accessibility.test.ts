import { afterEach, expect,test,vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import { readFileSync,realpathSync,writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { z } from 'zod';
import { deliveryInputSha256 } from '../../../../server/github/github-context';
import { acceptStageResult } from '../../../../server/delivery/pipeline/accept-stage-result';
import { artifact, digest } from '../../../../server/store/readback-evidence';
import { implementInstruction } from '../../../../server/delivery/harness/stage-instructions';
import { prContent } from '../../../../server/delivery/publication/pr-body';
import { freshStageResult } from '../../delivery/recovery/stale-draft/test-result';
import { Agents, ResultSchema } from '../../../../server/workers/agents';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import * as policy from '../../../../server/office/project-policy';
import { claimedDelivery,registerDeliveryFixture } from '../../../fixtures/delivery-claim';
import { cleanupFakes,fakeGitHub } from '../../delivery/support/fake-github';
import { access,nativeResult } from './fixtures';
import type { command } from '../../../../server/workers/process';

afterEach(() => {delete LOCAL_BINDINGS.delivery; vi.restoreAllMocks();cleanupFakes();vi.unstubAllEnvs();});
function fixture() {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f = fakeGitHub(34,{onDisk:true}), job = f.candidate({id:access.job,stage:'implement'});
    Object.assign(f.store.project,{id:access.project,repository:access.repository});
    const original = policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((p,inputs) => ({...original(p,inputs),handsOff:true}));
    registerDeliveryFixture(f.store,job);
    const git = (args: string[]) => execFileSync('git',args,{cwd:job.worktree,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
    git(['init','-q','-b',job.branch]);git(['config','user.name','fixture']);git(['config','user.email','fixture@example.test']);
    git(['config','commit.gpgsign','false']);git(['remote','add','origin','https://github.com/'+access.repository+'.git']);
    git(['add','package.json']);git(['commit','-qm','test: accepted baseline']);
    job.head=git(['rev-parse','HEAD']);job.candidateBase=job.head;
    writeFileSync(resolve(job.worktree,'salvaged'),'fixture');
    git(['add','salvaged']);git(['commit','-qm','test: old stopped edit']);
    const old=git(['rev-parse','HEAD']),ref='refs/office/salvage/' + job.id;
    git(['update-ref',ref,old]);git(['reset','--hard',job.head]);
    job.writerRestarts = ['prior','quota'].map((workId,i) => ({workId,stage:'implement',at:'2026-11-29T12:00:00Z',accepted:job.head,abandoned:i ? job.head : old,ref:i ? '' : ref}));
    job.head=''; // Before the first accepted implementation, the harness records the base only.
    LOCAL_BINDINGS.delivery={writerRoutes:[access]};
    const opts={stage:'github-implement',ticket:job.key,requestId:job.id,cwd:job.worktree,artifactsRoot:f.artifactRoot(job),readOnly:false};
    return {...f,job,git,ref,old,opts};
}
test('original GH-34 claim selects Codex and retains the accepted checkout and both spent restarts across reload',async()=>{
    const f=fixture(), history=structuredClone(f.job.writerRestarts);
    const calls:string[][]=[];
    const adapter:typeof command=async(program,args,opts)=>{
        if (program==='git') return f.git(args);
        expect(program).toBe('codex');
        const noticeSetting = 'suppress_unstable_features_warning=true';
        if (args[0]==='mcp') {
            expect(args).not.toContain(noticeSetting);
            return '[]';
        }
        expect(args.filter(arg => arg === noticeSetting)).toHaveLength(1);
        expect(args[args.indexOf(noticeSetting)-1]).toBe('-c');
        calls.push(args);expect(opts?.cwd).toBe(f.job.worktree);
        expect(opts?.terminateStragglers).toBe(true);
        expect(opts?.input).toContain('Do not launch nested providers');
        expect(opts?.input).toContain('save their full output under '+args[args.indexOf('--add-dir')+1]+'.');
        expect(opts?.input).not.toContain('save their full output under '+f.opts.artifactsRoot+'.');
        expect(args).toContain('--approve-for-me');expect(args.filter(a=>a==='--add-dir')).toHaveLength(1);
        expect(args[args.indexOf('--add-dir')+1]).toBe(resolve(f.opts.artifactsRoot,'writer-checks-'+f.store.state.workLog!.at(-1)!.id));
        expect(args[args.indexOf('--model')+1]).toBe(access.model);
        for(const flag of ['model_reasoning_effort="high"','notify=[]','features.computer_use=false','features.multi_agent=false',
            'features.plugins=false','features.hooks=false'])expect(args).toContain(flag);
        return nativeResult({ok:true},opts);
    };
    const run=()=>new Agents(f.store,adapter).run('developer','Run checks and save their full output under '+f.opts.artifactsRoot+'.',z.object({ok:z.boolean()}).strict(),f.opts);
    await claimedDelivery(f.store,f.job,async()=>{
        expect(await run()).toEqual({ok:true});
        await expect(run()).rejects.toThrow('already has an execution');
    });
    const work=f.store.state.workLog!.at(-1)!;
    expect(work).toMatchObject({role:'developer',provider:'codex',requestedModel:access.model,requestedEffort:access.effort,executionStatus:'completed'});
    expect(work.observedModel).toBeNull();
    const dir=resolve(f.store.dataRoot,'sessions',work.id);
    expect(JSON.parse(readFileSync(resolve(dir,'provider.json'),'utf8'))).toMatchObject({provider:'codex',model:access.model,effort:'high'});
    expect(calls).toHaveLength(1);f.store.save();const reopened=f.reopen(),j=reopened.delivery.jobs.find(j=>j.id===f.job.id)!;
    expect(j.writerRestarts).toEqual(history);expect(j.head).toBe('');expect(j.candidateBase).toBe(f.git(['rev-parse','HEAD']));expect(f.git(['rev-parse',f.ref])).toBe(f.old);
});
test.each(['claim','read-only','schema','changed authority','refused','partial','prerequisite'])('holds a bound writer on %s and makes no fallback request',async fault=>{
    const f=fixture(), programs:string[]=[];
    const run=()=>new Agents(f.store,async(program,args,opts)=>{
        if(program==='git')return f.git(args);
        if(args[0]==='mcp'){if(fault==='changed authority')f.store.state.paused=true;return '[]';}
        programs.push(program);
        if(fault==='refused')throw new Error('provider quota refused');
        if(fault==='partial')return nativeResult({ok:true},opts).split('\n').slice(0,-1).join('\n');
        return nativeResult(fault==='prerequisite'?{ok:true,prerequisites:['unhandled']}: {ok:true},opts);
    }).run('developer','isolated',fault==='schema'?z.object({ok:z.boolean().optional()}):
        fault==='prerequisite'?z.object({ok:z.boolean(),prerequisites:z.array(z.string())}):z.object({ok:z.boolean()}),
        {...f.opts,readOnly:fault==='read-only'});
    await expect(fault==='claim'?run():claimedDelivery(f.store,f.job,run)).rejects.toThrow();
    expect(programs).toEqual(['refused','partial','prerequisite'].includes(fault)?['codex']:[]);
    expect(f.job.writerRestarts).toHaveLength(2);expect(f.git(['rev-parse',f.ref])).toBe(f.old);
});

test('an unrelated original developer keeps its existing adapter when a binding is enabled',async()=>{
    const f=fixture();
    const other=f.candidate({id:crypto.randomUUID(),stage:'implement',key:'GH-85'});
    registerDeliveryFixture(f.store,other);
    const seen:string[]=[];
    const run=()=>new Agents(f.store,async(program)=>{
        seen.push(program);throw new Error('isolated original adapter');
    }).run('developer','fixture',z.object({ok:z.boolean()}),{...f.opts,requestId:other.id,ticket:other.key,cwd:other.worktree,artifactsRoot:f.artifactRoot(other)});
    await expect(claimedDelivery(f.store,other,run)).rejects.toThrow('isolated original adapter');
    expect(seen).toEqual(['claude']);
});

test('GH-34 accepts the original native implementation and reads its private PR proposal at publication',async()=>{
    const f=fixture();
    const previous=resolve(f.opts.artifactsRoot,'pr.json');writeFileSync(previous,'{"title":"previous","body":"previous proposal"}');
    const beforeWorkers=new Set((f.store.state.workLog||[]).map(w=>w.id));
    const {id,stage,head,branch,worktree}=f.job, candidateAtStart=JSON.stringify({id,stage,head,branch,worktree});
    f.delivery.execute=async(program,args,opts)=>program==='git'?f.git(args):f.execute(program,args,opts);
    await claimedDelivery(f.store,f.job,async()=>{
        const result=await new Agents(f.store,async(program,args,opts)=>{
            if(program==='git')return f.git(args);
            if(args[0]==='mcp')return '[]';
            f.git(['commit','--allow-empty','-qm','fix: complete original request']);
            const head=f.git(['rev-parse','HEAD']),outputs=args[args.indexOf('--add-dir')+1];
            const check=resolve(outputs,'check.txt'),pr=resolve(outputs,'pr.json');
            writeFileSync(check,'local unit output');writeFileSync(pr,JSON.stringify({title:'fix: original request',body:'Closes #34'}));
            const native=freshStageResult(f.job,head,check,false);
            native.evidence.push({...native.evidence[0],id:'pr',kind:'pr',path:pr});
            const schema=JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
            return nativeResult({...native,prerequisites:[],resolution:null,...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}: {})},opts);
        }).run('developer','fixture',ResultSchema,f.opts);
        await acceptStageResult.call(f.delivery,{job:f.job,result,project:f.store.project,root:f.opts.artifactsRoot,
            issue:{number:34},role:'developer',continuation:undefined,reviewStart:null,inputSha256:deliveryInputSha256(f.store,f.job.key),beforeWorkers,candidateAtStart,technicalPhase:false});
        expect(f.job.steps.find(s=>s.stage==='implement')?.writerProposalSha256).toMatch(/^[a-f0-9]{64}$/);
        expect(f.job.head).toBe(result.commit);
        const metadata=await prContent(f.delivery.execute,f.job,34,f.opts.artifactsRoot);
        expect(metadata).toEqual({title:'fix: original request',body:'Closes #34',source:'developer'});
        expect(JSON.parse(readFileSync(previous,'utf8')).title).toBe('previous');
        writeFileSync(result.evidence.find(e=>e.kind==='pr')!.path,'{}');
        await expect(prContent(f.delivery.execute,f.job,34,f.opts.artifactsRoot)).rejects.toThrow('proposal changed');
    });
});

test.each([
    ['fix-pr.json', false],
    ['pull-requests.log', false],
    ['fix-pr.json', true],
] as const)('retains the blocked worker PR read %s (changed after completion: %s)', async (filename, changed) => {
    const f = fixture();
    const {job, store, opts} = f;
    const base = job.candidateBase!;
    const restartHistory = structuredClone(job.writerRestarts);
    const pull = {number: 110, state: 'MERGED', url: 'https://github.com/example/project/pull/110', mergeCommit: '9'.repeat(40)};
    const bytes = filename.endsWith('.json') ? JSON.stringify(pull) : [pull.number, pull.url, pull.state, pull.mergeCommit].join('\t');
    const blocker = 'Merged PR #110 already fixed the dependency at the current base.';
    const prompt = implementInstruction(store.project, job, 34, opts.artifactsRoot);
    const unexpectedCommands: string[][] = [];
    const inspectCheckout = (program: string, args: string[]) => {
        if (program === 'git' && ['rev-parse', 'remote', 'status', 'branch'].includes(args[0])) return f.git(args);
        unexpectedCommands.push([program, ...args]);
        throw new Error('Unexpected command during pre-edit stop: ' + program + ' ' + args.join(' '));
    };
    const runner = vi.fn<typeof command>(async (program, args, invocation) => {
        if (program !== 'codex') return inspectCheckout(program, args);
        if (args[0] === 'mcp') return '[]';
        const outputs = args[args.indexOf('--add-dir') + 1];
        expect(invocation?.input).toContain('For PR reads and repository checks, save their full output under ' + outputs + '.');
        expect(invocation?.input).toContain('evidence kind=pr-read');
        expect(invocation?.input).toContain('Write ' + outputs + '/pr.json as ');
        const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'));
        expect(schema.required).toContain('expectedReviewInputs');
        expect(schema.properties.evidence.items.properties.kind.enum).toEqual(expect.arrayContaining(['pr-read', 'pr']));
        const path = resolve(outputs, filename);
        writeFileSync(path, bytes);
        const result = freshStageResult(job, base, path, false);
        return nativeResult({...result, outcome: 'blocked', summary: blocker, blocker, prId: 0,
            evidence: [{...result.evidence[0], kind: 'pr-read', summary: 'Read merged PR #110', url: pull.url}],
            resolution: null, prerequisites: [], knowledgeCitations: [], expectedReviewInputs: []}, invocation);
    });
    const agents = new Agents(store, runner);
    const beforeWorkers = new Set(store.state.workLog?.map(work => work.id));
    const {id, stage, head, branch, worktree} = job;
    f.delivery.execute = async (program, args) => inspectCheckout(program, args);
    await claimedDelivery(store, job, async () => {
        const result = await agents.run('developer', prompt, ResultSchema, {...opts, technicalReviewWriter: true});
        if (changed) writeFileSync(result.evidence[0].path, 'replaced after completion');
        await expect(acceptStageResult.call(f.delivery, {job, result, project: store.project, root: opts.artifactsRoot,
            issue: {number: 34}, role: 'developer', continuation: undefined, reviewStart: null, inputSha256: deliveryInputSha256(store, job.key),
            beforeWorkers, candidateAtStart: JSON.stringify({id, stage, head, branch, worktree}), technicalPhase: false}))
            .rejects.toThrow(changed ? 'The original exact-head check output changed' : blocker);
    });
    expect(runner.mock.calls.filter(([program, args]) => program === 'codex' && args[0] !== 'mcp')).toHaveLength(1);
    expect(unexpectedCommands).toEqual([]);
    expect(f.state.mutations).toEqual([]);
    expect(f.git(['status', '--porcelain'])).toBe('');
    expect(f.git(['rev-parse', 'HEAD'])).toBe(base);
    const reopened = f.reopen();
    const retained = reopened.delivery.jobs.find(item => item.id === id)!;
    expect(retained).toMatchObject({head, candidateBase: base, writerRestarts: restartHistory});
    expect(retained.steps).toHaveLength(changed ? 0 : 1);
    if (changed) return;
    const worker = reopened.store.state.workLog!.at(-1)!;
    expect(worker).toMatchObject({status: 'blocked', executionStatus: 'completed'});
    const saved = JSON.parse(readFileSync(resolve(reopened.store.dataRoot, 'sessions', worker.id, 'result.json'), 'utf8'));
    const [step] = retained.steps;
    expect(step).toMatchObject({stage: 'implement', workerId: worker.id, boundWriterSha256: worker.writerRouteSha256,
        nativeResultSha256: digest(saved.result), result: {outcome: 'blocked', blocker, prId: 0}});
    expect(step.result).toStrictEqual(saved.result);
    expect(step.writerProposalSha256).toBeUndefined();
    const path = resolve(opts.artifactsRoot, 'writer-checks-' + worker.id, filename);
    expect(step.result.evidence).toEqual([expect.objectContaining({kind: 'pr-read', commit: base, path})]);
    expect(readFileSync(path, 'utf8')).toBe(bytes);
    expect(saved.checks).toEqual([{kind: 'pr-read', head: base, file: artifact(reopened.store, path)}]);
});
