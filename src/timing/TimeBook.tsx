import { officeTime } from '../contracts/office-time';
import { withoutIdentifiers } from '../office/without-identifiers';
import { useState } from 'react';
import { usd } from '../telemetry/format';
import {useLiveTiming,useLiveBuild} from './useLiveTiming';
import { Clock3, ExternalLink } from '../ui/icons';
import { Button, SectionTitle, Select, TextLink, cx, errorText, mutedCopy, summary } from '../ui';
const disclosure=cx(summary,'text-12 font-emphasis');
import { ROLE_NAMES, type AzureBuild, type OfficeSnapshot, type LiveAnchor, type WorkTime } from '../shared';
import { durationLabel, timeReport } from './timing';
export function PipelineTiming({build:confirmed,anchor}:{build:AzureBuild;anchor?:LiveAnchor}){
  const build=useLiveBuild(confirmed,anchor);
  return <div className="text-12 leading-relaxed" data-pipeline-timing><p className="my-2 text-12 leading-body"><b>Build:</b> {durationLabel(build.durationMs)}{build.status!=='completed'?(build.timerStatus==='last-confirmed'?' · last confirmed':' so far'):''} <span>· Queue: {durationLabel(build.queueMs)}</span></p>{build.timingError?<p className={errorText}>{build.timingError}</p>:null}
    {build.observedAt?<small className="block text-10 leading-relaxed text-timing-detail">Timing observed {officeTime(build.observedAt, 'second')}</small>:null}
    {build.stages.length?<details className="my-3"><summary className={disclosure}>Stages, jobs & tasks</summary><ul className="my-2.5">{build.stages.map((s,i)=><li key={`${s.id||i}:${s.attempt||1}`} className="flex justify-between gap-3 border-b border-timing-rule py-2 text-11"><span className="min-w-0 wrap-anywhere"><small className="block text-9 leading-relaxed">{s.type||'Stage'} · attempt {s.attempt||1}</small>{s.name}<small className="block text-9 leading-relaxed">{s.result||s.state}</small>{s.issues.map((issue,j)=><small className={cx(errorText,'block leading-relaxed')} key={j}>{issue}</small>)}</span><b className="font-emphasis whitespace-nowrap">{durationLabel(s.durationMs)}</b></li>)}</ul></details>:null}
  </div>;
}
/** Estimated cost and normalized tokens for one session; legacy rows keep their provider-native token counts. */
function runCostLine(w:WorkTime){
  const a=w.accounting;
  if(!a)return w.inputTokens!=null?` · ${w.inputTokens.toLocaleString()} in / ${w.outputTokens?.toLocaleString()??'unknown'} out tokens`:'';
  const c=a.cost,u=a.usage,amount=c.completeness==='complete'?usd(c.microUsd??0):c.completeness==='partial'?`${usd(c.partialMicroUsd??0)} partial`:'unpriced';
  const n=(v:number|null)=>v===null?'—':v.toLocaleString(),toks=u.completeness==='unknown'?'':` · ${n(u.uncachedInputTokens)} in · ${n(u.cacheReadInputTokens)} cache read · ${n(u.cacheWriteInputTokens)} cache write · ${n(u.outputTokens)} out`;
  return ` · est. ${amount}${c.reasons.length?` (${c.reasons.join(', ')})`:''}${toks}`;
}
function costSummary(workers:WorkTime[]){
  const runs=workers.filter(w=>w.provider&&w.provider!=='harness'&&!['running','stopping'].includes(w.status));
  const micro=runs.reduce((n,w)=>n+(w.accounting?.cost.completeness==='complete'?w.accounting.cost.microUsd??0:w.accounting?.cost.completeness==='partial'?w.accounting.cost.partialMicroUsd??0:0),0);
  const unpriced=runs.filter(w=>w.accounting?.cost.completeness!=='complete').length;
  return `${micro===0&&unpriced?'Not priced':usd(micro)}${unpriced?` · ${unpriced} not fully priced`:''}`;
}
export function TimeBook({snapshot:confirmed,ticket:fixedTicket}:{snapshot:OfficeSnapshot;ticket?:string}){
  const snapshot=useLiveTiming(confirmed);
  const [chosen,setChosen]=useState(''),[limit,setLimit]=useState(20);const ticket=fixedTicket||chosen;
  const known=[...new Set([...snapshot.tickets.map(t=>t.key),...(snapshot.workLog||[]).map(w=>w.ticket),...(snapshot.ciHistory||[]).flatMap(b=>b.linkedTickets||[])])].filter(Boolean).sort();
  const summary=timeReport(snapshot,ticket),workers=(snapshot.workLog||[]).filter(w=>!ticket||w.ticket===ticket),builds=(snapshot.ciHistory||[]).filter(b=>!ticket||b.linkedTickets?.includes(ticket));
  return <section className="rounded-9 border border-time-book-line border-t-section-rule bg-time-book p-card-padding" aria-label="Time reported to Morgan"><SectionTitle className="mb-4"><Clock3 size={14}/>{fixedTicket?'Time on this ticket':'Time reported to Morgan'}</SectionTitle>
    {!fixedTicket?<label className="flex items-center gap-3 text-12">Task<Select aria-label="Time report task" wrapperClassName="flex-1" className="rounded-5 border-control-line bg-time-select p-2" value={chosen} onChange={e=>{setChosen(e.target.value);setLimit(20);}}><option value="">All work</option>{known.map(k=><option key={k} value={k}>{k} · {snapshot.tickets.find(t=>t.key===k)?.summary||snapshot.coordination?.listener.assigned.find(t=>t.key===k)?.summary||'Title unavailable'}</option>)}</Select></label>:null}
    <dl className="my-4 grid grid-cols-2 gap-2 text-12">{([['Worker time',`${durationLabel(summary.workerMs)} · ${summary.workerRuns} sessions`],['Est. model cost',costSummary(workers)],['Build time',`${durationLabel(summary.buildMs)} · ${summary.buildRuns} runs`],['Build queue time',durationLabel(summary.buildQueueMs)],['Worker queue time',durationLabel(summary.workerQueueMs)]] as const).map(([term,value])=><div key={term} className="contents"><dt className="text-dl-term">{term}</dt><dd className="text-right">{value}</dd></div>)}</dl>
    {summary.partialRuns||summary.buildsWithoutDuration?<p className={cx(mutedCopy,'my-3')}>{summary.partialRuns?`${summary.partialRuns} interrupted session(s) have incomplete timing. `:''}{summary.buildsWithoutDuration?`${summary.buildsWithoutDuration} build duration(s) are not recorded.`:''}</p>:null}
    {summary.byRole.some(r=>r.elapsedMs>0)?<div className="flex flex-wrap gap-2">{summary.byRole.filter(r=>r.elapsedMs>0).map(r=><span key={r.role} className="rounded-5 bg-time-person p-1.5 text-10">{r.name}<b className="ml-2">{durationLabel(r.elapsedMs)}</b></span>)}</div>:null}
    <p className={cx(mutedCopy,'my-3')}>{snapshot.timerStatus==='last-confirmed'?'Last confirmed measurements; live estimates are frozen.':'Running timers are display estimates; recorded and published effort uses confirmed measurements.'} Elapsed worker time includes tool and provider waits. Worker and build clocks can overlap. Queued time is separate.</p>
    {!workers.length&&!builds.length?<p className="my-3 flex gap-3 text-11 leading-body text-empty">No timing recorded yet. New work reports here automatically.</p>:null}
    {workers.length?<details className="my-3"><summary className={disclosure}>Worker sessions ({workers.length})</summary><ol>{workers.slice(-limit).reverse().map(w=><li key={w.id} className="border-b border-time-rule py-3 text-11"><strong>{ROLE_NAMES[w.role]} · {w.ticket?`${w.ticket} · ${snapshot.tickets.find(t=>t.key===w.ticket)?.summary||'Title unavailable'}`:'Office'} · {w.stage}</strong><p className="my-1 text-11 leading-normal">{withoutIdentifiers(w.task)}</p><span>{w.durationUncertain?'At least ':''}{durationLabel(w.elapsedMs)} · {w.status}{w.timerStatus==='last-confirmed'?' · last confirmed':''}</span><small className="block text-10 leading-relaxed text-time-detail">{officeTime(w.startedAt)}{w.endedAt?` → ${officeTime(w.endedAt)}`:' · last checkpoint'}{w.reportedAt?' · Reported to Morgan':''}</small><small className="block text-10 leading-relaxed text-time-detail">{w.provider}{w.model?` · ${w.model}`:''}{runCostLine(w)}</small></li>)}</ol>{workers.length>limit?<Button className="mt-5" onClick={()=>setLimit(n=>n+50)}>Show earlier sessions</Button>:null}</details>:null}
    {builds.length?<details className="my-3"><summary className={disclosure}>Build runs ({builds.length})</summary>{[...builds].sort((a,b)=>b.id-a.id).map(b=><article key={b.id} className="border-b border-time-rule py-3"><TextLink className="text-12" href={b.url} target="_blank" rel="noreferrer">Build {b.id} · {b.name} <ExternalLink size={12}/></TextLink><small className="block text-10 leading-relaxed text-time-detail">{b.result||b.status} · {(b.linkedTickets||[]).join(', ')||'No ticket link verified'}{b.relatedPrIds?.length?` · PR ${b.relatedPrIds.join(', ')}`:''}</small><PipelineTiming build={b}/></article>)}</details>:null}
    <small className="my-3 block text-11 leading-relaxed">Shared builds appear under each linked ticket and are counted once in the overall build total. Earlier work without timing is not estimated.</small>
  </section>;
}
