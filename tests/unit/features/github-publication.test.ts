import { GitHubIssuePublisher } from '../../../server/github/issue-publication';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import type { FeatureManifestItem, FeatureOperation } from '../../../src/contracts/features';
import { afterEach,expect,test } from 'vitest';
import { GitHubFeaturePublisher } from '../../../server/features/github-publication';
import { fixture } from './test-store';
afterEach(cleanupFakes);
test('GitHub read-back rejects ambiguous provenance and verifies final content independently of initial assignment',async()=>{
 const f=fixture();try{
  const body='office-feature-'+f.feature.id+'-item-one';
  const issue={number:10,html_url:'https://github.com/JFusco/brain/issues/10',state:'open',user:{login:'JFusco'},title:'Feature',body,labels:[],assignees:[{login:'JFusco'}]};
  let matches=[issue,issue];
  const run=async(_program:string,args:string[])=>JSON.stringify(args.includes('--slurp')?[matches]:issue);
  const p=new GitHubFeaturePublisher(f.store,f.feature,run);
  const create={id:'create',kind:'create',payload:{title:'Feature',body,labels:[],assignees:[]},expected:{}};
  const item={id:'one',operations:[create,{id:'assign',kind:'assign',payload:{assignees:['JFusco']},expected:{}}]} as any;
  expect(await p.verifyFinal(item,{key:'GH-10',url:issue.html_url})).toBe(true);
  expect((await p.readBack({payload:{operation:create,key:'',marker:body}} as any)).verified).toBe(false);
  matches=[issue];issue.assignees=[];
  expect((await p.readBack({payload:{operation:create,key:'',marker:body}} as any)).verified).toBe(true);
  expect(await p.verifyFinal(item,{key:'GH-10',url:issue.html_url})).toBe(false);
  issue.user.login='other';
  expect((await p.readBack({payload:{operation:create,key:'',marker:body,additiveOwners:true}} as any)).verified).toBe(false);
  issue.user.login='JFusco';issue.assignees=[{login:'alice'},{login:'bob'}];
  expect((await p.readBack({payload:{operation:create,key:'',marker:body,additiveOwners:true}} as any)).verified).toBe(true);
  expect((await p.readBack({payload:{operation:create,key:'',marker:body}} as any)).verified).toBe(false);
  expect(await p.verify({key:'GH-10',url:issue.html_url},{id:'assign',kind:'assign',payload:{assignees:['alice']},expected:{}})).toBe(true);
 }finally{f.close();}
});
test('content verification lets a separate approved assignment add Bob and refuses incompatible old preparations before writing', async () => {
 const f = fixture();
 try {
  const current = { title: 'Original', body: 'Some text', labels: [], assignees: ['alice'] };
  const desired = { ...current, title: 'Updated', assignees: ['alice', 'bob'] };
  const url = 'https://github.com/JFusco/brain/issues/10';
  const issue = { ...current, number: 10, html_url: url, state: 'open', assignees: [{ login: 'alice' }] };
  const methods: string[] = [];
  const publisher = new GitHubFeaturePublisher(f.store, f.feature, async (_bin, args, options) => {
   if (args.includes('PATCH')) {
    const patch = JSON.parse(options!.input!);
    expect(patch).toEqual({ title: desired.title, body: desired.body, labels: [] });
    Object.assign(issue, patch); methods.push('PATCH');
   }
   if (args.includes('POST')) { issue.assignees.push({ login: 'bob' }); methods.push('POST'); }
   return JSON.stringify(issue);
  });
  const item = {} as any, key = 'GH-10', marker = 'fixture';
  const update = { id: 'update', kind: 'update', payload: desired, expected: current } as const;
  const assign = { id: 'assign', kind: 'assign', payload: { assignees: ['alice', 'bob'] }, expected: {} } as const;
  await expect(publisher.preflight(item, update, key, { payload: {} } as any)).rejects.toThrow('Historical');
  expect(methods).toEqual([]);
  await publisher.preflight(item, update, key, { payload: { additiveOwners: true } } as any);
  const receipt = await publisher.dispatch(item, update, key, marker);
  expect(await publisher.verify(receipt, update)).toBe(true);
  expect(await publisher.verify(receipt, assign)).toBe(false);
  await publisher.dispatch(item, assign, key, marker);
  expect(await publisher.verify(receipt, assign)).toBe(true);
  expect(methods).toEqual(['PATCH','POST']);
 } finally { f.close(); }
});

test('changed issue content blocks an update before dispatch',async()=>{
 const f=fixture();try{
 const p=new GitHubFeaturePublisher(f.store,f.feature,async()=>JSON.stringify({title:'Changed',body:'Original',labels:[],assignees:[]}));
 const content={title:'Original',body:'Original',labels:[],assignees:[]};
 await expect(p.preflight({} as any,{kind:'update',payload:content,expected:content} as any,'GH-10')).rejects.toThrow('changed');
 }finally{f.close();}
});

test('triage publication protects existing and concurrently chosen Status values', async () => {
 const f = fakeGitHub();
 f.store.state.coordination!.triage = { enabled:true, generation:1, assignee:'JFusco' };
 const publisher = new GitHubIssuePublisher(f.store, { id:'fixture', marker:()=> 'fixture' }, f.execute);
 const op: FeatureOperation = { id:'backlog', kind:'board', expected:{},
  payload:{ action:'status', projectId:'project', fieldId:'status', optionId:'backlog', name:'Backlog' } };
 const item: FeatureManifestItem = { id:'item', action:'update', key:'GH-5', title:'Fixture', predecessor:'', criteria:[], operations:[op] };
 f.state.cards[0].status='progress';
 await expect(publisher.preflight(item, op, item.key)).rejects.toThrow('newly created issue');
 item.action='create';
 f.state.cards[0].status='backlog';
 await publisher.dispatch(item, op, item.key, 'fixture');
 f.state.cards[0].status='';
 await publisher.preflight(item, op, item.key);
 f.state.cards[0].status='progress';
 await expect(publisher.dispatch(item, op, item.key, 'fixture')).rejects.toThrow('different lane');
 expect(f.state.cards[0].status).toBe('progress');
 expect(f.state.mutations.filter(row => row.method !== 'GET')).toEqual([]);
});
