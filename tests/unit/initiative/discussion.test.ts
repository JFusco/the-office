import { describe,it,expect } from 'vitest';
import { fixture,answer,base,read } from './fixture';
import { newInquiry } from '../../../server/initiative/schedule';
import { meetingBrief } from '../../../server/initiative/brief';
import { sourcePacket } from '../../../server/initiative/source-packet';
import { acceptTurn,contribution,contributionFor,speaker } from '../../../server/initiative/discussion';
import { verifiedReferences } from '../../../server/initiative/citations';
import { qualifies } from '../../../server/initiative/trial';

describe('employee communication',()=>{
    it('separates preparation, discussion, assessment and decisions and retains resolved objections',()=>{
        const f=fixture(),team=f.team(),q=newInquiry(team,f.now(),true),control=f.control();
        q.owner='analyst'; q.participants=[q.owner];
        team.inquiries.push(q);
        const say=(a=answer())=>acceptTurn(team,q,a,f.now(),control);
        const brief=()=>meetingBrief(f.store,team,q,control).prompt;
        say(answer({invite:['qa','developer','knowledge'],text:'Initial hypothesis',verdict:'uncertain'}));
        expect(control.used.meetings).toBe(1);
        expect(brief()).not.toContain('Initial hypothesis');
        say(answer({text:'Different hypothesis',verdict:'challenge'}));
        expect(brief()).not.toContain('Different hypothesis');
        say();say();
        expect(speaker(q)).toBe('qa');
        expect(brief()).toContain('Different hypothesis');
        say();say();say();
        expect(q.posts.filter(p=>['prepare','discuss','decide'].includes(p.phase))).toHaveLength(6);
        expect(speaker(q)).toBe('lead');
        expect(brief()).not.toContain('Initial hypothesis');
        say();say();say();
        expect(q.state).toBe('accepted');
        expect(qualifies(q)).toBe(true);
        q.posts.find(p=>p.phase==='discuss')!.verdict='challenge';
        expect(qualifies(q)).toBe(false);
        expect(()=>say()).toThrow();
    });
    it('does not fabricate participation or a recommendation once meeting capacity is gone',()=>{
        const f=fixture(),team=f.team(),q=newInquiry(team,f.now(),true),control=f.control();
        control.limits.meetings=0;
        acceptTurn(team,q,answer({invite:['lead']}),f.now(),control);
        expect(q.state).toBe('deferred');
        expect(q.meetingAt).toBeUndefined();
        expect(contribution.safeParse({...answer(),author:'cto'}).success).toBe(false);
    });
    it('keeps conflicting recommendations on shared evidence and declines an exact repeat',()=>{
        const f=fixture(),team=f.team(),control=f.control();
        const investigate=(question:string,change:string)=>{
            const q={...newInquiry(team,f.now(),true),base};
            team.inquiries.push(q);
            acceptTurn(team,q,answer({question,evidence:['src/parser.ts@'+base],
                proposal:{...answer().proposal!,change,paths:['src/parser.ts']}}),f.now(),control);
            return q;
        };
        const first=investigate('Should src/parser.ts accept empty lines?','Accept empty lines.');
        const opposite=investigate('Should src/parser.ts reject empty lines?','Reject empty lines.');
        const sameQuestion=investigate(first.question,'Require an option to allow empty lines.');
        const repeated=investigate(first.question,first.proposal!.change);

        expect(opposite).toMatchObject({phase:'assess',state:'proposed',proposal:{change:'Reject empty lines.'}});
        expect(opposite.changes).toContainEqual({at:f.now(),text:'Compare with the earlier investigation: '+first.question});
        expect(sameQuestion).toMatchObject({phase:'assess',state:'proposed'});
        expect(repeated).toMatchObject({phase:'done',state:'declined',decision:'Already investigated. '+first.question});
        expect(repeated.proposal).toBeUndefined();
    });
    it('supplies only safe blobs pinned to the reviewed commit and rejects guesses',()=>{
        const f=fixture(),q={...newInquiry(f.team(),f.now(),true),base};
        const sources=sourcePacket('isolated',q,read);
        expect(sources.map(s=>s.path)).toEqual(['README.md']);
        const schema=contributionFor(new Set(sources.map(s=>s.path)));
        expect(schema.safeParse(answer()).success).toBe(true);
        expect(schema.safeParse(answer({evidence:['README.md: setup is missing']})).success).toBe(false);
        expect(contributionFor(new Set()).safeParse(answer({evidence:[]})).success).toBe(true);
        expect(contributionFor(new Set()).safeParse(answer()).success).toBe(false);
        expect(sources[0].excerpt).not.toContain('superprivatevalue');
        expect(verifiedReferences(f.store,['../x','README.md','README.md'],read,base)).toEqual(['README.md@'+base]);
        expect(sourcePacket('isolated',q,()=>{throw Error()})).toEqual([]);
    });
});

it('reads a large pinned tree while refusing oversized blobs',async()=>{
    const f=fixture();
    const {execFileSync}=await import('node:child_process');
    const git=(args:string[],input='')=>execFileSync('git',args,{input,cwd:f.store.dataRoot,encoding:'utf8'}).trim();
    git(['init','--quiet']);
    const blob=(input:string)=>git(['hash-object','-w','--stdin'],input);
    const small=blob('Small source example'),large=blob('x'.repeat(300000));
    const rows=Array.from({length:6000},(_,i)=>'100644 blob '+small+'\tfile'+i+'.ts').join('\n');
    expect(rows.length).toBeGreaterThan(256*1024);
    const src=git(['mktree'],rows+'\n');
    const root=git(['mktree'],'040000 tree '+src+'\tsrc\n100644 blob '+large+'\tREADME.md\n');
    const q={...newInquiry(f.team(),f.now(),true),base:root};
    const packet=sourcePacket(f.store.dataRoot,q);
    expect(packet.length).toBe(5);
    expect(packet.every(s=>s.excerpt==='Small source example')).toBe(true);
});
