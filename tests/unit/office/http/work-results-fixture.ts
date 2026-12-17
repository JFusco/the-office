import { expect } from 'vitest';
import {workResults} from '../../../../server/office/http/work-results';
import { feed } from '../../../../server/office/work-results/contract';
export const at=Date.UTC(2026,5,1);
export const host='127.0.0.1:4318', selection='project=demo&repository=example%2Fapp';
export const endpoint='http://'+host+'/api/work-results?';
const timestamp=new Date(at-15000).toISOString(), head='2'.repeat(40);
const hidden=Object.fromEntries(['summary','blocker','detail','message','path','url','evidence','credentials'].map(key=>[key,'EXCLUDED_MARKER_'+key]));
export function example(stale=false,incomplete=false,repository='Example/App') {
    const step={stage:'review',result:{outcome:'blocked',commit:head,findings:[{id:'ref',status:'open',...hidden}],...hidden}};
    const job={id:'case',key:'GH-8',pr:2,head,steps:[step],status:'completed',requestedAt:timestamp,updatedAt:timestamp,...hidden};
    const routine={id:'routine',key:'GH-9',steps:[],status:'completed',requestedAt:timestamp};
    const store={project:{id:'demo',provider:'github',repository,paused:true},
      state:{paused:true,coordination:{enabled:true,jobs:[routine,job]},workLog:incomplete?Array(10001).fill({id:'log'}):[],maintenance:{runs:[]},
        github:{status:'idle',observedAt:stale?new Date(at-900001).toISOString():timestamp,
            checkProvenance:{2:{repository:repository.toLowerCase(),sha:head,observedAt:timestamp}},
            prs:[{number:2,checks:[{name:'test',status:'completed',conclusion:'success',sha:head,...hidden}]}]}}};
    return store as unknown as NonNullable<Parameters<typeof workResults>[2]>;
}
export function requestFor(params=selection,method='GET',headers:Record<string,string>={host}){
    return new Request(endpoint+params,{headers,method});
}

export async function projectHistory({ jobs = [], workLog = [], runs = [] }: { jobs?: object[]; workLog?: object[]; runs?: object[] }) {
    const store = {
        project: { id: 'demo', provider: 'github', repository: 'example/app' },
        state: { coordination: { jobs }, maintenance: { runs }, workLog, github: { prs: [] } },
    };
    const response = workResults(requestFor(), 'demo', store as unknown as Parameters<typeof workResults>[2], at);
    expect(response.status).toBe(200);
    return feed.parse(await response.json());
}
