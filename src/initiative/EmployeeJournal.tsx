import { useState } from 'react';
import { Button, Tag, inputField, mutedCopy, SectionTitle } from '../ui';
import { PERSONAS, type Role } from '../shared';
import { talents, type Experience } from '../contracts/initiative';
import { useTeam } from './useTeam';

export function EmployeeJournal({role,project,open}: {role:Role;project:string;open?:(id:string)=>void}) {
    const {data,error,busy,change} = useTeam(project);
    const memories = data?.team.memories.filter(m => m.owner === role).reverse() ?? [];
    const items = data?.team.inquiries.filter(q => q.participants.includes(role) || q.assignee === role ||
        q.posts.some(p => p.author === role)).reverse() ?? [];
    const skills = data?.skills.filter(s => s.owner === role) ?? [];
    return <section className="grid min-w-0 gap-4 wrap-anywhere" aria-label="Professional profile">
        <SectionTitle>Profile</SectionTitle>
        <p className={mutedCopy}>{PERSONAS[role].responsibilities}</p>
        <div className="flex flex-wrap gap-2">{talents[role].map(t => <Tag key={t}>{t}</Tag>)}</div>
        {open && <Button onClick={()=>open('employee:'+role)}>Explore in Brain</Button>}
        {error && <p role="alert">{error}</p>}
        <SectionTitle>Development</SectionTitle>
        {skills.map(s => <p key={s.topic}>{s.topic} · {s.level} · {s.count} verified</p>)}
        {!skills.length && <p className={mutedCopy}>No verified assignments recorded here yet.</p>}
        {data?.control.specialties.filter(s=>s.owner===role).map(s=><p key={s.topic}>Across projects · {s.topic} · {s.level}</p>)}
        <SectionTitle>Memory · {memories.length}</SectionTitle>
        {memories.map(memory=><MemoryRow key={memory.id} memory={memory} busy={busy} save={change} open={open}/>)}
        <SectionTitle>Initiative</SectionTitle>
        {items.filter(q=>q.owner===role || q.assignee===role).map(q=><Button key={q.id} layout="row" onClick={()=>open?.('investigation:'+q.id)}>{q.question} · {q.state}</Button>)}
        {!items.length && <p className={mutedCopy}>No investigations or commitments yet.</p>}
        <SectionTitle>Collaboration</SectionTitle>
        {items.filter(q=>q.meetingAt).map(q=><Button key={q.id} layout="row" onClick={()=>open?.('meeting:'+q.id)}>{q.question} · {q.participants.map(r=>PERSONAS[r].name).join(', ')}</Button>)}
        {!items.some(q=>q.meetingAt) && <p className={mutedCopy}>No meetings recorded.</p>}
    </section>;
}

function MemoryRow({memory:m,busy,save,open}:{memory:Experience;busy:boolean;save:ReturnType<typeof useTeam>['change'];open?:(id:string)=>void}) {
    const [text,setText] = useState('');
    return <details className="min-w-0 border-b border-drawer-rule pb-3 text-13">
        <summary className="cursor-pointer">{m.text} · {m.status}</summary>
        <div className="mt-3 grid gap-3">
            <p>{m.at.slice(0,10)} · {m.topic} · {m.source}</p>
            {m.notes.map((n,i)=><p key={i}>{n.at.slice(0,10)} · {n.text}</p>)}
            {m.status !== 'retired' && <>
                <Button onClick={()=>open?.('memory:'+m.id)}>View source links</Button>
                <textarea className={inputField} maxLength={800} aria-label="Memory note or correction" value={text} onChange={e=>setText(e.target.value)}/>
                <div className="flex flex-wrap gap-2">{(['note','correct','retire'] as const).map(op=>
                    <Button key={op} disabled={busy || !text.trim()} onClick={async()=>{if(await save({action:'memory',id:m.id,operation:op,text})) setText('');}}>
                        {{note:'Add note',correct:'Correct wording',retire:'Retire with reason'}[op]}</Button>)}</div>
            </>}
        </div>
    </details>;
}
