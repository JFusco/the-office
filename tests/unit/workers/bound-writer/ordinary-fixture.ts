import { expect, vi } from 'vitest';
import { readFileSync, realpathSync, writeFileSync, symlinkSync, renameSync, linkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Agents, ResultSchema } from '../../../../server/workers/agents';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import * as policy from '../../../../server/office/project-policy';
import { registerDeliveryFixture } from '../../../fixtures/delivery-claim';
import { fakeGitHub } from '../../delivery/support/fake-github';
import { freshStageResult } from '../../delivery/recovery/stale-draft/test-result';
import { access23,access33,nativeResult } from './fixtures';
import type { StageResult } from '../../../../src/shared';
import type { WriterRoute } from '../../../../server/workers/writer-route-config';

export function ordinaryWriterFixture(route:WriterRoute, fault='', retained?:Pick<StageResult,'findings'|'receipts'>) {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const f=fakeGitHub(Number(route.ticket.slice(3)),{onDisk:true});
    const job=f.candidate({id:route.job,pr:route.pr,head:route.acceptedHead,stage:'update-base'});
    Object.assign(f.store.project,{id:route.project,repository:route.repository});
    const original=policy.projectPolicy;
    vi.spyOn(policy,'projectPolicy').mockImplementation((p,i)=>({...original(p,i),handsOff:true}));
    registerDeliveryFixture(f.store,job);
    job.writerRestarts=Array.from({length:route.pr===61?3:2},()=>({at:'2026-11-30T14:55:00Z',workId:crypto.randomUUID(),stage:'update-base' as const,accepted:job.head,abandoned:job.head,ref:''}));
    LOCAL_BINDINGS.delivery={writerRoutes:[access33,access23]};
    const opts={ticket:job.key,requestId:job.id,stage:'github-update-base',cwd:job.worktree,artifactsRoot:f.artifactRoot(job)};
    const previous=resolve(opts.artifactsRoot,'prior-check.txt');writeFileSync(previous,'prior evidence');
    let models=0,output='',path='';
    const resultHead='f'.repeat(40);
    const agents=new Agents(f.store,async(program,args,o)=>{
        if(program==='git'){
            if(args[0]==='remote')return 'https://github.com/'+route.repository+'.git';
            if(args.includes('--show-toplevel'))return job.worktree;
            if(args.includes('HEAD'))return job.head;
            if(args[0]==='branch')return job.branch;
            if(args.includes('--porcelain=v2'))return '# branch.oid '+ (fault==='late checkout'?'0'.repeat(40):job.head)+'\n# branch.head '+job.branch;
            if(args[0]==='status')return '';
            throw new Error('Unexpected injected git read');
        }
        expect(program).toBe('codex');
        if(args[0]==='mcp'){
            if(fault==='swap directory'){
                const leaf=resolve(opts.artifactsRoot,'writer-checks-'+f.store.state.workLog!.at(-1)!.id);
                renameSync(leaf,leaf+'-old');symlinkSync(opts.artifactsRoot,leaf);
            }
            return '[]';
        }
        models++;
        output=args[args.indexOf('--add-dir')+1];
        expect(args.filter(v=>v==='--add-dir')).toHaveLength(1);
        expect(output).toBe(resolve(opts.artifactsRoot,'writer-checks-'+f.store.state.workLog!.at(-1)!.id));
        expect(o?.input).toContain('save their full output under '+output+'.');
        expect(o?.input).not.toContain('save their full output under '+opts.artifactsRoot+'.');
        path=resolve(output,'checks.txt');
        if(fault==='hard link')linkSync(previous,path);else writeFileSync(path,'exact output');
        const schema=JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
        const result = {...freshStageResult(job,resultHead,fault==='prior file'?previous:path,false),...retained,prerequisites:[],resolution:null,
            ...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}: {})};
        if (fault === 'output limit') {
            expect(o?.input).not.toContain('COMPLETION CHECKPOINT:');
            const dir = resolve(f.store.dataRoot, 'sessions', f.store.state.workLog!.at(-1)!.id);
            writeFileSync(resolve(dir, 'completed-output.json'), JSON.stringify(ResultSchema.parse(result)));
            throw new Error('max_output_tokens');
        }
        return nativeResult(result,o);
    });
    const remote=(sha=route.acceptedHead)=>({number:route.pr,state:'open',head:{sha,ref:job.branch,repo:{full_name:route.repository}}});
    vi.spyOn(f.delivery,'verifyPR').mockResolvedValue(remote());
    const run=()=>agents.run('developer', 'Run the repository checks and save their full output under '+opts.artifactsRoot+'.',ResultSchema,opts);
    return {...f,route,job,opts,run,remote,previous,models:()=>models,path:()=>path};
}
