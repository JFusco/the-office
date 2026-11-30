import {expect,test} from 'vitest';
import {scheduledAssessments} from '../../../../server/features/handoff/scheduled-assessments';
import {openAssessment,saveAssessment} from '../../../../server/features/handoff/disposition-store';
import {storeEvidence} from '../../../../server/features/handoff/evidence-artifacts';
import {blankEvidence} from '../../../../server/features/handoff/evidence-contract';
import {handoffFixture} from './fixture';
test('evidence wait and backoff gate claims while queue age does not expire work',()=>{
 const f=handoffFixture();try{
 f.store.state.coordination!.listener.assigned=[{key:'GH-1',status:'OPEN',pickupStatus:'Ready'} as any];
 const e=openAssessment(f.store,'GH-1','v1',true),entry={store:f.store,engine:{},coordinator:{}} as any;
 expect(scheduledAssessments(entry)[0].claimEligible!()).toBe(false);
 e.evidence=storeEvidence(f.store,blankEvidence('brain','GH-1','github','JFusco/brain#1'));saveAssessment(f.store,e);
 const item=scheduledAssessments(entry)[0];expect(item.slot).toBeUndefined();expect(item.work.id).toBe('assessment:'+e.id);
 f.advance(60*60_000);expect(item.claimEligible!()).toBe(true);
 e.nextAt=new Date(f.store.clock.now().getTime()+30_000).toISOString();saveAssessment(f.store,e);
 expect(item.claimEligible!()).toBe(false);f.advance(30_000);expect(item.claimEligible!()).toBe(true);
 }finally{f.close();}
});

test('Backlog assessment is visible but neither scheduled nor claimable until Ready',()=>{
 const f=handoffFixture();try{
 const issue={key:'GH-1',status:'OPEN',pickupStatus:'Backlog'} as any;f.store.state.coordination!.listener.assigned=[issue];
 const e=openAssessment(f.store,'GH-1','v1',true);e.evidence=storeEvidence(f.store,blankEvidence('brain','GH-1','github','repo#1'));saveAssessment(f.store,e);
 const entry={store:f.store,engine:{},coordinator:{}} as any,item=scheduledAssessments(entry)[0];expect(item.eligibility.state).toBe('waiting');expect(item.claimEligible!()).toBe(false);
 issue.pickupStatus='Ready';expect(item.claimEligible!()).toBe(true);
 }finally{f.close();}
});

test('automatic assessment cannot capture or dispatch a saved dashboard episode', async () => {
 const {observeAssessmentAssignments}=await import('../../../../server/features/handoff/observe-assignments');
 const {assessmentEpisodes}=await import('../../../../server/features/handoff/disposition-store');
 const {captureRequests}=await import('../../../../server/features/handoff/capture-store');
 const {maintainCaptureRequests,scheduledCaptures}=await import('../../../../server/features/handoff/scheduled-captures');
 const f=handoffFixture('cms-field-vocabulary');
 try {
  const issue={key:'GH-150',updated:'today',status:'open',pickupStatus:'Ready',dashboardDisposition:'informational'} as const;
  f.store.state.coordination!.listener.assigned=[issue as any];
  observeAssessmentAssignments(f.store,[issue as any],{enabled:true,status:'Ready'} as any);
  expect(assessmentEpisodes(f.store)).toHaveLength(0);
  openAssessment(f.store,issue.key,issue.updated,true,f.store.clock.now());
  maintainCaptureRequests(f.store);
  const entry={store:f.store} as any;
  expect(captureRequests(f.store)).toHaveLength(0);
  expect(scheduledCaptures(entry)).toHaveLength(0);
  const [row]=scheduledAssessments(entry);
  expect(row.eligibility.state).toBe('waiting');
  expect(row.claimEligible!()).toBe(false);
 } finally {f.close();}
});
