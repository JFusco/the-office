import { deliveryQuestion, handlingActions } from './outbox-summary';
import { transitionKey } from '../work/timeline/use-transitions';
import { deliveryJobChanges } from '../work/TeamUpdates';
import { qaResultChanges } from '../work/qa-notifications';
import { ReviewTable } from '../initiative/ReviewTable';
import { DrawerNavigation, DrawerTopic, useDrawerReturnRow } from '../office/drawer/DrawerTopic';
import { useCallback, useContext, useLayoutEffect, useRef, useState } from 'react';
import { Send, Check, ExternalLink } from '../ui/icons';
import { Section, SectionTitle, Tag, cardButton, cardButtonIdle, cardButtonSelected, cx, eyebrow, linkBase, mutedCopy } from '../ui';
import { PanelHeader } from '../ui/PanelHeader';
import { actionMatchesProject, ROLE_NAMES, type HumanAction, type OfficeSnapshot, type Role } from '../shared';
import { Conversation, type SendMessage } from './Conversation';
import { OutboxMaintenanceStatus } from './OutboxMaintenanceStatus';
import { OutboxLessonDecision } from './OutboxLessonDecision';
import { WorkSummary } from '../work/WorkSummary';
import { actionSummary } from '../work/work-summary';
import { nextLine, readableCause, readablePreview, recordedAction } from '../work/readable-blocker';
import { outboxAction, outboxStop } from './outbox-action';
import { MergeApproval } from '../work/MergeApproval';
import { withoutIdentifiers } from '../office/without-identifiers';
import { savedPlanFollowup } from './saved-plan-followup';
import { savedImplementationFollowup } from './saved-implementation-followup';
import { OutboxSavedImplementation } from './OutboxSavedImplementation';
import { OutboxSavedPlan } from './OutboxSavedPlan';
import { OutboxQuestionRound } from './OutboxQuestionRound';
import { LESSON_DIGEST, isLessonDecision } from './lesson-digest';
import { OutboxLessonDigest } from './OutboxLessonDigest';
import { OutboxCTOInput, ctoInputFailure } from './OutboxCTOInput';
import { OutboxOwnerSteps } from './OutboxOwnerSteps';
import { ownerStepsFirst } from './owner-steps-first';
import { checkpointWorkHistory } from './checkpoint-work-history';
const groups = {decision:'Needs your decision',open:'Needs your reply',stopped:'Stopped',handling:'With the team',approval:'Awaiting approval',resolved:'Resolved items'};
const resolvedApproval = (item: HumanAction) => item.status === 'resolved' && item.id.startsWith('merge-approval:');
const pastQuestion = (snapshot: OfficeSnapshot, item: HumanAction) =>
  item.status === 'resolved' && item.id.startsWith('dependabot:') ? 'Earlier conversation about this upgrade.' : checkpointWorkHistory(snapshot,item);
const emptyAnnouncements = new Map<string, string>();

function useDeliveryAnnouncements(snapshot: OfficeSnapshot) {
  const previous = useRef<OfficeSnapshot | null>(null);
  const [changes, setChanges] = useState(emptyAnnouncements);
  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = snapshot;
    const anchor = snapshot.liveAnchor;
    if (!before || snapshot.mode !== 'live' || !anchor?.connected || !anchor.visible ||
        !before.liveAnchor?.connected || !before.liveAnchor.visible ||
        before.liveAnchor.connectionEpoch !== anchor.connectionEpoch || before.project?.id !== snapshot.project?.id ||
        before.serviceInstanceId !== snapshot.serviceInstanceId) {
      setChanges(emptyAnnouncements);
      return;
    }
    // The notification shell uses the accepted preference and gives a new QA result precedence.
    const toasts = before.preferences?.deliveryToasts !== false && !qaResultChanges(before, snapshot).length
      ? new Map(deliveryJobChanges(before, snapshot).map(change => ['ticket-job:' + change.id, change.state]))
      : new Map();
    const prior = new Map(before.outbox.map(action => [action.id, action]));
    const announcements = new Map<string, string>();
    let changed = false;
    for (const action of snapshot.outbox) {
      if (!actionMatchesProject(action, snapshot.project)) continue;
      const progress = action.delivery;
      const old = prior.get(action.id);
      if (!progress || !old?.delivery) continue;
      const question = deliveryQuestion(snapshot, action);
      const phaseChanged = progress.phase !== old.delivery.phase || progress.state !== old.delivery.state;
      const operationChanged = progress.operation !== old.delivery.operation;
      const questionChanged = question !== deliveryQuestion(before, old);
      if (!phaseChanged && transitionKey(progress) === transitionKey(old.delivery) &&
          !operationChanged && !questionChanged) continue;
      changed = true;
      const next = recordedAction(progress.next);
      const cause = readableCause([progress.cause], Number.POSITIVE_INFINITY, next);
      const details = phaseChanged && toasts.get(action.id) === progress.state
        ? [operationChanged && progress.operation, questionChanged && question]
        : [progress.phase, progress.operation, cause, progress.owner, next, question];
      if (details.some(Boolean)) announcements.set(action.id, [action.ticket, ...details].filter(Boolean).join(' · '));
    }
    if (changed) setChanges(announcements);
  }, [snapshot]);
  return changes;
}

