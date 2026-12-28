import { CommandFailure } from '../../../server/workers/process';
import { provider, connected, directory, person } from './slack/directory-fixture';
import { projectById } from '../../../server/office/projects';
import { afterEach,expect,test } from 'vitest';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { coordination } from '../../../server/scheduling/coordination';
import { configureNotices,queueMergeNotice,MergeNotifications,retryRecipientLookup } from '../../../server/conversations/notifications';
import { SlackMessages } from '../../../server/conversations/slack';
const stores:Store[]=[];afterEach(()=>stores.splice(0).forEach(s=>s.close()));
function setup(){const store=new Store(':memory:');stores.push(store);store.state.coordination=coordination();const engine=new Engine(store);return {store,engine,notices:new MergeNotifications(store,engine,provider(),connected)};}
const request={key:'CEC-999',prUrl:'https://example.invalid/pr/1',mergeCommit:'a'.repeat(40),mergedAt:'2099-01-01T00:00:00Z',summary:'Build observation separate.',assignees:[{id:'assignee',email:'person@example.invalid'}],reporter:{id:'assignee',email:'person@example.invalid'}};
test('per-project notices default off, exclude history and deduplicate assignee/reporter',()=>{
 const {store}=setup();queueMergeNotice(store,request);expect(store.state.coordination!.notices!.entries).toHaveLength(0);
 configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,{...request,mergedAt:'2020-01-01T00:00:00Z'});expect(store.state.coordination!.notices!.entries).toHaveLength(0);
 queueMergeNotice(store,request);queueMergeNotice(store,request);expect(store.state.coordination!.notices!.entries).toHaveLength(1);
});
test('automatic notices reuse durable Slack send + send-receipt confirmation, never duplicate',async()=>{
 const {store,engine,notices}=setup();configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:'assignee = Person Fixture'});queueMergeNotice(store,request);let sends=0;
 const ts=(Date.now()/1000).toFixed(6),receipt={channelId:'D123',messageTs:ts,permalink:`https://fixture.slack.com/archives/D123/p${ts.replace('.','')}`,detail:'Synthetic only'};
 engine.agents.sendSlack=async()=>{sends++;expect(store.state.slackDeliveries![0].status).toBe('sending');return receipt;};engine.agents.verifySlack=async()=>({...receipt,preview:'', found:true,targetId:'U123',workspaceId:'T123',text:store.state.coordination!.notices!.entries[0].text});
 await notices.pump();await notices.pump();expect(sends).toBe(1);expect(store.state.coordination!.notices!.entries[0].status).toBe('sent');expect(store.state.slackDeliveries![0].status).toBe('confirmed');
});
test('disabled, ambiguous and interrupted notices never send automatically',async()=>{
 const {store,engine}=setup();configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,request);
 const notices=new MergeNotifications(store,engine,provider(),async(_,run)=>run(directory([person,{...person,'User ID':'U456'}])));await notices.pump();expect(store.state.coordination!.notices!.entries[0].status).toBe('blocked');expect(store.state.slackDeliveries).toHaveLength(0);
 const n=store.state.coordination!.notices!.entries[0];n.status='working';store.recover();expect(n.status).toBe('uncertain');await notices.pump();expect(store.state.slackDeliveries).toHaveLength(0);
 await expect(new SlackMessages(store,engine.agents).sendNotification(n.id,{targetType:'person',targetId:'U123',targetName:'Unknown',workspaceId:'T123',text:n.text})).rejects.toThrow('authorization');
 n.status='queued';configureNotices(store,{enabled:false,recipients:'both',workspace:'Fixture',mappings:''});await notices.pump();expect(n.status).toBe('cancelled');
});

