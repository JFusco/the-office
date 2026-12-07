import { reconcileOrdinaryLaneWrite } from './base-preflight-status';
import { initialBacklog } from './initial-backlog';
import { assertDeliveryMayMutate } from '../harness/guards';
import { laneWrite, moveCardOnce } from './lane-effect';
import { NOT_AT_TARGET } from '../attempts/draft-retry';
import {command} from '../../workers/process';
import type {Store} from '../../store/store';
import type {TicketJob,BoardUpdate} from '../../../src/shared';
export class ProjectProgress {
 constructor(private store:Store,private execute:typeof command=command){}
 private async graphql(query:string,variables:Record<string,string|number>,readOnly=true){
  const result=JSON.parse(await this.execute('gh',['api','graphql','--input','-'],{input:JSON.stringify({query,variables}),cwd:this.store.project.repo,timeout:60000,readOnly}));
  if(result.errors?.length)throw new Error(result.errors.map((e:any)=>e.message).join('; '));return result.data;
 }
 private async value(item:string,field:string){
  const data=await this.graphql(`query($item:ID!){node(id:$item){... on ProjectV2Item{id fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{optionId field{... on ProjectV2SingleSelectField{id}}}} pageInfo{hasNextPage}}}}}`,{item});
  if(data.node?.id!==item||data.node.fieldValues.pageInfo.hasNextPage)throw new Error('Board status read-back coverage is incomplete');
  return data.node.fieldValues.nodes.find((n:any)=>n.field?.id===field)?.optionId;
 }
 async reconcile(job:TicketJob){
  for(const update of job.boardUpdates||[])if(update.status!=='verified'){
   // A move a recovery read back as not at its target stays a person's: the read never becomes a write.
   const original = update.detail;
   const reconciled = await reconcileOrdinaryLaneWrite(this.store, this.execute, job, update);
   if(!reconciled&&await this.value(update.item,update.field)!==update.option)throw new Error(update.readBack?.outcome==='not-at-target'?`Board transition was ${NOT_AT_TARGET}; a person resolves it`:'Previous board transition remains uncertain; read back the saved attempt before another write');
   update.status='verified';update.detail=reconciled?`Original board transition verified by read-back; prior failure: ${original}`:'Original board transition verified by read-back; no mutation repeated.';this.store.save();
  }
 }
 async reviewStarted(job:TicketJob){
  const config=this.store.project.githubProject;if(!config)return;
  if(job.status!=='working'||!['review','lead-pr'].includes(job.stage))throw new Error('A claimed active review is required before moving its board card');
  const head=job.head, guard=()=>assertDeliveryMayMutate(this.store,this.store.state.coordination?.jobs||[],job,head);guard();
  await this.reconcile(job);
  const data=await this.graphql(`query($owner:String!,$number:Int!){user(login:$owner){projectV2(number:$number){id fields(first:100){nodes{... on ProjectV2SingleSelectField{id name options{id name}}} pageInfo{hasNextPage}}}}}`,{owner:config.owner,number:config.number});
  const project=data.user?.projectV2,fields=project?.fields.nodes.filter((f:any)=>f?.name==='Status');
  if(!project?.id||project.fields.pageInfo.hasNextPage||fields?.length!==1)throw new Error('Project Status metadata is incomplete');
  const field=fields[0],options=field.options.filter((o:any)=>o.name.toLowerCase()==='in review');
  if(options.length!==1)throw new Error('Exactly one In review lane is required; no substitute lane was chosen');
  let after='',item:any;const seen=new Set<string>();
  do{
   const page=(await this.graphql(`query($project:ID!,$after:String){node(id:$project){... on ProjectV2{items(first:100,after:$after){nodes{id content{... on Issue{number repository{nameWithOwner}}}} pageInfo{hasNextPage endCursor}}}}}`,{project:project.id,...(after?{after}:{})})).node?.items;
   if(!page?.nodes)throw new Error('Project items are unavailable');
   item=page.nodes.find((i:any)=>i.content?.number===Number(job.key.slice(3))&&i.content.repository?.nameWithOwner===this.store.project.repository);
   if(item)break;
   if(page.pageInfo.hasNextPage&&(!page.pageInfo.endCursor||seen.has(page.pageInfo.endCursor)))throw new Error('Project item pagination did not advance');
   after=page.pageInfo.hasNextPage?page.pageInfo.endCursor:'';seen.add(after);
  }while(after);
  if(!item)throw new Error('Issue has no existing card on its configured board; no card was created');
  const update:BoardUpdate={stage:job.stage,head:job.head,project:project.id,item:item.id,field:field.id,option:options[0].id,target:options[0].name,at:new Date().toISOString(),status:'verified',detail:'In review lane already verified.'};
  const current=await this.value(item.id,field.id),currentLane=field.options.find((o:any)=>o.id===current)?.name?.toLowerCase();
  const returned=job.technicalReviewResume;
  const resumption=returned?.head===job.head&&(returned.stage??'review')===job.stage?returned.attempt:'';
  const repair=job.stage==='review'&&job.technicalReviewWriter&&job.repairCycle?.phase==='review'?job.repairCycle.attempts:0;
  const operation={id:`${job.stage}:${job.head}:in-review${resumption?':park:'+resumption:''}${repair?':repair:'+repair:''}`};
  const written=laneWrite(this.store,job,operation,item.id);
  if(current!==update.option&&written==='verified')
   throw new Error(`Issue card left ${update.target} after this operation's verified move; the harness will not move it again`);
  const pickup=this.store.state.coordination?.pickup;
  const resumedFromBacklog=!!resumption&&pickup?.enabled&&pickup.status==='Backlog'&&job.technicalReviewResume?.pickup===pickup.status;
  if(!['ready','in progress','in review'].includes(currentLane||'') && !(currentLane==='backlog' && (resumedFromBacklog||initialBacklog(this.store.project.id, job))))throw new Error('Current board lane is deferred, done or unclassified; preserve the human lane before review');
  guard();
  // The issue card's move is one harness Effect bound to this stage, head and lane: one dispatch, read back, never resent.
  // A write sent earlier under the same operation is reconciled by reading, even when the card already shows the lane.
  if(current!==update.option||written==='unread'){
   await moveCardOnce(this.store,this.execute,job,item.id,{projectId:project.id,fieldId:field.id,options:field.options},options[0],operation,guard,update);
   update.detail='In review lane verified after the Office claimed this review.';
  }else(job.boardUpdates??=[]).push(update);
  const board=this.store.state.github?.board,card=board?.items.find(i=>i.number===Number(job.key.slice(3))&&i.repository===this.store.project.repository);if(card)card.status=update.target;
  this.store.emit('review-board-status',`${job.key}: ${update.target} verified; Sam has claimed ${job.pr?`PR #${job.pr}`:'the candidate'} for review.`,'lead',job.key);
 }
}
