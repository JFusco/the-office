import { useState } from 'react';
import { Button, Section, SectionTitle, Select, StatusDot, cx, inputField, mutedCopy, summary } from '../ui';
import { Brain, ChartColumn, ChevronDown, Pause, Play, Settings2, Users } from '../ui/icons';
import { PERSONAS, type Role } from '../shared';
import { trialTargets, type TeamView } from '../contracts/initiative';
import { useTeam } from './useTeam';

const modes = { off: 'Off', propose: 'Investigate and propose', limited: 'Limited delivery' };
const deliveryScope = 'Limited delivery covers new documentation, tests and narrow bug fixes. Existing proposals stay internal.';
const activity = [
    { key: 'investigations', label: 'Investigations', max: 12 },
    { key: 'meetings', label: 'Meetings', max: 8 },
    { key: 'turns', label: 'Model turns', max: 64 },
] as const;

function TrialSummary({ trial, metrics, team }: Pick<TeamView, 'trial' | 'metrics' | 'team'>) {
    const enabled = team.mode === 'limited';
    const ready = team.mode === 'propose' && trial.ready;
    return <section aria-label="Delivery trial" className="grid min-w-0 gap-4 rounded-8 border border-card-line bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
            <SectionTitle><ChartColumn size={16}/>Delivery trial</SectionTitle>
            <span className="inline-flex items-center gap-1.5 text-11 font-emphasis">
                <StatusDot status={enabled || ready ? 'passed' : team.mode === 'off' ? 'disconnected' : 'waiting'}/>
                {enabled ? 'Enabled' : ready ? 'Ready' : team.mode === 'off' ? 'Not started' : 'In progress'}
            </span>
        </div>
        <dl className="grid grid-cols-2 gap-4">
            {[
                { label: 'Days in trial', value: trial.days, goal: trialTargets.days },
                { label: 'Proposals assessed', value: trial.assessed, goal: trialTargets.assessed },
            ].map(({ label, value, goal }) => <div key={label} className="grid min-w-0 content-start gap-1">
                <dt className="text-11 text-muted">{label}</dt>
                <dd className="text-12 tabular-nums text-muted">
                    <strong className="font-display text-23 font-heading text-ink">{value}</strong> / {goal}
                    <progress aria-label={label} value={Math.min(value, goal)} max={goal}
                        className="mt-1 block h-1.5 w-full overflow-hidden rounded-full border-0 bg-secondary-line accent-action [&::-moz-progress-bar]:bg-action [&::-webkit-progress-bar]:bg-secondary-line [&::-webkit-progress-value]:bg-action"/>
                </dd>
            </div>)}
        </dl>
        {!!trial.reasons.length && <details className="group border-t border-card-line pt-3">
            <summary className={cx(summary, 'flex items-center justify-between gap-2 text-12 font-emphasis')}>
                {trial.reasons.length} {trial.reasons.length === 1 ? 'requirement' : 'requirements'} remaining
                <ChevronDown size={15} className="shrink-0 group-open:rotate-180"/>
            </summary>
            <ul className="mt-3 grid list-disc gap-2 ps-4 text-12 text-muted">
                {trial.reasons.map(reason => <li key={reason}>{reason}</li>)}
            </ul>
            {!enabled && <p className={cx(mutedCopy,'mt-3')}>{deliveryScope}</p>}
        </details>}
        <dl aria-label="Proposal outcomes" className="grid grid-cols-3 divide-x divide-card-line border-t border-card-line pt-3 text-center">
            {([['Accepted',metrics.accepted],['Declined',metrics.declined],['Verified',metrics.verified]] as const).map(([name, value]) =>
                <div key={name} className="flex min-w-0 flex-col-reverse items-center">
                    <dt className="text-11 text-muted">{name}</dt>
                    <dd className="text-15 font-heading tabular-nums">{value}</dd>
                </div>)}
        </dl>
    </section>;
}