test('only a proven interrupted recipient read without a send attempt can be retried',()=>{
 const {store}=setup();configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,request);
 const n=store.state.coordination!.notices!.entries[0];n.status='blocked';n.detail='Error: Worker paused';
 expect(()=>retryRecipientLookup(store,n.key)).toThrow('Only a recipient lookup');
 (store.state.workLog??=[]).push({requestId:n.id,stage:'slack-recipient',status:'interrupted'} as any);
 retryRecipientLookup(store,n.key);expect(n.status).toBe('queued');
 n.status='blocked';n.detail='Error: Worker paused';store.state.slackDeliveries!.push({requestId:n.id} as any);
 expect(()=>retryRecipientLookup(store,n.key)).toThrow('no Slack delivery');
});
test('a recipient lookup that failed without an effect of unknown outcome can be retried; one that may have acted cannot',()=>{
 const {store}=setup();configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,request);
 const n=store.state.coordination!.notices!.entries[0],log=(store.state.workLog??=[]);
 const block=()=>{n.status='blocked';n.detail='Error: codex exited 1: You’ve hit your usage limit.';};
 const last=(failure?:object,stage='slack-recipient')=>{log.length=0;log.push({requestId:n.id,stage,status:'failed',failure} as any);};
 for(const category of ['other','provider-limit','timeout','transient-read']){block();last({category,dispatched:true,detail:'refused'});retryRecipientLookup(store,n.key);expect(n.status,category).toBe('queued');}
 block();last({category:'uncertain-effect',dispatched:true,detail:'Worker output limit exceeded'});expect(()=>retryRecipientLookup(store,n.key)).toThrow('Only a recipient lookup');
 last({category:'other',dispatched:true,detail:'left subprocesses',code:'surviving-subprocesses'});expect(()=>retryRecipientLookup(store,n.key)).toThrow('Only a recipient lookup');
 last(undefined);expect(()=>retryRecipientLookup(store,n.key)).toThrow('Only a recipient lookup');
 last({category:'other',dispatched:true,detail:'refused'},'slack-send');expect(()=>retryRecipientLookup(store,n.key)).toThrow('Only a recipient lookup');
 expect(n.status).toBe('blocked');
 // A failed lookup after which a send was attempted is still refused.
 last({category:'other',dispatched:true,detail:'refused'});store.state.slackDeliveries!.push({requestId:n.id} as any);expect(()=>retryRecipientLookup(store,n.key)).toThrow('no Slack delivery');
});

test('GitHub assignee email is read from the exact provider profile before Slack matching',async()=>{
 const store=new Store(':memory:',projectById('brain'));stores.push(store);store.state.coordination=coordination();const engine=new Engine(store);engine.slackIdentityContext=()=>[{targetId:'U123',workspaceId:'T123',confirmedAt:'2026-10-28T00:00Z'}];
 configureNotices(store,{enabled:true,recipients:'assignee',workspace:'Fixture',mappings:''});queueMergeNotice(store,{...request,assignees:[{id:'JFusco'}]});
 const execute=async(_b:string,args:string[])=>{expect(args).toEqual(['api','users/JFusco']);return JSON.stringify({login:'JFusco',email:'joe@example.invalid'});};
 const queries:string[]=[];
 const notices=new MergeNotifications(store,engine,execute,async(_,run)=>run({...directory([]),search:async query=>{queries.push(query);return directory([]).search(query);}}));
 await notices.pump();expect(queries).toEqual(['joe@example.invalid']);expect(store.state.coordination!.notices!.entries[0].email).toBe('joe@example.invalid');expect(store.state.slackDeliveries).toHaveLength(0);
});

test('a configured channel gets one merge post that tags people, skips the lookup and sends as a channel',async()=>{
 const {store,engine}=setup();
 const {configureChannelNotices}=await import('../../../server/conversations/channel-notice');
 expect(()=>configureChannelNotices(store,{enabled:true,channelId:'not-a-channel',channelName:'x',workspaceId:'T123',mentionIds:[]})).toThrow();
 configureChannelNotices(store,{enabled:true,channelId:'C0DELIVER',channelName:'delivery',workspaceId:'T123',mentionIds:['U111','U222','U111']});
 queueMergeNotice(store,{...request,mergedAt:'2020-01-01T00:00:00Z'});expect(store.state.coordination!.notices!.entries).toHaveLength(0); // no backfill
 queueMergeNotice(store,request);queueMergeNotice(store,request);
 const entries=store.state.coordination!.notices!.entries;expect(entries).toHaveLength(1); // DM notices still off; one channel post
 expect(entries[0]).toMatchObject({channel:true,resolved:{targetId:'C0DELIVER',workspaceId:'T123'}});
 expect(entries[0].text.split('\n')[0]).toBe('<@U111> <@U222>');
 let lookups=0,sent:any;
 const notices=new MergeNotifications(store,engine,provider(),async(signal,run)=>{lookups++;return connected(signal,run);});
 const ts=(Date.now()/1000).toFixed(6),receipt={channelId:'C0DELIVER',messageTs:ts,permalink:`https://fixture.slack.com/archives/C0DELIVER/p${ts.replace('.','')}`,detail:'Synthetic only'};
 engine.agents.sendSlack=async delivery=>{sent=delivery;return receipt;};engine.agents.verifySlack=async()=>({...receipt,preview:'', found:true,targetId:'C0DELIVER',workspaceId:'T123',text:entries[0].text.replace('<@U111>','<@U111|Joe>')});
 await notices.pump();
 expect(lookups).toBe(0);expect(sent).toMatchObject({targetType:'channel',targetId:'C0DELIVER'});expect(entries[0].status).toBe('sent');
});

