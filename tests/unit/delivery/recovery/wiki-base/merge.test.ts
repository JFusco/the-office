import { afterEach, expect, test, vi } from 'vitest';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { BASE, HEAD, cleanupFakes } from '../../support/fake-github';
import { wikiMergeTree } from '../../../../../server/delivery/recovery/wiki-base/merge';
import { command } from '../../../../../server/workers/process';
import { fixture, OLD, NEW, TREE } from './fixture';
afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

test('the published first parent and a shared previous target prove a clean two-parent wiki merge',async()=>{
    const {f,job,git,selected}=fixture();
    git.delta+=git.delta.replace('wiki/journal/one.md','scripts/wiki/graph/data/graph.json');
    expect(await wikiMergeTree(f.delivery,job,selected)).toBe(TREE);
});

test('real Git computes the exact writer tree and refuses non-wiki changes and conflicts',async()=>{
    const {f,job,selected}=fixture();
    const root=resolve(f.root,'real-git'), candidate=resolve(f.root,'saved-merge'), writer=resolve(f.root,'writer');
    const journal='wiki/journal/one.md', conflict='wiki/journal/conflict.md', graph='scripts/wiki/graph/data/graph.json';
    const origin='https://github.com/'+f.store.project.repository;
    const generated='{"graph":"approved integration"}\n';
    mkdirSync(root);
    const localCommand: typeof command = (program,args,options) => command(program,args,{
        ...options,env:{...options?.env,GIT_CONFIG_GLOBAL:'/dev/null',GIT_CONFIG_NOSYSTEM:'1',GIT_ALLOW_PROTOCOL:'file'}
    });
    const git=async(cwd:string,...args:string[]) => (await localCommand('git',args,{cwd})).trim();
    const put=(cwd:string,path:string,body:string)=>{
        mkdirSync(resolve(cwd,path,'..'),{recursive:true});
        writeFileSync(resolve(cwd,path),body);
    };
    const commit=async(cwd:string,message:string)=>{
        await git(cwd,'add','--all');
        await git(cwd,'commit','-qm',message);
        return git(cwd,'rev-parse','HEAD');
    };
    await git(root,'init','-q','-b','main','--template=');
    await git(root,'config','user.name','Wiki fixture');
    await git(root,'config','user.email','wiki@example.test');
    put(root,'source.ts','original\n');
    put(root,journal,'original journal\n');
    put(root,conflict,'original conflict journal\n');
    put(root,graph,'{"graph":"old"}\n');
    await commit(root,'initial');
    await git(root,'worktree','add','-qb','candidate',candidate);
    put(candidate,'source.ts','published source\n');
    put(candidate,conflict,'local journal\n');
    const published=await commit(candidate,'published');
    put(root,'source.ts','target source\n');
    const previous=await commit(root,'previous target');
    await expect(git(candidate,'merge','--no-ff',previous)).rejects.toThrow();
    put(candidate,'source.ts','resolved source\n');
    const local=await commit(candidate,'saved merge');

    // Each target is a real direct two-parent merge of a distinct branch onto the previous target.
    const wikiTarget=async(branch:string, wikiPath:string, nonWiki=false)=>{
        await git(root,'switch','-qc',branch+'-wiki',previous);
        put(root,wikiPath,'remote journal\n');
        put(root,graph,'{"graph":"target"}\n');
        if(nonWiki) put(root,'source.ts','new non-wiki change\n');
        await commit(root,'wiki change');
        await git(root,'switch','-qc',branch,previous);
        await git(root,'merge','--no-ff',branch+'-wiki','-m','merge wiki');
        return git(root,'rev-parse','HEAD');
    };
    const target=await wikiTarget('wiki-target',journal);
    const graphBlob=(await localCommand('git',['hash-object','--stdin'],{cwd:root,input:generated})).trim();
    const selection={...selected,published,local,target,graphBlob};
    job.worktree=candidate;
    f.store.project.target='wiki-target';
    // The canonical origin is validated as usual. Only its target fetch is redirected to the local fixture.
    f.delivery.execute=(program,args,options)=>{
        if(program==='git' && args.join(' ')==='remote get-url origin') return Promise.resolve(origin);
        const localArgs=args[0]==='fetch' ? args.map(arg=>arg===origin ? root : arg) : args;
        return localCommand(program,localArgs,options);
    };
    const approved=await wikiMergeTree(f.delivery,job,selection);
    await git(root,'worktree','add','-qb','writer',writer,published);
    await git(writer,'merge','--ff-only',local);
    await git(writer,'merge','--no-commit','--no-ff',target);
    put(writer,graph,generated);
    expect(await git(writer,'hash-object',graph)).toBe(graphBlob);
    await git(writer,'add','--',graph);
    expect(await git(writer,'write-tree')).toBe(approved);

    f.store.project.target='non-wiki-target';
    const nonWiki=await wikiTarget('non-wiki-target',journal,true);
    await expect(wikiMergeTree(f.delivery,job,{...selection,target:nonWiki})).rejects.toThrow('outside existing wiki journals');
    f.store.project.target='conflicting-target';
    const conflicting=await wikiTarget('conflicting-target',conflict);
    await expect(git(root,'merge-tree','--write-tree',local,conflicting)).rejects.toThrow();
    await expect(wikiMergeTree(f.delivery,job,{...selection,target:conflicting})).rejects.toThrow();
});

test.each(['first','second','octopus','not merge','unrelated','multiple','non-wiki','rename','mode','empty','no journal','conflict','ref'])(
    'rejects ambiguous or changed history: %s',async fault=>{
        const {f,job,git,selected}=fixture();
        if(fault==='first') git.old=BASE+' '+OLD;
        if(fault==='second') git.old=HEAD+' '+BASE;
        if(fault==='octopus') git.next+=' '+HEAD;
        if(fault==='not merge') git.next=OLD;
        if(fault==='unrelated') git.next=HEAD+' '+NEW;
        if(fault==='multiple') git.base+='\n'+HEAD;
        if(fault==='non-wiki') git.delta+=git.delta.replace('wiki/journal/one.md','src/hidden.ts');
        if(fault==='rename') git.delta=git.delta.replace(' M',' R100');
        if(fault==='mode') git.delta=git.delta.replace('100644','120000');
        if(fault==='empty') git.delta='';
        if(fault==='no journal') git.delta=git.delta.replace('wiki/journal/one.md','scripts/wiki/graph/data/graph.json');
        if(fault==='conflict') git.tree+='\nCONFLICT';
        if(fault==='ref') selected.target=HEAD;
        await expect(wikiMergeTree(f.delivery,job,selected)).rejects.toThrow();
        expect(f.state.mutations).toEqual([]);
    });

test.each(['missing','link','mode','wrong blob','unexpected path','extra file','identity','null'])(
    'rejects graph regeneration with %s',async fault=>{
        const {f,job,git,selected}=fixture();
        if(fault==='missing') git.graph='';
        if(fault==='link') git.graph=git.graph.replace('100644','120000');
        if(fault==='mode') git.patch=git.patch.replace(' 100644',' 100755');
        if(fault==='wrong blob') git.patch=git.patch.replace(selected.graphBlob,HEAD);
        if(fault==='unexpected path') git.patch=git.patch.replace('graph.json','graph.js');
        if(fault==='extra file') git.patch+=git.delta;
        if(fault==='identity') selected.graphBlob=OLD;
        if(fault==='null') selected.graphBlob='0'.repeat(40);
        await expect(wikiMergeTree(f.delivery,job,selected)).rejects.toThrow();
        expect(f.state.mutations).toEqual([]);
    });
