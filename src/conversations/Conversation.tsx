import { receiptLabel } from './receipt-label';
import { recoveryLanguage } from '../work/recovery-language';
import { conversationRecheck, recheckLabels } from './recheck';
import { officeTime } from '../contracts/office-time';
import { matchesDeliveryVisit } from '../contracts/ticket-progress';
import { withoutIdentifiers } from '../office/without-identifiers';
import { MessageText } from './MessageText';
import { LoadingMark } from '../ui/LoadingState';
import { slackMessageStatus } from './slack-message-status';
import { itQuestionThread, itRequest, trackedItRequest } from './it-request';
import { itHandoffRecovered, itHandoffStanding, legacyItAnswer } from './it-handoff';
import { SlackDeliveryCard } from './SlackDeliveryCard';
import {deferredPickup} from '../work/pickup-state';
import { DrawerNavigation } from '../office/drawer/DrawerTopic';
import { useContext, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { MessageCircle, Send, ArrowRight, ExternalLink } from '../ui/icons';
import { Button, Select, TextLink, cx, errorText, field, focusRing, mutedCopy, sectionClass, summary } from '../ui';
import { ROLE_NAMES, slackMessageUrl, type OfficeSnapshot, type Role, type TeamMessage } from '../shared';
export type SendMessage=(input:{id:string;role:Role;ticket:string;actionId:string;body:string;recheck:boolean;recheckRevision?:string;deliveryVisit?:string})=>Promise<unknown>;

type ConversationDraft = {
  body: string;
  pending?: { id: string; content: string; body: string };
  sending?: boolean;
  error?: string;
};

export function createConversationDrafts() {
  const drafts = new Map<string, ConversationDraft>();
  const listeners = new Set<() => void>();
  return {
    get: (key: string) => drafts.get(key),
    set(key: string, draft: ConversationDraft) {
      drafts.set(key, draft);
      for (const listener of listeners) listener();
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}

const handoffStatusLabel = {
  requested: 'Follow-up requested', queued: 'Follow-up queued', working: 'Checking operational evidence',
  acknowledged: 'Acknowledged · still awaiting evidence', unverified: 'Evidence unconfirmed · request open',
  answered: 'Verified answer', failed: 'Follow-up failed', interrupted: 'Follow-up interrupted',
} as const;

export function Conversation({snapshot,names=ROLE_NAMES,sendMessage,initialTicket='',actionId='',onTicketChange,role='pm',fill=false,hideComposer=false,composerRef}:{snapshot:OfficeSnapshot;names?:Record<Role,string>;sendMessage:SendMessage;initialTicket?:string;actionId?:string;onTicketChange?:(key:string)=>void;role?:Role;fill?:boolean;hideComposer?:boolean;composerRef?:(node:HTMLFormElement|null)=>void}) {
  const messageId=useId();
  const [localDrafts] = useState(createConversationDrafts);
  const drafts = useContext(DrawerNavigation)?.drafts ?? localDrafts;
  const [topic, setTicket] = useState(initialTicket);
  const ticket = actionId ? initialTicket : topic;
  const visit = snapshot.outbox.find(item => item.id === actionId && item.ticket === ticket)?.delivery?.visit;
  const key = JSON.stringify([snapshot.project?.id, role, actionId, ticket, visit]);
  const deliveryReply = (message: TeamMessage) => {
    if (message.actionId.startsWith('dependabot:') &&
      snapshot.outbox.some(item => item.id === message.actionId && item.status === 'resolved')) return 'Reply received';
    if (!message.actionId.startsWith('ticket-job:')) return;
    const progress = snapshot.outbox.find(item => item.id === message.actionId)?.delivery;
    if (!progress || !message.deliveryVisit) return 'Reply received · delivery status separate';
    return matchesDeliveryVisit(message.deliveryVisit, progress.visit) ? 'Reply received' : 'Reply received · earlier delivery stop';
  };
  const draft = useSyncExternalStore(drafts.subscribe, () => drafts.get(key), () => undefined);
  const history=useRef<HTMLDivElement>(null),follow=useRef(true);
  const pool=role==='cto'?(snapshot.ctoMessages?.length?snapshot.ctoMessages:snapshot.messages):snapshot.messages;
  const ctoRequests=new Set(pool.filter(m=>m.to==='cto'||m.from==='cto'||m.recipients.includes('cto')).map(m=>m.requestId));
  const directRequests=new Set(pool.filter(m=>m.from==='human'&&m.to===role).map(m=>m.requestId));
  const originalHandoff=role==='it'&&actionId.startsWith('message:')?pool.find(m=>m.id===actionId.slice(8)&&legacyItAnswer(snapshot,m)):undefined;
  const itSource=role==='it'?itQuestionThread(snapshot,actionId):undefined;
  const messages=itSource?pool.filter(m=>itSource.messages.has(m)):originalHandoff?pool.filter(m=>m.requestId===originalHandoff.id):pool.filter(m=>(role==='cto'?ctoRequests.has(m.requestId):directRequests.has(m.requestId))&&(role==='cto'||(actionId?m.actionId===actionId:ticket?m.ticket===ticket:!m.ticket)));
  const requests=new Map(messages.map(m=>{
    const request=itRequest(snapshot,m);
    return [m.id,request?.actionId?request:undefined] as const;
  }));
  const handoffStates=new Map(messages.map(m=>{
    const handoff=itHandoffStanding(snapshot,m), request=requests.get(m.requestId);
    return [m.id,handoff&&request?{...handoff,status:request.status}:handoff] as const;
  }));
  const needsReply=(m:TeamMessage)=>{
    if (!m.question || deferredPickup(snapshot,m.ticket)) return false;
    const request=trackedItRequest(snapshot,m);
    return !request || request.status!=='answered' && request.questionMessageId===m.id;
  };
  const displayName=(id:Role)=>snapshot.agents.find(agent=>agent.id===id)?.name||names[id];
  const contact=displayName(role);
  const { body, sending, error } = draft ?? { body: '', sending: false, error: '' };
  function updateDraft(body: string) {
    const current = drafts.get(key);
    if (!current?.sending) drafts.set(key, { ...current, body });
  }
  const slackStates=new Map(messages.map(m=>[m.id,slackMessageStatus(m,snapshot.slackDeliveries||[])]));
  const historicalHandoffs=new Set(messages.filter(m=>legacyItAnswer(snapshot,m)).map(m=>m.id));
  const resolvedByRetry=(m:TeamMessage)=>m.resolvedBy&&!historicalHandoffs.has(m.id);
  const recoveredHandoffs=new Set(messages.filter(m=>itHandoffRecovered(snapshot,m)).map(m=>m.id));
  const resolvedSlack=(m:TeamMessage)=>!!slackStates.get(m.id);
  const supersededSlack=(m:TeamMessage)=>slackStates.get(m.id)==='superseded';
  const disabled=snapshot.mode==='demo';
  const check=conversationRecheck(snapshot,{role,ticket,actionId});
  const verifyOnly=role==='pm' && (snapshot.outbox.some(item=>item.id===actionId&&item.maintenanceReadback==='original-vendor') ||
    actionId.startsWith('message:') && snapshot.slackDeliveries?.some(row=>row.requestId===actionId.slice(8)&&row.status==='uncertain'));
  const disabledSend=sending||disabled||!body.trim()||!!verifyOnly&&!check;
  const verifying=verifyOnly&&!check&&snapshot.messages.some(m=>m.actionId===actionId&&m.from==='human'&&m.recheckTarget&&
    ['queued','working'].includes(m.status)&&conversationRecheck(snapshot,{role:m.to,ticket:m.ticket,actionId},m)?.kind===m.recheckTarget.kind);
  useEffect(()=>{if(history.current&&follow.current)history.current.scrollTop=history.current.scrollHeight;},[messages.length,messages.at(-1)?.status,ticket]);
  async function send(recheck: boolean) {
    const current = drafts.get(key);
    const text = current?.body ?? body;
    if (!text.trim() || current?.sending || disabled) return;
    const previous = current?.pending;
    if (previous?.body === text.trim() && snapshot.messages.some(m => m.id === previous.id && m.from === 'human')) {
      follow.current = true;
      drafts.set(key, { body: '' });
      return;
    }
    if (recheck && !check) return;
    const payload = { role, ticket, actionId, body: text.trim(), recheck, ...(visit && { deliveryVisit: visit }), ...(recheck && check && { recheckRevision: check.revision }) };
    const content = JSON.stringify(payload);
    const pending = previous?.content === content ? previous : { content, body: payload.body, id: crypto.randomUUID() };
    drafts.set(key, { body: text, pending, sending: true });
    try {
      await sendMessage({ id: pending.id, ...payload });
      const latest = drafts.get(key);
      if (latest?.pending !== pending) return;
      follow.current = true;
      drafts.set(key, { body: latest.body === text ? '' : latest.body });
    } catch (e) {
      const latest = drafts.get(key);
      if (latest?.pending === pending) drafts.set(key, { ...latest, sending: false, error: String(e) });
    }
  }
  const composer = (<form ref={composerRef} className={cx(fill&&'shrink-0 border-t border-compose-rule pt-2.5')} onSubmit={e=>{e.preventDefault();void send(!!verifyOnly);}}><label className="mb-2 block text-12 font-semibold" htmlFor={messageId}>{actionId?'Your reply to':'Message'} {contact}</label><textarea id={messageId} className={cx(field,'block rounded-8 bg-compose p-3 text-13 leading-relaxed text-compose-ink focus-visible:outline-compose-focus',fill?'max-h-37.5 min-h-18.75 resize-none max-compact:h-20 max-compact:min-h-17.5':'min-h-25 resize-y')} placeholder={role==='it'?`Ask ${displayName('it')} to diagnose a connection or explain a recovery…`:role==='knowledge'?`Ask ${displayName('knowledge')} about lessons, recurring problems or last week…`:role==='cto'?'Talk through an idea or ask to organize project priorities…':snapshot.project?.provider==='github'?`Ask ${displayName('pm')} about this project or to create a GitHub issue…`:`Ask ${displayName('pm')} to update the team or send a Slack message…`} maxLength={6000} rows={4} value={body} disabled={sending||disabled} onChange={e=>updateDraft(e.target.value)}/><div className="mt-2.5 flex flex-wrap gap-2">
    <Button variant="primary" type="submit" disabled={disabledSend}>{sending?<LoadingMark/>:<Send size={14}/>}
      {sending?'Sending…':verifyOnly?check?recheckLabels[check.kind]:verifying?'Verification requested':'Verification unavailable':actionId?'Send reply':'Send message'}
    </Button>
    {check&&!verifyOnly?<Button type="button" disabled={disabledSend} onClick={()=>void send(true)}>{recheckLabels[check.kind]}</Button>:null}
  </div>
  <p className={fill?'mt-2 text-10 leading-compact text-muted':cx(mutedCopy,'mt-2')}>
    {snapshot.paused?'Messages wait here until you resume the office.':
      check?.kind==='slack'?'The Office checks the original Slack delivery without sending another message.':
      check?.kind==='maintenance'?'Verification reads the original run without repeating its work.':
      check?.kind==='pilot'?'A resume request checks the current blocker before work can continue.':
      check?.kind==='it'?`Run IT checks to get a fresh report before ${displayName('it')} replies.`:
      role==='it'?`${displayName('it')} can explain the latest saved report. A new check is unavailable right now.`:
      role==='knowledge'?`${displayName('knowledge')} answers from saved retrospectives and roll-ups and can hand a request to ${displayName('pm')}.`:
      role==='cto'?`Ask ${displayName('cto')} to add goals, save ideas, or track a list in Goals & Ideas. Name the project; ${displayName('pm')}’s delivery handoffs queue separately.`:
      actionId||ticket?'Sending a message does not request a retry or approve work.':
      snapshot.project?.provider==='github'?`To file an issue, explicitly ask ${displayName('pm')} to create it and describe the expected outcome. Draft requests stay in chat.`:
      `For Slack, name a person or #channel and what to send. Name people to @mention. ${displayName('pm')} confirms with a message link.`}
  </p>{error?<p className={errorText} role="alert">{error}</p>:null}</form>);
  // Every chat window shows its history at the same maximum height; `fill` is the chat drawer, which scrolls as a whole when the viewport is short.
  return <section className={fill?'mt-3.5 flex shrink-0 flex-col max-compact:mt-2.5':cx(sectionClass,actionId&&'flex flex-col')} aria-label={`Conversation with ${contact}`}>
    {role==='cto'?<p className={mutedCopy}>Discuss any Office project. Name the project when adding goals or ideas. {displayName('cto')} has a separate chat slot from delivery.</p>:null}
    {role!=='cto'&&!actionId?<label className={cx('flex flex-col text-12 text-chat-label',fill?'gap-1':'gap-2')}>About<Select aria-label="Conversation topic" className={cx('rounded-7 border-chat-select-line bg-chat-field text-chat-select-ink',fill?'p-2':'p-2.5')} value={ticket} disabled={sending||disabled} onChange={e=>{setTicket(e.target.value);onTicketChange?.(e.target.value);}}><option value="">The office</option>{snapshot.tickets.map(t=><option key={t.key} value={t.key}>{t.key} · {t.summary}</option>)}</Select></label>:null}
    {actionId&&!hideComposer&&!originalHandoff&&(!itSource||itSource.request.status!=='answered'&&itSource.request.actionId===actionId)?composer:null}
    <div ref={history} tabIndex={0} onScroll={()=>{const el=history.current;if(el)follow.current=el.scrollHeight-el.scrollTop-el.clientHeight<60;}} className={cx('flex flex-col gap-3 overflow-auto rounded-4 wrap-anywhere',focusRing,'max-h-history max-dock:max-h-history-compact',fill?'my-2.5 shrink-0':'my-4')} role="log" aria-label="Team conversation" aria-live="polite" aria-relevant={actionId.startsWith('ticket-job:')?'additions':'additions text'}>
      {!messages.length?<div className="rounded-9 border border-dashed border-chat-empty-line p-5 text-chat-empty"><MessageCircle size={23}/><p className="text-13 leading-relaxed">{role==='it'?`Ask ${displayName('it')} about connections, service failures, or recovery.`:role==='knowledge'?`Ask ${displayName('knowledge')} what the team has learned, why something keeps recurring, or how last week went.`:role==='cto'?'Bring an idea, refine a project goal, or discuss what should come next.':`Talk to ${displayName('pm')} about requirements, priorities, or anything the team needs to know.`}</p><small className="block text-11 leading-relaxed">{role==='it'?`${displayName('it')} checks operational evidence and tells you exactly what to do when human action is needed.`:role==='knowledge'?`${displayName('knowledge')} learns from accepted work, follows blockers through their owners and reports research availability. Change lessons with the buttons below.`:role==='cto'?`${displayName('cto')} holds goals and priorities, and gives direction to the Delivery Team through ${displayName('pm')}.`:snapshot.project?.provider==='github'?`Ask ${displayName('pm')} to draft or create a GitHub issue, inspect Actions, or coordinate CMS maintenance.`:`Ask ${displayName('pm')} to send a Slack message to a person or channel, including anyone to @mention.`}</small></div>:null}
      {messages.map(m=><article key={m.id} data-chat-message={m.from==='human'?'human':'team'} className={cx('rounded-11 border px-4 py-3',m.from==='human'?'ml-4 border-chat-human-line bg-chat-human':'mr-4 border-chat-team-line bg-chat-team')}><header className="flex justify-between gap-2.5 text-12"><strong>{m.from==='human'?'You':displayName(m.from)}</strong><time className="text-10 text-chat-time">{officeTime(m.createdAt)}</time></header><MessageText body={m.body} team={m.from!=='human'}/>
        {m.from==='human'?<small className={cx('block text-10 leading-relaxed',!recoveredHandoffs.has(m.id)&&!resolvedSlack(m)&&(m.status==='failed'||m.status==='interrupted')?'text-delivery-failed':'text-delivery-state')}>{supersededSlack(m)?'Superseded · verified follow-up':resolvedSlack(m)?'Delivery confirmed':m.status==='queued'?(snapshot.paused?'Queued · office paused':m.to==='cto'?`Queued · ${displayName('cto')} will read this after the current CTO reply`:'Queued · waiting for a free desk'):m.status==='working'?'Being read by the team':recoveredHandoffs.has(m.id)?'Resolved · Ellis replied':historicalHandoffs.has(m.id)?'Ellis’s handoff is unconfirmed':resolvedByRetry(m)?'Resolved · completed retry verified':requests.get(m.id)?handoffStatusLabel[requests.get(m.id)!.status]:m.status==='answered'?m.recheckNote||deliveryReply(m)||(m.actionId&&snapshot.outbox.some(a=>a.id===m.actionId&&a.status==='open')?'Reply received · follow-up still open':'Handled'):m.status==='interrupted'?'Interrupted · check the saved session':'Could not finish'}</small>:null}
        {m.from==='human'&&m.status==='answered'&&m.recheckNote&&requests.get(m.id)?<small className="block text-10 leading-relaxed text-delivery-state">{m.recheckNote}</small>:null}
        {m.recipients.some(role=>role!=='it'||!handoffStates.get(m.id))?<div className="my-2 flex items-center gap-1.5 text-11 leading-normal text-chat-receipt"><ArrowRight size={12}/> Passed to {m.recipients.filter(role=>role!=='it'||!handoffStates.get(m.id)).map(displayName).join(', ')}</div>:null}
        {handoffStates.get(m.id)?<div className="my-2 flex items-center gap-1.5 text-11 leading-normal text-chat-receipt"><ArrowRight size={12}/> {displayName('it')} · {handoffStatusLabel[handoffStates.get(m.id)!.status]}{handoffStates.get(m.id)?.error?<span className={errorText}>{recoveryLanguage(withoutIdentifiers(handoffStates.get(m.id)!.error!))}</span>:null}</div>:null}
        {needsReply(m)?<div className="rounded-5 bg-chat-question p-2 text-12">Needs your reply: {m.question}</div>:null}
        {m.error?resolvedByRetry(m)?<details className="mt-2.5 text-10 text-chat-session"><summary className={summary}>Earlier failure · resolved by verified retry</summary><p className="leading-body">{recoveryLanguage(withoutIdentifiers(m.error))}</p><small className="block text-11 leading-relaxed">Completed in {m.resolvedBy?.project}</small></details>:recoveredHandoffs.has(m.id)?<details className="mt-2.5 text-10 text-chat-session"><summary className={summary}>Earlier failure · Ellis replied</summary><p className="leading-body">{recoveryLanguage(withoutIdentifiers(m.error))}</p></details>:resolvedSlack(m)?<details className="mt-2.5 text-10 text-chat-session"><summary className={summary}>{supersededSlack(m)?'Earlier send outcome unknown · verified replacement':'Earlier verification warning · resolved'}</summary><p className="leading-body">{recoveryLanguage(withoutIdentifiers(m.error))}</p></details>:<div className={errorText}>{recoveryLanguage(withoutIdentifiers(m.error))}</div>:null}
        {historicalHandoffs.has(m.id)&&m.resolvedBy?<small className="block text-11 leading-relaxed">Earlier verified retry in {m.resolvedBy.project}</small>:null}
        {m.from==='human'?(snapshot.slackDeliveries||[]).filter(d=>d.requestId===m.id).map(d=><SlackDeliveryCard key={d.id} delivery={d}/>):null}
        {m.receipts.map(r=><div key={r.id} className="my-2 flex flex-wrap items-center gap-1.5 text-11 leading-normal text-chat-receipt"><span aria-hidden>{r.verified&&!r.uncertain?'✓':'!'}</span>{receiptLabel(m,r)} · {recoveryLanguage(withoutIdentifiers(r.detail))}{r.action==='github-issue-create'&&r.verified&&!r.uncertain&&r.target.startsWith(`https://github.com/${snapshot.project?.repository}/issues/`)?<TextLink href={r.target} target="_blank" rel="noreferrer">View GitHub issue <ExternalLink size={12}/></TextLink>:null}{r.action==='slack-send'&&r.verified&&!r.uncertain&&(snapshot.slackDeliveries||[]).some(d=>d.status==='confirmed'&&d.permalink===r.target&&slackMessageUrl(d.permalink,d.channelId,d.messageTs))?<TextLink href={r.target} target="_blank" rel="noreferrer">View sent message <ExternalLink size={12}/></TextLink>:null}</div>)}
      </article>)}
    </div>
    {(snapshot.projectNotes||[]).filter(n=>!n.ticket||n.ticket===ticket).length?<details className={cx('rounded-7 border border-notes-line p-3 text-12 text-notes-ink',fill?'my-1.5 max-h-notes shrink-0 overflow-auto max-compact:max-h-notes-compact':'my-4')} data-project-notes><summary className={cx(summary,'font-semibold')}>Project notes</summary>{(snapshot.projectNotes||[]).filter(n=>!n.ticket||n.ticket===ticket).slice(-10).map(n=><article key={n.id} className="my-3.5 border-t border-notes-rule pt-3"><strong>{n.summary}</strong><p className="text-12 leading-relaxed whitespace-pre-wrap">{withoutIdentifiers(n.detail)}</p><small className="block text-10 leading-relaxed text-notes-detail">{n.ticket||'Office'} · {officeTime(n.createdAt)}</small></article>)}</details>:null}
    {!actionId?composer:null}
  </section>;
}