test('changing the channel settings cancels unsent posts and a stale post cannot send',async()=>{
 const {store,engine,notices}=setup();
 const {configureChannelNotices}=await import('../../../server/conversations/channel-notice');
 const settings={enabled:true,channelId:'C0DELIVER',channelName:'delivery',workspaceId:'T123',mentionIds:['U111']};
 configureChannelNotices(store,settings);queueMergeNotice(store,request);
 const notice=store.state.coordination!.notices!.entries[0];
 configureChannelNotices(store,{...settings,mentionIds:['U333']});expect(notice.status).toBe('cancelled');
 notice.status='queued';let sends=0;engine.agents.sendSlack=async()=>{sends++;return {} as any;};
 await notices.pump();expect(notice.status).toBe('cancelled');expect(sends).toBe(0);
 configureChannelNotices(store,{...settings,mentionIds:['U333']});expect(store.state.coordination!.notices!.policy.channel!.enabled).toBe(true); // unchanged settings keep their version
});

test('invalid channel settings explain themselves instead of returning raw validation output',async()=>{
 const {store}=setup();
 const {configureChannelNotices}=await import('../../../server/conversations/channel-notice');
 expect(()=>configureChannelNotices(store,{enabled:true,channelId:'C0DELIVER',channelName:'delivery',workspaceId:'T123',mentionIds:['@joe']})).toThrow('Invalid merge channel: Slack member IDs start with U or W');
 configureChannelNotices(store,{enabled:true,channelId:'C0DELIVER',channelName:'delivery',workspaceId:'T123',mentionIds:['W0GRID']}); // Enterprise Grid member IDs
 expect(store.state.coordination!.notices!.policy.channel!.mentionIds).toEqual(['W0GRID']);
});

test('channel posts never block a person DM retry, and channel edits never cancel a DM mid-lookup',async()=>{
 const {store,engine}=setup();
 const {configureChannelNotices}=await import('../../../server/conversations/channel-notice');
 const channel={enabled:true,channelId:'C0DELIVER',channelName:'delivery',workspaceId:'T123',mentionIds:['U111']};
 configureNotices(store,{enabled:true,recipients:'assignee',workspace:'Fixture',mappings:'assignee = Person Fixture'});configureChannelNotices(store,channel);
 queueMergeNotice(store,request);
 const [post,dm]=store.state.coordination!.notices!.entries;expect(post.channel).toBe(true);expect(dm.channel).toBeUndefined();
 post.status='blocked';dm.status='blocked';store.state.workLog=[{id:'w',requestId:dm.id,stage:'slack-recipient',status:'interrupted'} as any];
 retryRecipientLookup(store,dm.key);expect(dm.status).toBe('queued');
 post.status='sent';
 const notices=new MergeNotifications(store,engine,provider(),async(signal,run)=>{
  configureChannelNotices(store,{...channel,mentionIds:['U222']});
  return connected(signal,run);
 });
 const ts=(Date.now()/1000).toFixed(6),receipt={channelId:'D123',messageTs:ts,permalink:`https://fixture.slack.com/archives/D123/p${ts.replace('.','')}`,detail:'Synthetic only'};
 engine.agents.sendSlack=async()=>receipt;engine.agents.verifySlack=async()=>({...receipt,preview:'', found:true,targetId:'U123',workspaceId:'T123',text:dm.text});
 await notices.pump(dm.id);expect(dm.status).toBe('sent');
 expect(store.state.coordination!.notices!.policy.channel?.mentionIds).toEqual(['U222']);
 expect(store.state.slackDeliveries).toHaveLength(1);
});

