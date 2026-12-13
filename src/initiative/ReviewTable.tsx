import { useState } from 'react';
import { Button, Tag, inputField, mutedCopy, SectionTitle } from '../ui';
import { PERSONAS } from '../shared';
import { employeeDecision, type Inquiry } from '../contracts/initiative';
import { useTeam } from './useTeam';

export function ReviewTable({project,initial,open,harper,inbox=false,empty}: {empty?:React.ReactNode;project:string;initial?:string;open?:(id:string)=>void;harper?:()=>void;inbox?:boolean}) {
    const team = useTeam(project,true);
    const [selected,select] = useState(initial);
    const items = team.data?.team.inquiries.filter(q => !inbox || employeeDecision(q,team.data?.suggestions[q.id]?.exact)).reverse() ?? [];
    const item = items.find(q=>q.id===selected);
    if (inbox && !items.length) return team.error ? <p role="alert">{team.error}</p> : team.data ? <>{empty}</> : null;
    return <section aria-label="Employee discussions" className="my-4 grid min-w-0 gap-3 wrap-anywhere">
        <SectionTitle>{inbox ? 'Decisions for you' : 'Meetings and investigations'}</SectionTitle>
        {team.error && <p role="alert">{team.error}</p>}
        {team.data && !items.length && <p className={mutedCopy}>No discussions yet. Employees bring questions here when another perspective would help.</p>}
        {item ? <><Button onClick={()=>select(undefined)}>All discussions</Button>
            <Thread key={item.id} item={item} team={team} open={open} harper={harper}/></> :
            items.map(q=><Button layout="row" key={q.id} onClick={()=>select(q.id)}>
                {q.question} · {q.meetingAt && !q.endedAt ? 'Meeting open' : q.state}</Button>)}
    </section>;
}

function Thread({item:q,team,open,harper}:{item:Inquiry;harper?:()=>void;team:ReturnType<typeof useTeam>;open?:(id:string)=>void}) {
    const [text,setText] = useState('');
    const meeting = q.meetingAt && !q.endedAt;
    const related=team.data?.suggestions[q.id];
    const sends = team.data?.github;
    const actions = q.harperId ? [] : q.error && q.phase==='done' ? ['resolve'] : meeting ? ['join','end'] : q.state==='delivery' || (q.state==='deferred' && q.improvement) || q.phase!=='done' ? ['decline'] : q.proposal && q.phase==='done' && !q.improvement && !related?.exact && q.state!=='declined' ? ['accept','defer','decline'] : [];
    return <>
        <h3 className="font-heading text-18">{q.question}</h3>
        <div className="flex flex-wrap gap-2"><Tag>{meeting ? 'Meeting open' : q.state}</Tag>
            {q.participants.map(r=><Tag key={r}>{PERSONAS[r].name}</Tag>)}</div>
        {open && <Button onClick={()=>open((q.meetingAt?'meeting:':'investigation:')+q.id)}>Explore in Brain</Button>}
        <ol aria-label="Discussion" className="grid gap-3">{q.posts.map((p,i)=><li key={i} className="rounded-8 bg-report p-4">
            <strong>{p.author==='owner'?'Joe':PERSONAS[p.author].name}</strong> · {p.phase}
            <p className="my-2 whitespace-pre-wrap text-13">{p.text}</p>
            {p.author!=='owner' && <Tag>{p.verdict}</Tag>}
            {p.evidence.length>0 && <details className="mt-2 text-12"><summary className="cursor-pointer">Sources · {p.evidence.length}</summary>{p.evidence.map(ref=><p key={ref}>{ref}</p>)}</details>}
        </li>)}</ol>
        {q.proposal && <div className="grid gap-2 text-13"><SectionTitle>Recommendation</SectionTitle>
            <strong>{q.proposal.change}</strong><p>{q.proposal.benefit}</p>
            <p>Alternative · {q.proposal.alternative}</p><p>Risk · {q.proposal.risk}</p><p>Check · {q.proposal.reproduction}</p>
            {q.proposal.criteria.map((c,i)=><p key={i}>{c}</p>)}<p>{q.proposal.paths.join(', ')}</p></div>}
        {related && <aside className="grid gap-2 rounded-8 bg-report p-4 text-13">
            <strong>{related.declined ? 'Previously declined at Harper’s desk' : q.harperId && q.state==='accepted' ? 'Sent to Harper' : related.exact ? 'Harper already has this suggestion' : 'Compare with Harper’s suggestion'}</strong>
            <p>{related.statement}</p>
            <p>{related.declined ? 'No issue filed from this suggestion.' : related.filed ? 'Issue already filed.' : 'Review in Lessons → Suggested changes. Filing there requests delivery.'}</p>
            {harper && !related.declined && <Button onClick={harper}>Open Harper’s desk</Button>}
        </aside>}
        {q.harperId && !related && <p>Sent to Harper. The suggestion is no longer pending.</p>}
        {q.decision && <p><strong>Decision</strong> · {q.decision}</p>}
        {q.followUp && <p>{PERSONAS[q.assignee || q.owner].name} · {q.followUp}</p>}
        {q.error && <p role="status">{q.error}</p>}
        {q.outcome && <p>{q.outcome}</p>}
        {q.changes.filter(c=>!c.text.startsWith('Joe · join · ')).map((c,i)=><small key={i}>{c.at.slice(0,10)} · {c.text}</small>)}
        {!!actions.length && <>
            <label className="grid gap-2 text-13">{meeting?'Ask a question or give direction':actions.includes('accept')?'Decision note (optional for acceptance)':'Decision and reason'}
                <textarea className={inputField} value={text} onChange={e=>setText(e.target.value)} maxLength={800}/></label>
            {!meeting && <p className={mutedCopy}>{q.state==='delivery' ? 'Decline stops further delivery. Existing external actions remain recorded.' : sends && actions.includes('accept') ? 'Accepting adds this proposal to Harper’s Suggested changes. Only File issue creates a GitHub issue.' : 'Records an internal decision only. Goals and delivery require their own actions.'}</p>}
            <div className="flex flex-wrap gap-2">{actions.map(operation=><Button key={operation} disabled={(!text.trim() && operation!=='accept')||team.busy}
                onClick={async()=>{if(await team.change({action:'meeting',id:q.id,operation,text:text.trim() || 'Accepted',
                    ...(operation==='accept' && related && !related.exact ? {compared:{id:related.id,revision:related.revision}}:{})}))setText('');}}>
                {operation==='join'?'Contribute':operation==='end'?'End meeting':operation==='accept' && sends?(related?'Accept as distinct and send to Harper':'Accept and send to Harper'):operation[0].toUpperCase()+operation.slice(1)}</Button>)}</div>
        </>}
    </>;
}
