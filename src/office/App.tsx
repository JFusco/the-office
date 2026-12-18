import { outboxSummary } from './overlord/case-view';
import { CaseFeed, useCaseFeed } from './overlord/CaseFeed';
import { OverlordButton } from './overlord/OverlordButton';
import { officeTime } from '../contracts/office-time';
import { officeSound } from './sound/player';
import { qaResultChanges } from '../work/qa-notifications';
import { LoadingMark, LoadingState } from '../ui/LoadingState';
import type { CameraBookmark } from '../scene/camera-bookmark';
import { QuestionDialogHost } from '../features/questions/QuestionDialogHost';
import { useOfficeEasterEggs } from '../scene/useOfficeEasterEggs';
import {itAgent} from '../health/it-agent';
import {pmQueueItems, waitingOnlyOnPrerequisites} from '../work/pm-queue';
import { currentJob } from '../work/timeline/ticket-progress';
import {displayAgentTask} from '../scene/agent-activity';
import { TeamUpdates, ticketUpdates, deliveryChanges } from '../work/TeamUpdates';
import { shortSummary, mailboxWork } from '../work/work-summary';
import { Component, Suspense, lazy, useCallback, type SetStateAction, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bell, Box, Brain, CircleHelp, HeartPulse, Inbox, Send, MessageCircle, Maximize2, Minus, Pause, Play, Plus, RotateCcw, Settings2, Users, X, ChartColumn } from '../ui/icons';
import { Button, ButtonLink, IconButton, Select, StatusDot, cx, interactive, interactiveOnDark } from '../ui';
import { useOfficePreferences } from './settings/useOfficePreferences';
import { demoSnapshot, useOffice } from './useOffice';
import { officeUrl, type OfficeSnapshot, ROLE_NAMES, type Role } from '../shared';
import type { Selection, Floor } from '../scene/OfficeScene';
import Inspector from './Inspector';
import { BrainDrawer } from '../knowledge/BrainDrawer';
import { LessonReviewProvider } from '../knowledge/LessonReviewState';
import { lessonsView } from '../knowledge/lessons-view';
import { ROSTER_AVATAR, rosterAvatar } from '../people/person-avatar';
const BrainWorkspace=lazy(()=>import('../knowledge/BrainWorkspace'));
const OfficeScene=lazy(()=>import('../scene/OfficeScene'));
type ElevatorPhase='idle'|'preparing'|'closing'|'closed'|'opening';
const doorVariants=(open:string)=>({open:{x:open,transition:{duration:.5,ease:[.22,1,.36,1] as const}},closed:{x:0,transition:{duration:.42,ease:[.22,1,.36,1] as const}}});
const leftDoor=doorVariants('-100%'),rightDoor=doorVariants('100%');
const floorVariants={
  visible:{opacity:1,y:0,transition:{duration:.4,ease:[.22,1,.36,1] as const}},
  hidden:(direction:number)=>({opacity:0,y:direction*14,transition:{duration:.22,ease:[.4,0,1,1] as const}}),
};
const dockVariants={
  visible:(reduced:boolean)=>({transition:{staggerChildren:reduced?0:.02}}),
  hidden:(reduced:boolean)=>({transition:{staggerChildren:reduced?0:.012}}),
};
const dockItemVariants={
  visible:(reduced:boolean)=>({y:0,transition:{duration:reduced?0:.3,ease:[.16,1,.3,1] as const}}),
  hidden:(reduced:boolean)=>({y:110,transition:{duration:reduced?0:.18,ease:[.4,0,.8,1] as const}}),
};
const CONNECTION={demo:'text-connection-demo',offline:'text-connection-offline',live:'text-connection-live'};
const CONNECTION_DOT={demo:'bg-connection-warn',offline:'bg-connection-warn',live:'bg-connection-live-dot ring-3 ring-connection-live-halo'};
const dockItem=interactive;
const banner='absolute top-5.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-8 border px-3 py-2.5 text-9 shadow-banner';
const popover='absolute top-19.25 right-8.75 z-80 w-popover rounded-12 border border-popover-line bg-popover p-6 shadow-popover max-compact:top-15.5 max-compact:right-3 max-compact:w-[calc(100%-24px)] max-compact:max-w-popover-compact';
class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){return this.state.failed?this.props.fallback:this.props.children;}}
// Non-modal panels: move focus to the panel's first control on open and back to the
// trigger when the panel closes and focus would otherwise fall to the document body.
function usePanelFocus(open:boolean,trigger:RefObject<HTMLElement|null>,initial:RefObject<HTMLElement|null>){
  const wasOpen=useRef(open);
  useEffect(()=>{
    if(open&&!wasOpen.current)initial.current?.focus();
    if(!open&&wasOpen.current&&(!document.activeElement||document.activeElement===document.body))trigger.current?.focus();
    wasOpen.current=open;
  },[open,trigger,initial]);
}
export default function App(){
  const {party,cast,names,handleSecret}=useOfficeEasterEggs();
  const {snapshot:live,connected,error,command,sendMessage,project,selectProject,switching,projects,refresh}=useOffice();
  const [brainOpen,setBrainOpen]=useState(false),[brainVisible,setBrainVisible]=useState(false);
  const brainButton=useRef<HTMLButtonElement|null>(null),brainOpenRef=useRef(brainOpen);
  brainOpenRef.current=brainOpen;
  const [brainNode,setBrainNode]=useState('');
  const openBrain=(node='')=>{if(switching||travelling)return;setBrainNode(node);setSelection(null);setBrainVisible(true);setBrainOpen(true);};
  const cameraBookmark=useRef<CameraBookmark|null>(null);
  const [{selection,drawerRevision,source},setDrawer]=useState({selection:null as Selection,drawerRevision:0,source:null as HTMLElement|null});
  const activatingControl=useRef<HTMLElement|null>(null),drawerOpener=useRef<HTMLElement|null>(null);
  const setSelection=useCallback((update:SetStateAction<Selection>)=>{
    const source=activatingControl.current;
    setDrawer(current=>{
      const selection=typeof update==='function'?update(current.selection):update;
      return {selection,drawerRevision:current.drawerRevision+1,source};
    });
  },[]);
  function togglePanel(next: NonNullable<Selection>) {
    setSelection(current => current?.kind === next.kind ? null : next);
  }
  const [tour,setTour]=useState(false),[tourStep,setTourStep]=useState(0),[zoom,setZoom]=useState(43),[focus,setFocus]=useState<[number,number,number]>([0,0,0]);
  const [floor,setFloor]=useState<Floor>(()=>localStorage.getItem('office.floor')==='cto'?'cto':'delivery'),[elevatorPhase,setElevatorPhase]=useState<ElevatorPhase>('idle'),[destination,setDestination]=useState<Floor>(()=>localStorage.getItem('office.floor')==='cto'?'cto':'delivery');
  const travelling=elevatorPhase!=='idle',doorsClosed=elevatorPhase==='closing'||elevatorPhase==='closed';
  const finishedSurfaces=useRef(new Set<string>());
  // Office preferences come only from accepted live snapshots; until they arrive the shell stays still and the scene waits.
  const officePreferences=useOfficePreferences(live,connected,refresh),preferences=officePreferences.preferences;
  useLayoutEffect(()=>officeSound.configure(officePreferences.displayed),[officePreferences.displayed]);
  const [osReduced,setOsReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const reduced=osReduced||(preferences?.reducedMotion??true),quality=preferences?.quality??'high';
  const [visibleTicket,setVisibleTicket]=useState('');
  const [qaToast,setQAToast]=useState<{project:string;key:string;text:string}|null>(null);
  const [help,setHelp]=useState(false),[notice,setNotice]=useState({text:'',announcement:''}),[busy,setBusy]=useState(false),[now,setNow]=useState(Date.now()),[questionSlot,setQuestionSlot]=useState<HTMLElement|null>(null);
  const {text:toast,announcement:toastAnnouncement}=notice;
  const setToast=(text:string,announcement=text)=>setNotice({text,announcement});
  const settingsButton=useRef<HTMLButtonElement>(null),helpButton=useRef<HTMLButtonElement>(null),helpClose=useRef<HTMLButtonElement>(null);
  // Shared across drawer swaps: the control that opened the first drawer, and whether a new selection replaces the closing one.
  const replacingDrawer=useRef(false);
  // Settings closes help however it was opened (gear or mailbox).
  useEffect(()=>{if(selection?.kind==='settings')setHelp(false);if(selection)setBrainOpen(false);},[selection]);
  const ids=useId(),helpId=`${ids}-help`,sceneHint=`${ids}-scene-hint`;
  usePanelFocus(help,helpButton,helpClose);
  // Office and system reduced motion both drive the `reduce-motion:` variant through this attribute, before paint.
  useLayoutEffect(()=>{document.documentElement.dataset.motion=reduced?'reduced':'full';},[reduced]);
  useEffect(()=>{const query=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setOsReduced(query.matches);query.addEventListener('change',change);return()=>query.removeEventListener('change',change);},[]);
  const shortcuts=preferences?.keyboardShortcuts!==false,deliveryToasts=useRef(true);deliveryToasts.current=preferences?.deliveryToasts!==false;
  const floorContentVisible=reduced||!doorsClosed;
  const floorDirection=destination==='cto'?-1:1;
  const floorMotion={initial:false as const,variants:floorVariants,custom:floorDirection,animate:reduced?{opacity:1,y:0,transition:{duration:0}}:floorContentVisible?'visible':'hidden'};
  const dockItemMotion={variants:dockItemVariants,custom:reduced};
  const previousDelivery=useRef<OfficeSnapshot|null>(null);
  useEffect(()=>{
    if(!live||!connected||switching||tour)return;
    const prior=previousDelivery.current;
    previousDelivery.current=live;
    // The baseline keeps advancing while toasts are off, so turning them back on never replays old changes.
    if(!prior||!deliveryToasts.current)return;
    const qa=qaResultChanges(prior,live).at(-1);
    if(qa){setQAToast(qa);setToast(qa.text);return;}
    const updates=deliveryChanges(prior,live);
    if(!updates.length)return;
    const local=live.coordination;
    const selected=visibleTicket && live.project?.id===project && live.project.provider==='github'
      ? currentJob((live.teamQueue || []).filter(row=>row.project===project).map(row=>row.job),visibleTicket) ??
        currentJob(local?.jobs || [],visibleTicket)
      : undefined;
    // The open timeline announces this completion. Keep the toast and announce any other updates in it.
    const announcements=selected?.status==='completed' && local
      ? deliveryChanges(prior,{...live,coordination:{...local,jobs:local.jobs?.filter(job=>job.id!==selected.id)}})
      : updates;
    setToast(updates.join(' '),announcements.join(' '));
  },[live,connected,switching,tour,visibleTicket,project]);
  const stale=!tour&&!!live&&(!connected||live.timerStatus==='last-confirmed');
  const displayed=live?{...live,agents:[...live.agents.filter(a=>a.id!=='it').map(a=>({...a,task:displayAgentTask(a,live)})),itAgent(live,now)]}:live;
  const observed=stale&&displayed?{...displayed,agents:displayed.agents.map(a=>({...a,activity:'disconnected' as const,task:`Connection lost. Last observed: ${a.task}`})),tickets:displayed.tickets.map(t=>({...t,activity:t.activity==='working'?'disconnected' as const:t.activity})),lastHandoff:null}:displayed;
  const tourSnapshot=useMemo(()=>demoSnapshot(null,tourStep),[tourStep,tour]);
  const sourceSnapshot=tour?tourSnapshot:observed;
  const snapshot=sourceSnapshot&&cast?{...sourceSnapshot,agents:sourceSnapshot.agents.map(agent=>({...agent,name:names[agent.id]}))}:sourceSnapshot;
  const inspectorSnapshot=stale&&snapshot&&live
    ? {...snapshot,tickets:live.tickets,lastHandoff:live.lastHandoff}
    : snapshot;
  const projectReady=!switching&&(tour||snapshot?.project?.id===project);
  replacingDrawer.current=!!(projectReady&&snapshot&&selection);
  // A swap can be cancelled (Escape or a canvas click) while the old drawer is still closing. Its exit already
  // skipped focus for the expected replacement, so return focus to the original trigger here instead.
  useEffect(()=>{if(selection)return;const target=drawerOpener.current;drawerOpener.current=null;
    const active=document.activeElement;if(target?.isConnected&&(!active||active===document.body||active.closest('[data-inspector]')))target.focus({preventScroll:true});},[selection]);
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),5000);return()=>clearInterval(t);},[]);
  useEffect(()=>{if(!tour)return;const t=setInterval(()=>setTourStep(s=>s+1),6500);return()=>clearInterval(t);},[tour]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),8500);return()=>clearTimeout(t);},[toast]);
  useEffect(()=>{const handler=(e:KeyboardEvent)=>{if(document.querySelector('dialog[data-office-question-dialog][open]'))return;if(e.key==='Escape'){setBrainOpen(false);setSelection(null);setHelp(false);}if(handleSecret(e))return;if(!shortcuts||!projectReady||travelling||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||(e.target as HTMLElement)?.closest('input,select,textarea,[contenteditable]:not([contenteditable="false"]),[role="textbox"]'))return;if(e.key==='c')setSelection({kind:'chat'});if(e.key==='o')setSelection({kind:'outbox'});if(e.key==='m')setSelection({kind:'mailbox'});if(e.key==='p')setSelection({kind:'people'});if(e.key==='u')setSelection({kind:'telemetry'});if(e.key==='0'){setZoom(43);setFocus([0,0,0]);}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler);},[projectReady,travelling,handleSecret,shortcuts]);
  const act=async(action:string,key?:string)=>{if(tour||!projectReady)return;setBusy(true);try{await command(action,key);setToast(action==='check-mail'?`Mail check requested. ${names.pm} will check Jira when the desk is free.`:'Office action accepted.');}catch(e){setToast(String(e));}finally{setBusy(false);}};
  const github=snapshot?.project?.provider==='github';
  const working=snapshot?.agents.filter(a=>a.id!=='cto'&&a.id!=='knowledge'&&a.activity==='working').length||0;
  const harperStatus=snapshot?.agents.find(a=>a.id==='knowledge')?.activity||'disconnected';
  const knowledge=snapshot?.knowledge,officeKnowledge=snapshot?.officeKnowledge;
  const harperLessons=useMemo(()=>lessonsView(knowledge,officeKnowledge),[knowledge,officeKnowledge]);
  const activeLessons=harperLessons.active.length;
  const activeLessonsLabel=`${activeLessons} active ${activeLessons===1?'lesson':'lessons'}`;
  const reviewLabel=harperLessons.reviewCount?`${harperLessons.reviewCount} to review`:'';
  const goToFloor=(next:Floor)=>{if(next===floor||travelling)return;setSelection(null);setDestination(next);
    if(reduced){officeSound.play('doors');setFloor(next);localStorage.setItem('office.floor',next);setFocus([0,0,0]);setZoom(43);}else{finishedSurfaces.current.clear();setElevatorPhase('preparing');}
  };
  const surfaceFinished=(side:string,definition:unknown)=>{
    if((elevatorPhase==='closing'&&definition==='closed')||(elevatorPhase==='opening'&&definition==='open')){
      finishedSurfaces.current.add(side);
      if(finishedSurfaces.current.size===5){finishedSurfaces.current.clear();setElevatorPhase(elevatorPhase==='closing'?'closed':'idle');}
    }
  };
  useEffect(()=>{
    if(elevatorPhase==='idle')return;
    const changeFloor=()=>{setFloor(destination);localStorage.setItem('office.floor',destination);setFocus([0,0,0]);setZoom(43);};
    if(reduced){if(elevatorPhase!=='opening')officeSound.play('doors');changeFloor();finishedSurfaces.current.clear();setElevatorPhase('idle');return;}
    if(elevatorPhase==='preparing'){
      // Show the fully open doors for a painted frame before asking Motion to close.
      // Otherwise the visibility change and first transform can land in one busy frame.
      let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>setElevatorPhase('closing'));});
      return()=>cancelAnimationFrame(frame);
    }
    if(elevatorPhase!=='closed')return;
    // Completion means both doors and the surrounding content have finished. Paint that closed frame
    // before changing any room/title/roster, then allow the new room to settle.
    let frame=0,hold:ReturnType<typeof setTimeout>|undefined;
    frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
      changeFloor();hold=setTimeout(()=>{officeSound.play('doors');setElevatorPhase('opening');},240);
    });});
    return()=>{cancelAnimationFrame(frame);clearTimeout(hold);};
  },[elevatorPhase,reduced,destination]);
  const mailbox=snapshot?mailboxWork(snapshot).queued:0;
  const [pendingTicket,setPendingTicket]=useState<{project:string;key:string;page?:"evidence"}|null>(null);
  useEffect(()=>{if(pendingTicket&&projectReady&&live?.project?.id===pendingTicket.project){if(pendingTicket.key.startsWith('feature:')){if(floor!=='delivery'||travelling)return;setSelection({kind:'features',id:pendingTicket.key.slice(8)});}else setSelection({kind:'ticket',id:pendingTicket.key,page:pendingTicket.page});setPendingTicket(null);}},[pendingTicket,projectReady,live?.project?.id,floor,travelling]);
  function openProjectTicket(target:string,key:string,page?:'evidence'){if(key.startsWith('feature:'))goToFloor('delivery');setSelection(null);setPendingTicket({project:target,key,page});selectProject(target);}
  const pmRows=live?pmQueueItems(live):[],pmCount=pmRows.filter(r=>r.group==='active'||r.group==='queued').length,pmStopped=pmRows.filter(r=>r.group==='stopped').length;
  const pmWaiting=pmRows.filter(r=>r.group==='waiting');
  const pmWaitingLabel=pmWaiting.length&&!waitingOnlyOnPrerequisites(pmWaiting)?'waiting':'waiting on prerequisites';
  const projectQueue=pmRows.filter(row=>row.project===project),projectStopped=projectQueue.filter(row=>row.group==='stopped').length,projectWaiting=projectQueue.filter(row=>row.group==='waiting').length;
  const cases=useCaseFeed(!!live && live.mode==='live' && !tour && !stale);
  const outbox=outboxSummary(snapshot,cases.status==='current' ? cases.cases : []);
  const graphProject=projectReady&&!tour&&projects.find(p=>p.id===project&&p.hasCodeGraph);
  const board=live?.project?.board||(live?.project?.githubProject?{name:`${live.project.name} GitHub board`,url:live.project.githubProject.url}:undefined);
  const connection=tour?'demo':stale?'offline':'live';
  const itStatus=!snapshot?.it?.checkedAt||now-Date.parse(snapshot.it.checkedAt)>150000?'disconnected':snapshot.it.status==='retrying'?'working':snapshot.it.status==='needs-attention'?'blocked':'idle';
  const rosterItem=(id:Role|'it',selected:boolean)=>cx('flex items-center gap-2 border py-2 pr-3 pl-1 text-left text-10 hover:border-roster-line hover:bg-roster-hover max-tablet:pr-1 max-dock:p-2 max-compact:flex-col max-compact:gap-1 max-compact:text-center max-compact:text-8',
    id==='cto'?'min-w-37.5 max-dock:min-w-16.25':'min-w-27 max-tablet:min-w-21.5 max-compact:min-w-0',selected?'border-roster-line bg-roster-hover':'border-transparent','rounded-9',dockItem);
  return <CaseFeed.Provider value={cases}><div onClickCapture={event=>{
    const target=event.target;
    activatingControl.current=target instanceof Element && !target.closest('[data-inspector]') ? target.closest<HTMLElement>('button, a[href]') : null;
  }} onClick={()=>{activatingControl.current=null;}} className="relative h-dvh min-h-app-min overflow-hidden max-compact:min-h-app-min-compact">
    <header className="@container/topbar absolute inset-x-0 top-0 z-60 flex h-topbar items-center gap-7 border-b border-topbar-line bg-linear-180/srgb from-topbar-from to-topbar-to px-9 backdrop-blur-bar wide:px-12 max-tablet:gap-3 max-tablet:px-6 max-compact:h-topbar-compact max-compact:gap-2 max-compact:px-3">
      <button type="button" className={cx('group flex shrink-0 items-center gap-2 text-left text-ink',interactive)} onClick={()=>{setBrainOpen(false);setSelection(null);setFocus([0,0,0]);setZoom(43);}} aria-label="The office, CTO / Delivery: return to office overview"><span className="mr-0.5 flex size-9.75 -rotate-6 items-center justify-center rounded-11 bg-brand text-brand-ink transition-colors group-hover:bg-brand-hover reduce-motion:transition-none max-compact:h-8.25 max-compact:w-7.75 max-compact:rounded-8"><Box size={23} strokeWidth={1.4}/></span><strong className="font-display text-26 leading-display font-black tracking-brand @max-[1140px]/topbar:hidden">the office{' '}<span className="mt-1 block font-sans text-6.5 font-semibold tracking-caps-xl">CTO / DELIVERY</span></strong></button>
      <div className="flex min-w-0 items-center gap-3 text-11 text-address max-tablet:gap-1 compact:max-tablet:flex-1"><span aria-hidden="true" className="mr-2 h-6.25 w-px bg-address-rule max-tablet:hidden"/><Select aria-label="Office project" value={project} disabled={tour} onChange={e=>{setSelection(null);setTour(false);selectProject(e.target.value);}} wrapperClassName="max-w-47.5 compact:max-tablet:w-full compact:max-tablet:max-w-42.5 max-compact:max-w-23.5" focusClassName="focus-visible:outline-address-focus" className="rounded-7 border-control-line bg-paper py-2 pl-2.5 text-12 font-semibold text-ink @max-[360px]/topbar:pl-1.5">{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</Select>{board&&!switching&&!tour?<ButtonLink compactIcon className="compact:max-tablet:hidden @max-[360px]/topbar:hidden" href={board.url} target="_blank" rel="noreferrer" aria-label={`Open board: ${board.name}`} title={board.name}><span className="@max-[1600px]/topbar:sr-only">Open board</span><ArrowUpRight size={14}/></ButtonLink>:null}{graphProject?<ButtonLink compactIcon href={officeUrl('/api/code-graph',graphProject.id)} target="_blank" rel="noopener noreferrer" aria-label={`Open code graph for ${graphProject.name} (new tab)`} title={`Open code graph for ${graphProject.name}`}><span className="@max-[1600px]/topbar:sr-only">Open code graph</span><ArrowUpRight size={14}/></ButtonLink>:null}<span className="rounded-3 border border-badge-line px-1 py-0.5 text-7 tracking-label @max-[1600px]/topbar:hidden">LOCAL</span></div>
      <div className="ml-auto flex shrink-0 items-center gap-4 tablet:@max-[1600px]/topbar:gap-2 max-tablet:gap-2 max-compact:gap-1 @max-[320px]/topbar:gap-0"><Button compactIcon type="button" disabled={switching||tour} aria-label={`PM queue ${pmRows.length}: ${pmCount} active or queued, ${pmWaiting.length} ${pmWaitingLabel}, ${pmStopped} stopped`} onClick={()=>togglePanel({kind:'pm-queue'})}><Inbox size={15}/>{' '}<span className="max-compact:hidden">PM queue</span>{' '}<b className="rounded-4 bg-queue-count px-1 py-0.5 max-compact:sr-only">{pmRows.length}</b></Button>
        <OverlordButton expanded={selection?.kind==='overlord'} disabled={switching||tour||!live} open={()=>togglePanel({kind:'overlord'})}/>
        <div className="flex max-w-37.5 gap-2 overflow-x-auto py-2 empty:hidden max-compact:hidden @max-[1300px]/topbar:max-w-21.5 @max-[1010px]/topbar:hidden">{snapshot?.projects?.filter(p=>p.id!==project&&p.working>0).map(p=><Button className="max-compact:hidden" key={p.id} onClick={()=>{setSelection(null);selectProject(p.id);}}>{p.name} · {p.working} working</Button>)}</div><span role="status" className={cx('flex items-center gap-2 text-8 tracking-caps-sm max-tablet:hidden',CONNECTION[connection])}><span aria-hidden="true" className={cx('size-1.25 rounded-full',CONNECTION_DOT[connection])}/>{tour?'ILLUSTRATIVE TOUR':stale?'RECONNECTING':live?'OFFICE LIVE':'CONNECTING'}</span><IconButton className="max-compact:p-1" aria-label={github?"GitHub operations":"Azure operations"} disabled={switching} onClick={()=>togglePanel({kind:'azure'})}><Bell size={17}/></IconButton><IconButton ref={brainButton} disabled={switching||travelling} aria-label="Brain" aria-pressed={brainOpen} onClick={()=>{if(brainOpen)setBrainOpen(false);else openBrain();}}><Brain size={18}/></IconButton><IconButton className="max-compact:hidden" aria-label="People" aria-expanded={selection?.kind==='people'} disabled={switching} onClick={()=>togglePanel({kind:'people'})}><Users size={18}/></IconButton><IconButton className="max-compact:hidden" aria-label="Telemetry" aria-expanded={selection?.kind==='telemetry'} onClick={()=>togglePanel({kind:'telemetry'})}><ChartColumn size={18}/></IconButton><IconButton className="max-compact:p-1" aria-label="Service health" aria-expanded={selection?.kind==='health'} onClick={()=>togglePanel({kind:'health'})}><HeartPulse size={18}/></IconButton><IconButton ref={helpButton} className="max-compact:p-1" aria-label="Office help" aria-expanded={help} aria-controls={helpId} onClick={()=>setHelp(v=>!v)}><CircleHelp size={18}/></IconButton><IconButton ref={settingsButton} className="max-compact:p-1" aria-label="Office settings" aria-expanded={selection?.kind==='settings'} disabled={switching||!preferences} onClick={()=>togglePanel({kind:'settings'})}><Settings2 size={18}/></IconButton><span className="grid size-7.25 place-items-center rounded-full border-3 border-user-avatar-line bg-user-avatar text-10 font-heading text-user-avatar-ink max-tablet:hidden" title="Joe Fusco">JF</span></div>
    </header>
    <main hidden={brainOpen} inert={switching} className="absolute inset-x-0 top-topbar bottom-dock max-compact:top-topbar-compact max-compact:bottom-dock-compact" aria-label="Living 3D office">
      {brainVisible?<p role="status" className="sr-only">Returning to the office…</p>:<>
      <motion.div {...floorMotion} onAnimationComplete={definition=>surfaceFinished('intro',definition==='hidden'?'closed':'open')} data-surface="intro" className="pointer-events-none absolute top-8 left-10 z-5 wide:top-12 wide:left-14 max-tablet:top-6 max-tablet:left-6 max-compact:top-5 max-compact:left-5"><div className="flex items-center gap-2 text-8 font-heading tracking-eyebrow text-intro-eyebrow max-dock:text-6 max-dock:tracking-cozy"><span aria-hidden="true" className="h-px w-4.75 bg-intro-rule"/> {floor==='cto'?'GOALS / IDEAS / PRIORITIES':'DEV / QA / PM'}</div><h1 className="mt-3 font-display text-34 font-heading tracking-display text-intro-title wide:text-40 max-tablet:text-29 max-dock:max-w-48.75 max-dock:text-26">{floor==='cto'?'CTO Office':tour?'Office tour':snapshot?.paused?'Delivery Team · paused':'Delivery Team'}</h1><p className="mt-2 text-11 leading-body text-intro-copy max-dock:max-w-45 max-compact:text-10">{floor==='cto'?'Project goals, ideas, and what comes next':tour?'Sample ticket: mailbox → development → review → QA → Azure':working?`${working} ${working===1?'person working':'people working'} · select a desk for details`:snapshot&&ticketUpdates(snapshot).some(r=>r.status==='blocked')?'Team stopped on a blocker · see Team updates':mailbox?'Waiting for the next queued review':projectStopped||projectWaiting?`${projectStopped} stopped · ${projectWaiting} waiting · open PM queue for next steps`:'No worker running · see ticket outcomes below'}</p><div className="mt-4 flex gap-3 text-9 text-intro-tag"><span className="flex items-center gap-1"><StatusDot status="idle"/>{floor==='cto'?tour||projectReady?`${(snapshot?.ctoGoals||snapshot?.goals||[]).filter(g=>g.status!=='done').length} goals & ideas`:'Loading goals…':tour?'Sample workflow':snapshot?.paused?'Office paused':`${working} working · ${(snapshot?.agents.filter(a=>a.id!=='cto'&&a.id!=='knowledge').length||4)-working} ready`}</span><span className="flex items-center gap-1"><Inbox size={12}/>{mailbox} queued for {names.pm}</span></div></motion.div>
      <nav className="absolute top-6 right-7.5 z-36 w-floors rounded-12 border border-floors-line bg-floors p-2 shadow-float backdrop-blur-panel max-dock:top-4 max-dock:right-4 max-dock:w-floors-compact max-dock:p-1" aria-label="Office floors"><span className="block px-1.5 pt-0.5 pb-2 text-7 tracking-caps text-floors-heading max-dock:text-6 max-dock:tracking-mild">{travelling?'ELEVATOR MOVING':`${snapshot?.project?.name||'Office'} · FLOORS`}</span>{([['cto','2','CTO Office','Goals · Ideas · Priorities'],['delivery','1','Delivery Team','Dev · QA · PM']] as const).map(([id,number,name,detail])=><button type="button" key={id} aria-label={`Go to Floor ${number}, ${name}, ${detail}`} aria-pressed={floor===id} disabled={travelling} onClick={()=>goToFloor(id)} className={cx('flex w-full items-center gap-2.5 rounded-7 p-2 text-left max-dock:gap-2 max-dock:p-1.5',floor===id?'bg-floor-active':'enabled:hover:bg-floor-hover',interactive)}><b className="grid h-6.75 w-6 place-items-center rounded-5 border border-floor-number-line text-15 text-floor-number max-dock:h-5.75 max-dock:w-5 max-dock:text-13">{number}</b>{' '}<span className="text-10 font-semibold max-dock:text-9">{name}{' '}<small className="block text-8 leading-relaxed font-regular text-floors-detail max-dock:text-6.5">{detail}</small></span></button>)}<span className="mt-2 mb-px block text-center text-8 text-floors-location" role="status">{travelling?`Going ${destination==='cto'?'up':'down'} to floor ${destination==='cto'?'2':'1'}…`:`Floor ${floor==='cto'?'2':'1'}`}</span></nav>
      <div className="absolute inset-0 touch-none overflow-hidden wide:-top-7.5 wide:-bottom-5" data-party={party?'active':'idle'} data-office-cast={cast?'sitcom':'original'} role="region" aria-label="Interactive isometric office" aria-describedby={sceneHint}>
        {snapshot&&preferences?<SceneBoundary fallback={<div className="flex h-full flex-col items-center justify-center gap-4 p-25 text-center text-11 text-scene-status max-compact:p-7.5"><Box size={40}/><h2 className="font-display text-29 font-heading tracking-heading leading-heading">3D needs WebGL 2.</h2><p className="max-w-100 leading-body">Enable hardware acceleration to explore the office. The room controls below still open live work details.</p><Button className="mt-5" onClick={()=>setSelection({kind:'mailbox'})}>Open the PM mailbox</Button></div>}><Suspense fallback={<LoadingState panel className="h-full">Opening the office…</LoadingState>}><OfficeScene cameraBookmark={cameraBookmark} officeCast={cast} party={party} names={names} snapshot={snapshot} onSelect={setSelection} reduced={reduced} quality={quality} coffeeBreaks={preferences.coffeeBreaks} zoom={zoom} focus={focus} floor={floor} travelling={travelling} revealed={floorContentVisible}/></Suspense></SceneBoundary>:error?<div role="alert" className="flex h-full items-center justify-center p-panel-padding text-12 text-muted">{error}</div>:<LoadingState panel className="h-full">{snapshot?'Loading Office preferences…':'Connecting to your local office…'}</LoadingState>}
      </div>
      <div className={cx('pointer-events-none absolute inset-0 z-35 overflow-hidden',travelling?'visible':'invisible')} aria-hidden data-elevator-doors data-phase={elevatorPhase}>
        <motion.div data-door="left" className="absolute inset-y-0 left-0 w-1/2 border-r border-door-left-edge bg-linear-100/srgb from-door-from via-door-via via-48% to-door-to shadow-door will-change-transform" initial={false} variants={leftDoor} animate={doorsClosed?'closed':'open'} onAnimationComplete={definition=>surfaceFinished('left',definition)}/>
        <motion.div data-door="right" className="absolute inset-y-0 right-0 w-1/2 border-l border-door-right-edge bg-linear-100/srgb from-door-from via-door-via via-48% to-door-to shadow-door will-change-transform" initial={false} variants={rightDoor} animate={doorsClosed?'closed':'open'} onAnimationComplete={definition=>surfaceFinished('right',definition)}/>
        <motion.div className="absolute top-9/20 left-1/2 flex -translate-1/2 flex-col items-center gap-3 rounded-13 border border-arrival-line bg-arrival px-8.5 py-5.5 text-arrival-ink shadow-arrival" animate={{opacity:elevatorPhase==='closed'?1:0}} transition={{duration:.18}}><span className="font-display text-35 font-medium">{destination==='cto'?'2':'1'}</span><strong className="text-13 font-medium">{destination==='cto'?'CTO Office':'Delivery Team'}</strong></motion.div>
      </div>
      {tour?<div className={cx(banner,'border-banner-line bg-banner max-tablet:top-42.5 max-compact:top-39.25 max-compact:w-[calc(100%-36px)] max-compact:gap-1 max-compact:p-2.5 max-compact:text-8 max-compact:whitespace-normal')}><span aria-hidden="true" className="size-1.25 rounded-full bg-tour-dot"/><strong className="text-7 tracking-caps-sm text-tour-label max-compact:text-6 max-compact:whitespace-nowrap">OFFICE TOUR</strong><span className="text-tour-copy">Illustrative animation. No real work is running.</span><button type="button" className={cx('ml-1 flex items-center gap-1 rounded-4 text-8 whitespace-nowrap hover:text-tour-hover',interactive)} onClick={()=>setTourStep(s=>s+1)}>Next step <ArrowUpRight size={12}/></button><button type="button" className={cx('ml-1 flex items-center gap-1 rounded-4 text-8 whitespace-nowrap hover:text-tour-hover',interactive)} onClick={()=>{setTour(false);setSelection(null);}}><X size={13}/> Back to live</button></div>:null}
      {!tour&&snapshot?.paused?<div className={cx(banner,'border-banner-line bg-pause text-pause-ink')}><Pause size={14}/> Office paused. Existing work and evidence are preserved.</div>:null}
      <div role="group" aria-label="View controls" className="absolute right-8 bottom-15 z-10 flex flex-col rounded-9 border border-floors-line bg-tools p-1 shadow-float backdrop-blur-panel max-compact:right-4"><button type="button" className={cx('grid h-7.75 w-7.5 place-items-center rounded-4 hover:bg-tools-hover',interactive)} aria-label="Zoom in" onClick={()=>setZoom(z=>Math.min(80,z+6))}><Plus size={17}/></button><span aria-hidden="true" className="h-px w-4 self-center bg-tools-rule"/><button type="button" className={cx('grid h-7.75 w-7.5 place-items-center rounded-4 hover:bg-tools-hover',interactive)} aria-label="Zoom out" onClick={()=>setZoom(z=>Math.max(24,z-6))}><Minus size={17}/></button><span aria-hidden="true" className="h-px w-4 self-center bg-tools-rule"/><button type="button" className={cx('grid h-7.75 w-7.5 place-items-center rounded-4 hover:bg-tools-hover',interactive)} aria-label="Reset office view" onClick={()=>{setZoom(43);setFocus([0,0,0]);}}><Maximize2 size={16}/></button></div>
      <motion.div {...floorMotion} onAnimationComplete={definition=>surfaceFinished('updates',definition==='hidden'?'closed':'open')} data-surface="updates" className="pointer-events-none absolute inset-0 z-7" inert={travelling}>
      {snapshot&&floor==='delivery'&&!tour?<TeamUpdates snapshot={snapshot} onOpen={key=>setSelection({kind:'ticket',id:key})}/>:null}<section aria-label="Office notes" className="pointer-events-none absolute bottom-7 left-9 z-6 max-w-office-log wide:bottom-9 wide:left-12 max-tablet:left-6 max-tablet:max-w-office-log-tablet max-compact:bottom-10 max-compact:left-5 max-compact:max-w-office-log-compact" aria-live="polite" hidden={!!snapshot?.coordination?.listener.reviews.length&&floor==='delivery'&&!tour}><div className="mb-2.5 flex items-center gap-2 text-7 font-heading tracking-eyebrow text-log-heading"><StatusDot status="idle"/> OFFICE NOTES</div>{snapshot?.events.length?snapshot.events.slice(0,2).map(e=><div key={e.id} className="flex items-start gap-2 py-1 text-9 text-log-ink"><span aria-hidden="true" className="mt-1.5 h-px w-2.25 shrink-0 bg-log-rule"/><p className="line-clamp-2 max-w-60 leading-compact max-tablet:max-w-43.75 max-compact:max-w-42.5 max-compact:text-8">{shortSummary(e.message)}</p><time className="ml-1 text-8 whitespace-nowrap text-log-time">{officeTime(e.at)}</time></div>):<div className="flex items-start gap-2 py-1 text-9 text-log-ink"><span aria-hidden="true" className="mt-1.5 h-px w-2.25 shrink-0 bg-log-rule"/><p className="line-clamp-2 max-w-60 leading-compact max-tablet:max-w-43.75 max-compact:max-w-42.5 max-compact:text-8">The desks are ready. Check the mailbox to begin.</p><span className="ml-1 text-8 whitespace-nowrap text-log-time">now</span></div>}</section>
      </motion.div>
      <p id={sceneHint} className="absolute bottom-5 left-1/2 -translate-x-1/2 text-6.5 tracking-caps-lg whitespace-nowrap text-hint max-tablet:right-7 max-tablet:bottom-5.5 max-tablet:left-auto max-tablet:translate-x-0 max-compact:right-5 max-compact:bottom-5 max-compact:text-5 max-compact:tracking-label">DRAG TO LOOK AROUND <span aria-hidden="true" className="mx-2">·</span> SCROLL TO ZOOM</p>
      </>}
    </main>
    {switching?<div className="fixed inset-x-0 top-topbar bottom-dock z-70 flex items-center justify-center gap-3 bg-loading text-14 text-loading-ink backdrop-blur-loading max-compact:top-topbar-compact max-compact:bottom-dock-compact" role={error?undefined:'status'} data-project-loading>{error?<div role="alert" className="max-w-reading-copy p-panel-padding text-center"><strong>Could not open {projects.find(p=>p.id===project)?.name||project}.</strong><p className="mt-control-gap text-12 leading-relaxed">{error}</p><p className="mt-control-gap text-12">The Office will retry automatically.</p></div>:<><LoadingMark large/> Opening {projects.find(p=>p.id===project)?.name||project}…</>}</div>:null}
    <motion.footer initial={false} variants={dockVariants} custom={reduced} animate={floorContentVisible?'visible':'hidden'} onAnimationComplete={definition=>surfaceFinished('dock',definition==='hidden'?'closed':'open')} inert={switching||travelling} data-surface="dock" className="absolute inset-x-0 bottom-0 z-50 flex h-dock items-center gap-4 overflow-x-auto overflow-y-hidden border-t border-dock-line bg-dock px-9 scrollbar-thin backdrop-blur-dock wide:px-12 max-tablet:gap-2 max-tablet:px-5 max-dock:gap-1 max-compact:h-dock-compact max-compact:justify-between max-compact:px-2.5"><motion.div variants={dockVariants} custom={reduced} className="flex gap-2 max-tablet:gap-0 max-dock:gap-0.5" role="group" aria-label="Team rooms">{((floor==='cto'?['cto']:['pm','analyst','developer','lead','qa']) as Role[]).map(id=>{const agent=snapshot?.agents.find(a=>a.id===id),activity=agent?.activity||'disconnected';return <motion.button type="button" {...dockItemMotion} key={id} className={rosterItem(id,selection?.kind==='agent'&&selection.id===id)} onClick={()=>setSelection(id==='cto'&&!agent?{kind:'cto-chat'}:{kind:'agent',id})} aria-label={`Visit ${names[id]}, ${id==='cto'?'Goals & priorities (CTO)':id==='pm'?'PM':id==='qa'?'QA':id==='lead'?'Dev lead':id==='analyst'?'Analyst':'Developer'}`} aria-describedby={`${ids}-roster-${id}`}><span aria-hidden="true" data-initial={names[id][0]} className={cx(rosterAvatar,ROSTER_AVATAR[id])}><StatusDot status={activity} className="absolute bottom-0 -right-0.75 outline-2 outline-dock-dot-ring"/></span>{' '}<span className={id==='cto'?'max-dock:hidden':undefined}>{names[id]}{' '}<small className="mt-0.5 block text-8 leading-relaxed text-roster-detail max-compact:hidden">{id==='cto'?'Goals & priorities':id==='pm'?'PM':id==='qa'?'QA':id==='lead'?'Dev lead':id==='analyst'?'Analyst':'Developer'}</small></span><span id={`${ids}-roster-${id}`} hidden>Status: {activity}</span></motion.button>;})}<motion.button type="button" {...dockItemMotion} className={rosterItem('it',selection?.kind==='agent'&&selection.id==='it')} onClick={()=>setSelection({kind:'agent',id:'it'})} aria-label={`Visit ${names.it}, IT specialist`} aria-describedby={`${ids}-roster-it`}><span aria-hidden="true" data-initial={names.it[0]} className={cx(rosterAvatar,ROSTER_AVATAR.it)}><StatusDot status={itStatus} className="absolute bottom-0 -right-0.75 outline-2 outline-dock-dot-ring"/></span>{' '}<span>{names.it}{' '}<small className="mt-0.5 block text-8 leading-relaxed text-roster-detail max-compact:hidden">IT specialist</small></span><span id={`${ids}-roster-it`} hidden>Status: {itStatus}</span></motion.button>{floor==='delivery'&&snapshot?.agents.some(a=>a.id==='knowledge')?<motion.button type="button" {...dockItemMotion} className={rosterItem('knowledge',selection?.kind==='agent'&&selection.id==='knowledge')} onClick={()=>setSelection({kind:'agent',id:'knowledge'})} aria-label={`Visit ${names.knowledge}, ${reviewLabel?`${reviewLabel}, `:''}${activeLessonsLabel}, knowledge engineer`} aria-describedby={`${ids}-roster-knowledge`}><span aria-hidden="true" data-initial={names.knowledge[0]} className={cx(rosterAvatar,ROSTER_AVATAR.knowledge)}><StatusDot status={harperStatus} className="absolute bottom-0 -right-0.75 outline-2 outline-dock-dot-ring"/></span>{' '}<span>{names.knowledge}{' '}<small className={cx('mt-0.5 block text-8 leading-relaxed',reviewLabel?'font-semibold text-link':'text-roster-detail max-compact:hidden')}>{reviewLabel||activeLessonsLabel}</small></span><span id={`${ids}-roster-knowledge`} hidden>Status: {harperStatus}</span></motion.button>:null}</motion.div><motion.span {...dockItemMotion} aria-hidden="true" className="mx-1 h-8 w-px bg-dock-rule max-dock:hidden"/>{floor==='cto'?<motion.button type="button" {...dockItemMotion} className={cx('flex items-center gap-2.5 rounded-8 p-3 text-10 hover:bg-dock-hover max-tablet:gap-1 max-tablet:px-1.5 max-tablet:py-2.5',dockItem)} aria-label={`Open project goals & ideas, ${tour||projectReady?(snapshot?.ctoGoals||snapshot?.goals||[]).filter(g=>g.status!=='done').length:'…'} open`} onClick={()=>togglePanel({kind:'goals'})}><Inbox size={19}/>{' '}<span className="max-tablet:hidden">Goals & ideas</span>{' '}<span className="grid h-4 min-w-3.75 place-items-center rounded-4 bg-dock-count text-8 text-dock-count-ink">{tour||projectReady?(snapshot?.ctoGoals||snapshot?.goals||[]).filter(g=>g.status!=='done').length:'…'}</span></motion.button>:null}{floor==='delivery'?<motion.button type="button" {...dockItemMotion} className={cx('rounded-8 p-3 text-10 hover:bg-dock-hover',dockItem)} onClick={()=>togglePanel({kind:'features'})}>Features</motion.button>:null}<motion.button type="button" {...dockItemMotion} aria-label={`Open PM mailbox, ${mailbox} queued`} className={cx('flex items-center gap-2.5 rounded-8 p-3 text-10 hover:bg-dock-hover max-tablet:gap-1 max-tablet:px-1.5 max-tablet:py-2.5',selection?.kind==='mailbox'&&'bg-dock-hover',dockItem)} onClick={()=>togglePanel({kind:'mailbox'})}><Inbox size={19}/>{' '}<span className="max-tablet:hidden">Mailbox</span>{' '}<span className="grid h-4 min-w-3.75 place-items-center rounded-4 bg-dock-count text-8 text-dock-count-ink">{mailbox}</span></motion.button><motion.button type="button" {...dockItemMotion} aria-label={`Open your outbox, ${outbox.label}`} className={cx('flex items-center gap-2.5 rounded-8 p-3 text-10 hover:bg-dock-hover max-tablet:gap-1 max-tablet:px-1.5 max-tablet:py-2.5',selection?.kind==='outbox'&&'bg-dock-hover',dockItem)} onClick={()=>togglePanel({kind:'outbox'})}><Send size={18}/>{' '}<span className="max-tablet:hidden">Outbox</span>{' '}<span className="grid h-4 min-w-3.75 place-items-center rounded-4 bg-dock-count text-8 text-dock-count-ink">{outbox.count}</span></motion.button><motion.button type="button" {...dockItemMotion} aria-label={`Chat with ${names.pm}`} className={cx('flex items-center gap-2 rounded-8 p-3 text-12 text-dock-chat hover:bg-dock-chat-hover max-dock:px-1.5 max-dock:py-2.5',selection?.kind==='chat'&&'bg-dock-chat-hover',dockItem)} onClick={()=>togglePanel({kind:'chat'})}><MessageCircle size={19}/>{' '}<span className="max-dock:hidden">Chat</span></motion.button>{/* The header has no room for People on compact screens; the dock scrolls. */}<motion.button type="button" {...dockItemMotion} aria-label="People" className={cx('flex items-center rounded-8 px-1.5 py-2.5 hover:bg-dock-hover compact:hidden',selection?.kind==='people'&&'bg-dock-hover',dockItem)} onClick={()=>togglePanel({kind:'people'})}><Users size={18}/></motion.button><motion.button type="button" {...dockItemMotion} aria-label="Telemetry" aria-expanded={selection?.kind==='telemetry'} className={cx('flex items-center rounded-8 px-1.5 py-2.5 hover:bg-dock-hover compact:hidden',selection?.kind==='telemetry'&&'bg-dock-hover',dockItem)} onClick={()=>togglePanel({kind:'telemetry'})}><ChartColumn size={18}/></motion.button><span aria-hidden="true" className="flex-1 max-tablet:hidden"/><motion.span {...dockItemMotion} ref={setQuestionSlot} className="flex shrink-0 empty:hidden"/><motion.button type="button" {...dockItemMotion} className={cx('flex items-center gap-2 rounded-8 p-2.5 text-10 whitespace-nowrap text-tour hover:text-tour-hover max-tablet:text-9 compact:max-tablet:max-w-23.75 max-compact:max-w-20.75 max-compact:gap-1 max-compact:p-1 max-compact:text-8 max-compact:leading-compact',dockItem)} onClick={()=>{setTour(v=>!v);setSelection(null);setTourStep(0);}}>{tour?<RotateCcw size={15}/>:<Play size={14}/>}<span>{tour?'Return to live office':'Tour the office'}</span></motion.button><motion.button type="button" {...dockItemMotion} className={cx('grid size-8.25 place-items-center rounded-8 border border-pause-button-line bg-pause-button enabled:hover:bg-pause-button-hover max-compact:h-7.25 max-compact:w-7',dockItem)} disabled={!live||tour||busy} aria-label={live?.paused?'Resume office':'Pause office'} onClick={()=>void act(live?.paused?'resume':'pause')}>{live?.paused?<Play size={16}/>:<Pause size={16}/>}</motion.button></motion.footer>
    {createPortal(<div className="pointer-events-none fixed inset-0 z-65 overflow-clip" data-drawer-layer><LessonReviewProvider><AnimatePresence initial={false} mode="wait" onExitComplete={()=>{if(!brainOpenRef.current)setBrainVisible(false);}}>{brainOpen?<BrainDrawer key="office-brain-drawer" reduced={reduced} opener={brainButton} busy={switching}><SceneBoundary fallback={<div role="status" className="grid justify-items-start gap-4 p-panel-padding text-12 text-muted"><p>Office Brain could not load. Return to the room and reload to try again.</p><Button onClick={()=>setBrainOpen(false)}>Return to office</Button></div>}><Suspense fallback={<LoadingState panel className="p-panel-padding">Opening Office Brain…</LoadingState>}><BrainWorkspace initialNode={brainNode} onRecord={setSelection} snapshot={snapshot||undefined} refresh={refresh} reduced={reduced} project={project} onClose={()=>setBrainOpen(false)}/></Suspense></SceneBoundary></BrainDrawer>:projectReady&&inspectorSnapshot&&selection?<Inspector key={`office-drawer-${project}-${drawerRevision}`} selection={selection} snapshot={snapshot!} ticketSnapshot={inspectorSnapshot} onVisibleTicket={setVisibleTicket} floor={floor} onSettings={()=>setHelp(false)} names={names} onOpenBrain={openBrain} onClose={()=>setSelection(null)} onSelect={setSelection} act={(a,k)=>void act(a,k)} busy={busy} sendMessage={sendMessage} reduced={reduced} onOpenProject={openProjectTicket} preferences={officePreferences} osReduced={osReduced} refresh={refresh} settingsReturn={settingsButton} drawerOpener={drawerOpener} source={source} replacing={replacingDrawer}/>:null}</AnimatePresence></LessonReviewProvider></div>,document.body)}
    {help?<div id={helpId} role="dialog" aria-labelledby={`${helpId}-title`} className={popover}><div className="mb-4 flex items-center justify-between"><h2 id={`${helpId}-title`} className="text-12 font-bold">Office controls</h2><IconButton ref={helpClose} aria-label="Close help" onClick={()=>setHelp(false)}><X size={15}/></IconButton></div><p className="mt-3 text-11 leading-body text-popover-copy">Select a teammate to see their real activity. Open the mailbox for project issues. Select the operations wall to inspect pipelines and delivery.</p><p className="mt-3 text-11 leading-body text-popover-copy">Drag to rotate, scroll to zoom. Room controls along the bottom also work with the keyboard.</p><p className="mt-3 text-11 leading-body text-popover-copy">Keyboard shortcuts are listed and can be turned off in Settings → Office. Escape always closes details.</p><p className="mt-3 text-11 leading-body text-popover-copy">The office runs locally. Keep your Mac and the worker running for live updates.</p></div>:null}
    {toastAnnouncement&&toastAnnouncement!==toast?<span role="status" className="sr-only">{toastAnnouncement}</span>:null}
    {toast?<div className="absolute bottom-toast-offset left-1/2 z-100 flex w-max max-w-toast -translate-x-1/2 items-center gap-4 rounded-9 border border-toast-line bg-toast px-4 py-4 text-11 text-toast-ink shadow-toast max-compact:bottom-toast-offset-compact max-compact:w-[calc(100%-28px)] max-compact:max-w-[calc(100%-28px)] max-compact:text-10" role={toastAnnouncement===toast?'status':undefined}><span className="wrap-anywhere">{toast}</span>{qaToast?.text===toast?<button type="button" className={cx('shrink-0 rounded-4 underline',interactiveOnDark)} onClick={()=>{openProjectTicket(qaToast.project,qaToast.key,'evidence');setToast('');}}>View results</button>:null}<button type="button" className={cx('-m-1 grid size-6 shrink-0 place-items-center rounded-4 text-toast-dismiss hover:text-toast-ink',interactiveOnDark)} aria-label="Dismiss notification" onClick={()=>setToast('')}><X size={15}/></button></div>:null}
    <QuestionDialogHost rounds={live?.featureQuestions} active={!!live?.featurePlanning?.assessment || live?.featurePlanning?.progression === 'automatic'} slot={questionSlot} suspended={tour || snapshot?.mode === 'demo' || switching || !connected || !projectReady} refresh={refresh}/>
  </div></CaseFeed.Provider>;
}