test('directory failure leaves only a retryable administrative lookup, never a model dispatch',async()=>{
 const {store,engine}=setup();
 configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});
 queueMergeNotice(store,request);
 let models=0;
 engine.agents.run=async()=>{models++;throw new Error('unexpected model');};
 await new MergeNotifications(store,engine,provider(),async()=>{throw new Error('Directory unavailable');}).pump();
 const n=store.state.coordination!.notices!.entries[0];
 expect(n.status).toBe('blocked');expect(models).toBe(0);expect(store.state.slackDeliveries).toHaveLength(0);
 expect(store.state.workLog?.at(-1)).toMatchObject({provider:'harness',stage:'slack-recipient',requestId:n.id});
 retryRecipientLookup(store,n.key);expect(n.status).toBe('queued');
});
test('a policy change during lookup or an uncertain delivery for the same merge cancels the handoff',async()=>{
 for(const change of ['settings','duplicate']){
  const {store,engine}=setup();
  const settings={enabled:true,recipients:'both',workspace:'Fixture',mappings:''};
  configureNotices(store,settings);queueMergeNotice(store,request);
  const entries=store.state.coordination!.notices!.entries;
  const notices=new MergeNotifications(store,engine,provider(),async(_,run)=>{
   const target=await run(directory());
   if(change==='settings')configureNotices(store,{...settings,mappings:'assignee = Other'});
   else entries.push({...entries[0],id:'other',identity:'another',status:'uncertain',resolved:{targetId:'U123',workspaceId:'T123',targetName:'PF'}});
   return target;
  });
  await notices.pump();expect(entries[0].status).toBe('cancelled');expect(store.state.slackDeliveries).toHaveLength(0);
 }
});