function DeliveryStatus({ changes, actions }: { changes: Map<string, string>; actions: HumanAction[] }) {
  const page = useContext(DrawerNavigation)?.path.entries.at(-1)?.id;
  const region = useRef<HTMLSpanElement>(null);
  const previous = useRef(changes);
  const [announcement, setAnnouncement] = useState({ text: '', revision: 0 });
  useLayoutEffect(() => {
    const changed = previous.current !== changes;
    previous.current = changes;
    const hidden = region.current?.closest('[aria-hidden="true"]');
    if (!hidden && !changed) return;
    const text = hidden ? '' : actions.map(action => changes.get(action.id)).filter(Boolean).join('. ');
    setAnnouncement(previous => text || previous.text ? { text, revision: previous.revision + 1 } : previous);
  }, [actions, changes, page]);
  return <span ref={region} role="status" aria-atomic="true" className="sr-only">
    {announcement.text && <span key={announcement.revision}>{announcement.text}</span>}
  </span>;
}

export function Outbox({snapshot,names=ROLE_NAMES,sendMessage,initialId,refresh,onOpen,harper}:{harper?:()=>void;snapshot:OfficeSnapshot;names?:Record<Role,string>;sendMessage:SendMessage;initialId?:string;onOpen?:(id:string)=>void;refresh?:()=>Promise<void>}){
  const [chosen,setChosen]=useState(initialId||'');
  const composer = useRef<HTMLFormElement | null>(null);
  const composerRef = useCallback((node: HTMLFormElement | null) => {
    if (!node && composer.current?.contains(document.activeElement)) {
      const heading = composer.current.closest('[data-outbox-detail]')?.querySelector<HTMLElement>('[data-outbox-heading]');
      queueMicrotask(() => {
        if (heading?.isConnected && !composer.current && document.activeElement === document.body) heading.focus();
      });
    }
    composer.current = node;
  }, []);
  const { opened, remember, release } = useDrawerReturnRow<{ id: string; group: keyof typeof groups }>();
  const rows = snapshot.outbox.filter(action => actionMatchesProject(action, snapshot.project));
  const pending=rows.some(a=>a.status==='open'||a.status==='watching'),items=ownerStepsFirst(rows);
  const selected=rows.find(a=>a.id===chosen);
  const navigation = useContext(DrawerNavigation);
  const changes = useDeliveryAnnouncements(snapshot);
  const approvalHistory = !!selected && resolvedApproval(selected);
  const historyOnly = approvalHistory || !!selected && (
    !!(selected.delivery || selected.observation) && selected.status !== 'open' ||
    selected.status === 'resolved' && /^(ticket-job|dependabot):/.test(selected.id));
  const hasHistory = historyOnly && snapshot.messages.some(m => m.actionId === selected?.id);
  const selectedCheckpointHistory=selected&&pastQuestion(snapshot,selected);
  const selectedAction=selected&&outboxAction(snapshot,selected);
  const selectedNext=selectedAction?.recorded||'';
  const settledVendorReadback=selected?.status==='resolved'&&selected.maintenanceReadback==='original-vendor';
  const ownerName = (role:Role) => snapshot.agents.find(agent=>agent.id===role)?.name||names[role];
  const handlingItems = handlingActions(snapshot);
  const rounds=(snapshot.featureQuestions||[]).filter(round=>round.projectId===snapshot.project?.id);
  const question=rounds.find(round=>'feature-round:'+round.roundId===chosen);
  const plan=selected&&savedPlanFollowup(snapshot,selected.id);
  const implementation=selected&&savedImplementationFollowup(snapshot,selected.id);
  const ctoInput=selected&&ctoInputFailure(snapshot,selected.id);
  const empty = !pending&&!rounds.length?<div className="mt-card-padding rounded-8 border border-dashed border-mail-empty-line bg-mail-empty px-card-padding py-section-gap text-center text-mail-empty-ink"><Check size={30} className="mx-auto mt-0.75 mb-4 block text-mail-empty-icon"/><strong className="block text-12 font-medium text-mail-empty-title">Nothing needs you right now.</strong><p className="mt-2 text-10 leading-body">Questions and blockers that need your input will arrive here.</p></div>:null;
  if (initialId && !selected && !question) return <p className={mutedCopy}>This item is no longer in the outbox.</p>;
  return <>{selected||question?<p className="text-18 font-semibold">Your outbox</p>:<PanelHeader icon={<Send size={26}/>}>Your outbox</PanelHeader>}

    <DeliveryStatus changes={changes} actions={selected ? [selected] : question ? [] : items}/>
    {!selected&&!question&&(snapshot.project&&snapshot.mode!=='demo'
      ? <ReviewTable key={snapshot.project.id} project={snapshot.project.id} inbox harper={harper} empty={empty}/> : empty)}
    {!selected&&!question&&(['decision','open','stopped','handling','approval','resolved'] as const).map(status=>{
      const group=items.filter(item => {
        if (item.status === 'resolved') return status === 'resolved';
        if (item.delivery?.decision || item.adoptionDecision && item.status === 'open') return status === 'decision';
        if (item.delivery?.state === 'blocked') return status === 'stopped';
        if (handlingItems.has(item.id)) return status === 'handling';
        if (item.observation && !item.observation.needsYou && !item.observation.owner &&
            ['unknown','failed'].includes(item.observation.state)) return status === 'stopped';
        if (item.status === 'watching') return status === 'handling';
        if (item.id.startsWith('merge-approval:')) return status === 'approval';
        return status === 'open';
      });
      const rows = items.filter(item => group.includes(item) || (opened?.group === status && opened.id === item.id));
      return <DrawerTopic available={group.length > 0} key={status} title={groups[status]} detail={group.length}>
        {navigation && <DeliveryStatus changes={changes} actions={rows}/>}
        {!group.length && <p className={mutedCopy}>No items in this group.</p>}
        {rows.map(a=>{
          const approvalHistory=resolvedApproval(a);
          const handling=handlingItems.has(a.id);
          const checkpointHistory=pastQuestion(snapshot,a);
          const {recorded,owner}=outboxAction(snapshot,a);
          const stop=outboxStop(a);
          const action=checkpointHistory || (stop?nextLine(a.delivery?owner:owner||ownerName(a.role),recorded):recorded || (savedImplementationFollowup(snapshot,a.id)?'Review the saved draft and choose whether Office should continue.'
            :savedPlanFollowup(snapshot,a.id)?'Office must verify and link the original saved plan. No product answer is needed.':actionSummary(a.id)));
          return <button type="button" key={a.id} data-outbox-item className={cx(cardButton,'forced-colors:focus-visible:outline-focus-system',chosen===a.id?cardButtonSelected:cardButtonIdle)} onFocus={event => remember({ id: a.id, group: status }, event.currentTarget)} onBlur={release} onClick={event => {
          if (onOpen) {
            remember({ id: a.id, group: status }, event.currentTarget);
            onOpen(a.id);
          } else setChosen(a.id);
        }} aria-pressed={chosen===a.id}><span className={cx(eyebrow,'text-9')}>{a.ticket||'Office'} · {a.delivery?.phase||(a.observation&&a.status!=='resolved'?'Saved data':a.status==='resolved'?'Resolved':`From ${snapshot.agents.find(agent=>agent.id===a.role)?.name||names[a.role]}`)}{a.ownerSteps&&a.status==='open'?<> <Tag tone="waiting">Only you</Tag></>:null}</span><strong className="text-14">{approvalHistory?'Merge approval':a.title}</strong>{!approvalHistory&&<span className="text-13 leading-relaxed">{readablePreview(a.detail,240,recorded)}</span>}
          {a.delivery?.operation&&<small>{a.delivery.operation}</small>}
          {a.delivery&&<small>{deliveryQuestion(snapshot,a)}</small>}
          {!approvalHistory&&(!a.delivery||action)&&(checkpointHistory||stop||recorded||!handling)&&<small className="mt-1 block text-11 leading-relaxed">{!checkpointHistory&&!stop&&<><b>{a.observation?'Status':'Action'}:</b>{' '}</>}{action}</small>}
          {!approvalHistory&&handling&&<small className="mt-1 block text-11 leading-relaxed"><b>Team handling:</b> A check was requested.</small>}
          <span className="mt-2 font-semibold underline">{a.status==='resolved'||a.status==='watching'||a.delivery&&!a.delivery.decision&&!a.adoptionDecision||a.observation&&!a.observation.needsYou?'View details':isLessonDecision(a.id)?'Review lesson':'Open follow-up'} →</span></button>;
        })}
      </DrawerTopic>;
    })}
    {!selected&&!question&&rounds.map(round=><button type="button" key={round.roundId} data-outbox-question className={cx(cardButton,cardButtonIdle)} onClick={()=>(onOpen || setChosen)('feature-round:'+round.roundId)}><span className={eyebrow}>{round.ticket||round.projectName} · Question for you</span><strong>{round.title}</strong><span>{round.questions[0]?.question}</span><span className="mt-2 font-semibold underline">Answer question →</span></button>)}
    {question?<Section><OutboxQuestionRound key={question.roundId} round={question} disabled={snapshot.mode==='demo'} refresh={refresh}/></Section>:null}
    {selected?<Section data-outbox-detail className="flex flex-col gap-3.5"><Tag className="self-start" tone={selected.delivery?.state||(selected.status==='resolved'?'passed':'waiting')}>{selected.delivery?.phase||(selected.status==='resolved'?'Resolved':selected.observation?'Saved data':selected.status==='watching'?'With the team':isLessonDecision(selected.id)?'Lesson decision':plan?'Office follow-up':selected.ownerSteps?'Only you':'Needs follow-up')}</Tag>{selected.delivery?.operation&&<p>{selected.delivery.operation}</p>}<SectionTitle data-outbox-heading tabIndex={-1} className="leading-relaxed">{selected.id===LESSON_DIGEST?selected.title:isLessonDecision(selected.id)?"Review Harper’s lesson":approvalHistory?"Merge approval":selected.title}</SectionTitle>{approvalHistory?<><p className="text-13 font-semibold">Original approval request</p><WorkSummary detail={withoutIdentifiers(selected.detail)}/></>:selected.ownerSteps?<OutboxOwnerSteps ownerSteps={selected.ownerSteps}/>:!plan&&!implementation&&!ctoInput&&!isLessonDecision(selected.id)?<>{outboxStop(selected)&&!selectedCheckpointHistory?<><WorkSummary detail={withoutIdentifiers(selected.detail)} shown={[selectedNext]}/><p className="text-13 leading-relaxed">{nextLine(selected.delivery?selected.delivery.owner:selectedAction?.owner||ownerName(selected.role),selectedNext)}</p></>
            :<><p className="text-13 leading-relaxed">{selectedCheckpointHistory || <><b>{selected.observation?'Status':'Action'}:</b> {selectedNext || actionSummary(selected.id)}</>}</p><WorkSummary detail={withoutIdentifiers(selected.detail)} shown={[selectedNext]}/></>}</>:null}{selected.status==='open'&&snapshot.coordination?.jobs?.filter(j=>selected.id===`merge-approval:${j.id}`).map(job=><MergeApproval key={job.id} snapshot={snapshot} job={job}/>)}{/^https:\/\//.test(selected.url)?<a className={cx(linkBase,'mb-1.5 self-start text-12 text-outbox-link')} href={selected.url} target="_blank" rel="noreferrer">{selected.url.includes('dev.azure.com')?'Open in Azure':'Open ticket'} <ExternalLink size={12}/></a>:null}{ctoInput?<OutboxCTOInput key={selected.id} snapshot={snapshot} actionId={selected.id} refresh={refresh}/>:implementation?<OutboxSavedImplementation key={selected.id} snapshot={snapshot} ticket={implementation} refresh={refresh}/>:plan?<OutboxSavedPlan key={selected.id} snapshot={snapshot} ticket={plan} refresh={refresh}/>: selected.id===LESSON_DIGEST?<OutboxLessonDigest key={`${snapshot.project?.id}:digest`} snapshot={snapshot} refresh={refresh}/>:isLessonDecision(selected.id)?<OutboxLessonDecision key={`${snapshot.project?.id}:${selected.id}`} snapshot={snapshot} actionId={selected.id} refresh={refresh}/>:selected.ownerSteps||!hasHistory&&(selected.status==='watching'||historyOnly)?null:<><OutboxMaintenanceStatus snapshot={snapshot} actionId={selected.id}/><Conversation key={selected.id} snapshot={snapshot} names={names} sendMessage={sendMessage} initialTicket={selected.ticket} actionId={selected.id} role={selected.role} composerRef={composerRef} hideComposer={settledVendorReadback||historyOnly}/></>}</Section>:null}
  </>;
}
