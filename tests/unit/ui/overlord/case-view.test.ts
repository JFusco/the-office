import { it,expect } from 'vitest';
import type { OverlordCase } from '../../../../src/contracts/overlord-cases';
import { caseGroups, caseIdentity, caseLabel, handledByOverlord, outboxCase, queueCase, retrospectiveLink } from '../../../../src/office/overlord/case-view';

const active: OverlordCase = {project:'alpha',projectName:'Alpha',key:'GH-12',workId:'job',kind:'delivery',outboxIds:['ticket-job:job'],
    id:'a'.repeat(64),revision:'b'.repeat(64),state:'active',at:'2026-12-17T16:00:00Z',nextAt:null,owner:'Overlord',stage:'publish',
    action:'Check the published work',finding:'',next:'',events:[],lessons:[],retrospective:''};
it('matches the original project, subject and exact outbox item, even when another case shares a ticket', () => {
    const elsewhere = {...active,project:'beta'};
    const old = {...active,state:'verified' as const};
    const cases = [elsewhere,old,active];
    expect(queueCase(cases,{id:'delivery:job',project:'alpha'})).toBe(active);
    expect(queueCase(cases,{id:'maintenance:job',project:'alpha'})).toBeUndefined();
    expect(queueCase(cases,{id:'delivery:other',project:'alpha'})).toBeUndefined();
    expect(outboxCase(cases,'alpha','ticket-job:job')).toBe(active);
    expect(outboxCase(cases,'alpha','ticket-job:other')).toBeUndefined();
    expect(retrospectiveLink(active)).not.toBe(retrospectiveLink(elsewhere));
    expect(caseIdentity(active)).not.toBe(caseIdentity(elsewhere));
    expect(caseLabel(active)).toBe('Alpha · GH-12');
});
it('isolates active claims and actual learning records from waits, decisions and pending retrospectives', () => {
    const cases = (['active','waiting','paused','needs-you','verified','verified'] as const)
        .map((state,index) => ({...active,state,id:String(index),retrospective:index===5?'Retrospective':''}));
    expect(caseGroups(cases)).toEqual({active:[cases[0]],waiting:cases.slice(1,3),decisions:[cases[3]],history:cases.slice(4),
        lessons:[cases[5]],open:4});
});

it('does not reclassify a required approval as an autonomous takeover', () => {
    const approval = 'merge-approval:job';
    const cases = [{...active,outboxIds:[...active.outboxIds,approval]}];
    expect(handledByOverlord(cases,'alpha',{id:approval,status:'open'})).toBe(false);
    expect(handledByOverlord(cases,'alpha',{id:active.outboxIds[0],status:'open'})).toBe(true);
    expect(handledByOverlord(cases,'beta',{id:active.outboxIds[0],status:'open'})).toBe(false);
    expect(handledByOverlord(cases,'alpha',{id:active.outboxIds[0],status:'resolved'})).toBe(false);
});