export function TeamSettings({project}: {project:string}) {
    const [preview,setPreview] = useState(false);
    const {data,error,busy,change} = useTeam(project,false,preview);
    if (!data) return <p role="status">{error || 'Loading initiative settings…'}</p>;
    const {team,control,trial,metrics} = data;
    return <div className="min-w-0 text-13">
        {error && <p role="alert" className="mb-3 text-error wrap-anywhere">{error}</p>}
        <section aria-label="Project mode" className="grid min-w-0 gap-3">
            <SectionTitle><Settings2 size={16}/>Project mode</SectionTitle>
            <Select aria-label="Project mode" disabled={busy} className={cx(inputField,'font-emphasis min-h-control-height')} value={team.mode}
                onChange={event=>change({action:'mode',mode:event.target.value})}>
                {(['off','propose','limited'] as const).map(mode =>
                    <option key={mode} value={mode} disabled={mode==='limited' && team.mode!=='limited' && (!trial.ready || team.mode!=='propose')}>{modes[mode]}</option>)}
            </Select>
            <p className={mutedCopy}>{team.mode === 'limited' || trial.ready ? deliveryScope :
                team.mode === 'off' ? 'Choose Investigate and propose to start the project trial.' :
                'Employees can investigate ideas and recommend changes. You decide which proposals move forward.'}</p>
            <TrialSummary trial={trial} metrics={metrics} team={team}/>
        </section>
        <Section aria-label="Experience" className="grid min-w-0 gap-3">
            <SectionTitle><Brain size={16}/>Experience</SectionTitle>
            {!preview ? <Button layout="row" onClick={()=>setPreview(true)}>Preview verified history <ChevronDown size={15}/></Button> :
                <div className="grid gap-3">
                    <p className={mutedCopy}>{data.preview.eligible} eligible · {data.preview.skipped} passed steps without attributable proof</p>
                    <dl className="grid gap-1">{Object.entries(data.preview.byRole).map(([r,n])=>
                        <div key={r} className="flex justify-between"><dt>{PERSONAS[r as Role].name}</dt><dd>{n}</dd></div>)}</dl>
                    <Button disabled={busy} onClick={()=>change({action:'import'})}>{team.imported?'Refresh experience':'Import and keep current'}</Button>
                    <Button onClick={()=>setPreview(false)}>Hide preview</Button>
                </div>}
        </Section>
        <Section aria-label="Office-wide activity" className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <SectionTitle><Users size={16}/>Office-wide activity</SectionTitle>
                <Button disabled={busy} aria-label={control.paused?'Resume employee initiative':'Pause employee initiative'}
                    onClick={()=>change({action:'controls',paused:!control.paused,limits:control.limits})}>
                    {control.paused?<><Play/>Resume</>:<><Pause/>Pause</>}
                </Button>
            </div>
            <form className="grid min-w-0 gap-3" onSubmit={event=>{event.preventDefault();
                const limits = Object.fromEntries([...new FormData(event.currentTarget)].map(([key,n])=>[key,Number(n)]));
                void change({action:'controls',paused:control.paused,limits});}}>
                <table aria-label="Office daily limits" className="w-full text-12">
                    <thead className="text-11 text-muted"><tr>
                        <th scope="col" className="pb-2 text-left font-medium">Activity</th>
                        <th scope="col" className="pb-2 text-center font-medium">Today</th>
                        <th scope="col" className="w-20 pb-2 text-center font-medium">Daily limit</th>
                    </tr></thead>
                    <tbody>{activity.map(({key,label,max})=><tr key={key} className="border-t border-section-rule">
                        <th scope="row" className="text-left font-medium">{label}</th>
                        <td className="text-center tabular-nums">{control.used[key]}</td>
                        <td className="py-1.5">
                            <input className={cx(inputField,'w-full min-w-0 text-center tabular-nums')} aria-label={label+' daily limit'}
                                type="number" name={key} min={0} max={max} required defaultValue={control.limits[key]}/>
                        </td>
                    </tr>)}</tbody>
                </table>
                <Button type="submit" disabled={busy} variant="primary">Save daily limits</Button>
            </form>
        </Section>
    </div>;
}