const binding={targetId:'U123',workspaceId:'T123',confirmedAt:'2026-10-28T00:00Z'};
const { 'Workspace ID': _workspace, ...noWorkspace }=person;
test.each(['brain','cec'])('retry refreshes %s identity after mail changes or disappears',async project=>{
 const store=new Store(':memory:',projectById(project));stores.push(store);store.state.coordination=coordination();
 const engine=new Engine(store);engine.slackIdentityContext=()=>[binding];
 configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,request);
 const n=store.state.coordination!.notices!.entries[0];
 let reads=0,sends=0;
 const addresses=[person.Email,'changed@example.invalid',null,person.Email];
 const notices=new MergeNotifications(store,engine,async(program,args,options)=>{
  options?.onSpawn?.(123456);
  return provider(addresses[reads++])(program,args);
 },async(_,run)=>{
  if(reads===1)throw new Error('directory unavailable');
  return run(directory([noWorkspace]));
 });
 engine.agents.sendSlack=async()=>{
  sends++;
  const ts=(Date.now()/1000).toFixed(6);
  return {channelId:'D123',messageTs:ts,permalink:'https://fixture.slack.com/archives/D123/p'+ts.replace('.',''),detail:'Synthetic'};
 };
 for(let i=0;i<3;i++){
  await notices.pump();
  expect(n.status).toBe('blocked');expect(n.email).toBe(addresses[i]||'');expect(sends).toBe(0);
  expect(store.state.workLog?.at(-1)?.processId).toBe(123456);
  retryRecipientLookup(store,n.key);
 }
 await notices.pump();expect(reads).toBe(4);expect(sends).toBe(1);expect(n.status).toBe('sent');
});
test.each([
 { category: 'uncertain-effect', code: undefined, retryable: false },
 { category: 'other', code: 'surviving-subprocesses', retryable: false },
 { category: 'transient-read', code: undefined, retryable: true },
] as const)('keeps retry eligibility for $category ($code) while hiding provider diagnostics', async ({ category, code, retryable }) => {
 const privateMarker = 'private-provider-diagnostic@example.invalid';
 for (const interruption of ['none', 'paused', 'settled']) {
  const {store,engine}=setup();
  configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,request);
  const paused = interruption !== 'none';
  let aborted: boolean | undefined;
  await new MergeNotifications(store, engine, async (_program, _args, options) => {
   if (paused) engine.pause();
   if (interruption === 'settled') {
    // The process monitor can finish stopped work before the command rejection reaches the harness.
    const work = store.state.workLog!.at(-1)!;
    store.finishWork(work.id, 'interrupted', work.elapsedMs);
   }
   aborted = options?.signal?.aborted;
   throw new CommandFailure(privateMarker, category, true, code);
  }, connected).pump();
  const notice = store.state.coordination!.notices!.entries[0];
  expect(aborted).toBe(paused);
  expect(notice.status).toBe('blocked');
  expect(notice.detail).not.toContain(privateMarker);
  const retry = () => retryRecipientLookup(store, request.key);
  if (retryable) {
   expect(store.state.workLog?.at(-1)?.status).toBe(paused ? 'interrupted' : 'completed');
   expect(notice.detail).toContain(paused ? 'paused' : category);
   retry();
   expect(notice.status).toBe('queued');
  } else {
   expect(store.state.workLog?.at(-1)).toMatchObject({
    status: interruption === 'settled' ? 'interrupted' : 'failed',
    failure: { category, ...(code && { code }), detail: expect.stringContaining(code ?? category) },
   });
   expect(store.state.workLog?.at(-1)?.failure?.detail).not.toContain(privateMarker);
   expect(notice.detail).toContain(code ?? category);
   expect(retry).toThrow('Only a recipient lookup');
  }
  expect(store.state.slackDeliveries).toHaveLength(0);
 }
});
test('an explicitly failed Jira read blocks a queued notice before directory access', async () => {
 const store = new Store(':memory:', projectById('cec'));
 stores.push(store);
 store.state.coordination = coordination();
 const engine = new Engine(store);
 configureNotices(store, { enabled: true, recipients: 'assignee', workspace: 'Fixture', mappings: 'assignee = Person Fixture' });
 queueMergeNotice(store, request);
 let directoryCalls = 0;
 const notices = new MergeNotifications(store, engine, async (program, args) => {
  const response = JSON.parse(await provider()(program, args));
  return JSON.stringify({ ...response, ok: false });
 }, async () => {
  directoryCalls++;
  throw new Error('Unexpected directory access');
 });
 await notices.pump();
 expect(store.state.coordination!.notices!.entries[0]).toMatchObject({ status: 'blocked', email: '', detail: expect.stringContaining('Incomplete Jira notice identity') });
 expect(directoryCalls).toBe(0);
 expect(store.state.slackDeliveries).toHaveLength(0);
});
test.each([person, noWorkspace])('workspace proof must remain consistent until handoff across projects',async current=>{
 const {store,engine}=setup();
 configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});queueMergeNotice(store,request);
 engine.agents.sendSlack = async () => { throw new Error('Unexpected Slack handoff'); };
 engine.agents.verifySlack = async () => { throw new Error('Unexpected Slack read-back'); };
 const history='Workspace ID' in current ? [] : [binding];
 engine.slackIdentityContext=()=>history.slice();
 const notices=new MergeNotifications(store,engine,provider(),async(_,run)=>{
  const result=await run(directory([current]));
  history.unshift({...binding,workspaceId:'T999'});
  history.push(...Array.from({length:21},(_,i)=>({...binding,targetId:'U99'+i})));
  return result;
 });
 await notices.pump();expect(store.state.coordination!.notices!.entries[0].detail).toContain('conflicting');
 expect(history[0].workspaceId).toBe('T999');
 expect(store.state.slackDeliveries).toHaveLength(0);
});

test('a ticket key cannot pick a recipient from multiple blocked notices', () => {
 const {store}=setup();
 configureNotices(store,{enabled:true,recipients:'both',workspace:'Fixture',mappings:''});
 queueMergeNotice(store,{...request,reporter:{id:'reporter'}});
 const entries=store.state.coordination!.notices!.entries;
 expect(entries).toHaveLength(2);
 for(const n of entries){
  n.status='blocked';
  (store.state.workLog??=[]).push({requestId:n.id,stage:'slack-recipient',status:'completed'} as any);
 }
 expect(()=>retryRecipientLookup(store,request.key)).toThrow('Multiple blocked');
 expect(entries.map(n=>n.status)).toEqual(['blocked','blocked']);
 retryRecipientLookup(store,request.key,entries[0].id);
 expect(entries[1].status).toBe('blocked');
 expect(entries[0].status).toBe('queued');
 expect(entries[0].detail).toContain('can send');
});
