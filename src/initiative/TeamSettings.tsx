import { useState } from 'react';
import { Button, SectionTitle, inputField, mutedCopy } from '../ui';
import { PERSONAS, type Role } from '../shared';
import { useTeam } from './useTeam';

export function TeamSettings({project}: {project:string}) {
    const [preview,setPreview] = useState(false);
    const {data,error,busy,change} = useTeam(project,false,preview);
    if (!data) return <p role="status">{error || 'Loading initiative settings…'}</p>;
    const {team,control,trial,metrics} = data;
    return <section className="grid gap-4 text-13">
        <SectionTitle>Project initiative</SectionTitle>
        <p role="status">{error || ({off:'Off',propose:'Investigate and propose',limited:'Limited delivery'})[team.mode]}</p>
        <div className="flex flex-wrap gap-2">{(['off','propose','limited'] as const).map(mode=><Button key={mode}
            disabled={busy||team.mode===mode||mode==='limited'&&(!trial.ready||team.mode!=='propose')}
            onClick={()=>change({action:'mode',mode})}>{{off:'Off',propose:'Investigate and propose',limited:'Enable limited delivery'}[mode]}</Button>)}</div>
        <p className={mutedCopy}>Limited delivery applies to future documentation, tests and narrow bug fixes. Existing proposals stay internal.</p>
        <p>Trial · {trial.days} days · {trial.assessed} assessed</p>
        {trial.reasons.map(r=><p key={r}>{r}</p>)}
        <p>{metrics.accepted} accepted · {metrics.declined} declined · {metrics.verified} verified</p>
        <SectionTitle>Experience</SectionTitle>
        <Button onClick={()=>setPreview(true)} disabled={preview}>Preview verified history</Button>
        {preview && <><p>{data.preview.eligible} eligible · {data.preview.skipped} passed steps without attributable proof</p>
            {Object.entries(data.preview.byRole).map(([r,n])=><p key={r}>{PERSONAS[r as Role].name} · {n}</p>)}
            <Button disabled={busy} onClick={()=>change({action:'import'})}>{team.imported?'Refresh experience':'Import and keep current'}</Button></>}
        <SectionTitle>Office-wide activity</SectionTitle>
        <Button disabled={busy} onClick={()=>change({action:'controls',paused:!control.paused,limits:control.limits})}>
            {control.paused?'Resume employee initiative':'Pause employee initiative'}</Button>
        <form className="grid gap-3" onSubmit={event=>{event.preventDefault();
            const limits = Object.fromEntries([...new FormData(event.currentTarget)].map(([key,n])=>[key,Number(n)]));
            void change({action:'controls',paused:control.paused,limits});}}>
            {(['investigations','meetings','turns'] as const).map(k=><label key={k} className="grid gap-2">
                {control.used[k]} {k} today · daily limit
                <input className={inputField} type="number" name={k} min={0} max={{investigations:12,meetings:8,turns:64}[k]} required defaultValue={control.limits[k]}/>
            </label>)}
            <Button type="submit" disabled={busy}>Save daily limits</Button>
        </form>
    </section>;
}
