import {it,expect} from 'vitest';
import {EMPLOYEE_IDS,type Agent} from '../../../src/shared';
import {meetingSeat,meetingPath,sampleTrip,avatarHome} from '../../../src/scene/scene-motion';
it('gives every participant a seat and keeps their route outside the Review Table',()=>{
    expect(sampleTrip(meetingPath('qa',0),1,1.4,Infinity).walking).toBe(true);
    for(const employee of EMPLOYEE_IDS) for(let seat=0;seat<4;seat++) {
        const path=meetingPath(employee,seat);
        expect(path[0]).toEqual(avatarHome(employee));
        for(let i=0;i<=200;i++){
            const {position:[x,,z]}=sampleTrip(path,i/10,1.4,Infinity);
            expect(Math.hypot(x,z)).toBeGreaterThan(2);
        }
    }
});

it('only seats participants who can attend the current discussion',()=>{
    const meeting={id:'i',at:'now',question:'What changed?',speaker:'qa' as const,participants:['qa' as const,'cto' as const]};
    const agent={id:'cto',activity:'idle'} as Agent;
    expect(meetingSeat(agent,meeting)).toBe(1);
    expect(meetingSeat({...agent,activity:'working'},meeting)).toBe(-1);
    expect(meetingSeat({...agent,id:'qa',activity:'working'},meeting)).toBe(0);
    expect(meetingSeat({...agent,id:'pm'},meeting)).toBe(-1);
    expect(meetingSeat(agent,undefined)).toBe(-1);
});
