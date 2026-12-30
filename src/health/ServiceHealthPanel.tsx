import {ProviderObservation} from '../work/ProviderObservation';
import { officeDate, officeTime } from '../contracts/office-time';
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { outstandingFollowUps } from './outstanding-follow-ups';
import { withoutIdentifiers } from '../office/without-identifiers';
import {LoadingMark,LoadingState} from '../ui/LoadingState';
import { PanelHeader } from '../ui/PanelHeader';
import {useEffect,useState} from 'react';
import {HeartPulse,RefreshCw} from '../ui/icons';
import {Button,Notice,Section,SectionTitle,Tag,cx,mutedCopy,summary} from '../ui';
const next='mt-2.5 rounded-7 bg-health-next p-2.5 text-11 leading-body text-health-next-ink';
import type {HealthReport,HumanAction,ITFollowUp,ITState} from '../shared';
import {ServiceHealthRow} from './ServiceHealthRow';
import {currentServices} from './service-health-view';
import {itDiagnostics} from './it-diagnostics';
import {ITFollowUps} from './ITFollowUps';
import { blockedSummary } from './blocked-summary';
import { reportHistory } from './report-history';
export function ServiceHealthPanel({project='',liveIT,onChat,observation}:{project?:string;liveIT?:ITState;observation?:HumanAction;onChat?:()=>void}){
 const [savedReport,setReport]=useState<{project:string;report:HealthReport}|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true),[refresh,setRefresh]=useState(0);
 const report=savedReport?.project===project?savedReport.report:null;
 const live=liveIT&&(!liveIT.projectId||liveIT.projectId===project)?liveIT:undefined;
 const it=live&&(!report?.it||Date.parse(live.checkedAt)>=Date.parse(report.it.checkedAt))?live:report?.it,latest=it?.reports.at(-1);
 const [now,setNow]=useState(Date.now);
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),15000);return()=>clearInterval(timer);},[]);
 const services=currentServices(report,it,now);
 const diagnostics=itDiagnostics(it,project,now);
 const notice=observation?.observation?.project===project?observation:undefined;
 const followUps=diagnostics.followUps.filter(f=>{
  if(f.id==='project-progress'&&notice&&(notice.status==='resolved'||notice.observation?.owner!==f.owner))return false;
  const id=f.id.replace(/^(?:probe|login):/,''),service=services.find(s=>s.id===id);
  return !service||service.status!=='connected';
 });
 const human=followUps.filter(f=>f.owner==='You').length,outstanding=outstandingFollowUps(followUps);
 const itLabel=!diagnostics.fresh?'Update overdue':human?'Needs your help':outstanding.some(f=>f.owner==='Morgan')?'Team follow-up':outstanding.length?'Follow-up pending':'Monitoring';
 const checked=services.filter(s=>s.status==='connected').length,unverified=services.filter(s=>s.status==='unknown').length,unavailable=services.filter(s=>s.status==='disconnected').length;
 useEffect(()=>{
  const controller=new AbortController();setLoading(true);setError('');
  const deadline=setTimeout(()=>{setError('Health refresh timed out. Saved results retain their original timestamps; the Office will retry automatically.');setLoading(false);controller.abort();},75000);
  void fetch(`/api/service-health?project=${encodeURIComponent(project)}`,{signal:controller.signal}).then(async response=>{if(!response.ok)throw new Error('Service health checks are unavailable. The Office server may need the latest update.');return response.json() as Promise<HealthReport>;}).then(value=>{if(!controller.signal.aborted)setReport({project,report:value});}).catch(error=>{if(!controller.signal.aborted)setError(String(error));}).finally(()=>{clearTimeout(deadline);if(!controller.signal.aborted)setLoading(false);});
  return()=>{clearTimeout(deadline);controller.abort();};
 },[refresh,project]);
 useEffect(()=>{if(loading)return;const timer=setTimeout(()=>setRefresh(n=>n+1),60000);return()=>clearTimeout(timer);},[loading,project,refresh]);
 async function checkIT(){setLoading(true);setError('');try{const response=await fetch(`/api/commands?project=${encodeURIComponent(project)}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'check-it'})});if(!response.ok)throw new Error('IT check could not finish; refresh health to read the current state.');setRefresh(n=>n+1);}catch(e){setError(String(e));setLoading(false);}}
 function followUp(f:ITFollowUp){return <p className={next} key={f.id}><b>Next owner: {f.owner}</b><br/>{withoutIdentifiers(f.detail)}</p>;}
 return <><PanelHeader icon={<HeartPulse size={26}/>}>Service health</PanelHeader><p className={mutedCopy}>Connections, availability and outstanding follow-ups.</p>
  <div className="mt-5 flex flex-wrap gap-2">{onChat?<Button onClick={onChat}>Chat with Ellis</Button>:null}
  <Button disabled={loading} onClick={()=>setRefresh(n=>n+1)}>{loading?<LoadingMark/>:<RefreshCw size={14}/>}{loading?'Checking connections…':'Refresh health'}</Button></div>
  {notice&&notice.status!=='resolved'?<ProviderObservation item={notice}/>:null}
  {loading?<LoadingState className="mt-3">Checking login status and read access. Checks can take up to a minute; no model calls or login changes.</LoadingState>:null}
  {error?<Notice className="mt-5" role="alert">{error}</Notice>:null}
  {services.length?<p className="mt-3 text-12 leading-body">{checked} healthy or recently verified · {unverified} awaiting fresh evidence{unavailable?` · ${unavailable} login unavailable`:''}{services.some(s=>s.status==='warning')?' · Read checks need follow-up':''}</p>:null}
  {report?.readiness?.length?<DrawerTopic title="Application readiness"><Section><SectionTitle className="mb-4">Application readiness</SectionTitle>{report.readiness.map(item=>{
   const optional=item.projectId==='brain'||item.projectId==='cms-field-vocabulary';
   const fresh=optional?'Session context fresh':'Ownership inventory fresh';
   const stale=optional?'Session context unavailable or stale':'Ownership inventory needs refresh';
   return <article key={item.projectId} className="my-3 text-12"><strong>{item.projectId} · {item.stall?'Dispatch needs attention':item.stopping.length?'Stopping workers':item.ownershipFresh?fresh:stale}</strong><p>{item.runnable} ready · {item.running} running · {item.waiting} waiting · {blockedSummary(item)} · {item.publishingBacklog} {item.publishingBacklog===1?'time entry':'time entries'} awaiting publication</p><p className={mutedCopy}>Provider observation: {item.providerAgeMs===null?'unavailable':`${Math.floor(item.providerAgeMs/1000)}s old`}. {optional?'Session context checked':'Ownership checked'}: {item.ownershipObservedAt?officeTime(item.ownershipObservedAt, 'second'):'unavailable'}.</p></article>;})}<p className={mutedCopy}>Daily CTO review: {report.dailyCTO?`${officeDate(report.dailyCTO.date)} · ${report.dailyCTO.status}`:'No report collected yet'}. </p></Section></DrawerTopic>:null}
  {it?<DrawerTopic title="IT follow-ups" detail={itLabel}><section className="mb-4.5 rounded-14 border border-it-line border-t-section-rule bg-it p-card-padding" aria-label="Ellis IT specialist"><SectionTitle className="mb-4 justify-between gap-2.5">Ellis · IT specialist <Tag>{itLabel}</Tag></SectionTitle>
   <p className="leading-body">{!diagnostics.fresh?'Current IT diagnostics need a fresh check. Earlier findings remain in report history; their current status is unverified.':human?`${human} confirmed access follow-up${human===1?' needs':'s need'} your help.`:outstanding.length?(notice?.observation?.needsYou?'Ellis and Morgan own the other checks.':'Ellis and Morgan own the remaining checks. No login action is requested from you.'):followUps.length?'Nothing needs a follow-up. Routine checks are listed below.':'No current IT follow-up.'}</p>
   <Button className="mt-5" disabled={loading} onClick={()=>void checkIT()}>Check IT again</Button>
   {Number.isFinite(Date.parse(it.checkedAt))?<p className={cx(mutedCopy,'mt-3')}>Last IT review {officeTime(it.checkedAt)}</p>:null}
   <ITFollowUps it={it} followUps={followUps.filter(f=>(!notice||f.id!=='project-progress')&&!f.id.startsWith('probe:')&&!f.id.startsWith('login:'))}/>
   {latest?.actions.length?<p className={cx(mutedCopy,'mt-3')}>Last report ({officeTime(latest.at)}) recorded {latest.actions.length} operational action{latest.actions.length===1?'':'s'}. Report shared with the team.</p>:null}
  </section></DrawerTopic>:null}
  {services.length?<DrawerTopic title="Service connections" detail={services.length}><><p className={cx(mutedCopy,'mt-4')}>{report?.context||'Showing the latest saved checks while fresh checks finish.'}</p><div role="group" aria-label="Service connections">{services.map(service=><ServiceHealthRow key={service.id} service={service}/>)}</div></></DrawerTopic>:null}
  {it?.reports.length?<DrawerTopic title="Report history"><section className="text-12">{reportHistory(it.reports).map(({report:r,followUps:fresh})=><article className="mt-3.5 border-t border-it-rule pt-3.5" key={r.id}><strong className="block text-13 leading-normal">{r.summary}</strong>{r.actions.map((a,i)=><p key={i} className="text-12 leading-body"><span aria-hidden="true">✓</span><span className="sr-only">Done:</span> {a}</p>)}{fresh.map(followUp)}<small className="block text-11 leading-relaxed">{officeTime(r.at)} · Shared with the team</small></article>)}</section></DrawerTopic>:null}
 </>;
}
