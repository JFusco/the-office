import { officeDate, officeTime } from '../contracts/office-time';
import { withoutIdentifiers } from '../office/without-identifiers';
import {SlackNoticeCard} from './SlackNoticeCard';
import {ApproachSummary} from './ApproachSummary';
import { WorkSummary } from './WorkSummary';
import type { OfficeSnapshot } from '../shared';
import { Card, Section, SectionTitle, TextLink, cx, errorText, mutedCopy, summary } from '../ui';
const note='block text-11 leading-relaxed';
export function Checkpoints({snapshot}:{snapshot:OfficeSnapshot}){
  const c=snapshot.coordination;
  const triage = c?.triage;
  const rule = snapshot.project?.provider === 'github'
    ? 'When an issue enters Backlog, the Office adds the selected assignee and moves it to Ready.'
    : 'The Office queues tickets assigned to the selected Jira account in To Do.';
  const listening = snapshot.paused ? 'Assignment listening is paused.' : c?.enabled
    ? snapshot.project?.provider === 'github' ? 'Assignments are checked every minute, or every two minutes while nothing is in motion.' : 'Assignments are checked every minute.'
    : 'Assignment listening is disabled.';
  const triageStatus = c?.triageUnavailable || (triage ? triage.enabled ? `Automatic triage is on. ${rule}` : 'Automatic triage is off.'
    : c?.backgroundActivatedAt !== undefined ? 'Automatic triage is unavailable for this project.'
    : c?.pickup ? `Automatic pickup ${c.pickup.enabled ? `on · ${c.pickup.status}` : 'off'}. Change it in Settings.` : '');
  return <Section>
    <SectionTitle className="mb-4">Daily checkpoints & assignments</SectionTitle>
    {triageStatus && <p className={mutedCopy}>{triageStatus}</p>}
    <p className={mutedCopy}>{listening}</p>
    {c?.nextDueAt?<small className={note}>Next checkpoint: {officeTime(c.nextDueAt, 'second')}</small>:null}<small className={note}>{c?.listener.lastCheckedAt?`Assignments checked: ${officeTime(c.listener.lastCheckedAt)}`:'Assignment listener has not checked yet.'}</small>{c?.listener.error?<p className={errorText}>{c.listener.error}</p>:null}{c?.listener.nextCheckAt?<small className={note}>Next assignment check: {officeTime(c.listener.nextCheckAt, 'second')}</small>:null}<p className={mutedCopy}>The queue is checked every 2 seconds. A review can take up to 15 minutes; delivery stages share the team’s capacity. Paused projects wait until resumed.</p>{snapshot.sessionVisibility?<Section><h4 className="text-13 font-semibold">Session bridge · {snapshot.sessionVisibility.complete?'connected':'visibility incomplete'}</h4><small className={note}>{snapshot.sessionVisibility.observedAt?`Checked ${officeTime(snapshot.sessionVisibility.observedAt, 'second')}`:'Waiting for first check'}</small>{snapshot.sessionVisibility.sources.map(source=><p className="text-12 leading-body" key={source.name}><span aria-hidden="true">{source.ok?'✓':'!'}</span><span className="sr-only">{source.ok?'Available:':'Needs attention:'}</span> {source.name}: {withoutIdentifiers(source.detail)}</p>)}<details><summary className={cx(summary,'text-12')}>Project session identities ({snapshot.sessionVisibility.sessions.length})</summary>{snapshot.sessionVisibility.sessions.map(s=><p className="text-12 leading-body" key={s.id}>{s.title} · {s.status}<small className={note}>{s.source}</small></p>)}</details><p className={mutedCopy}>An idle or loaded chat is not proof of active work. Ownership is checked against the exact project and issue before new development.</p></Section>:null}{c?.notices?.entries.slice(-5).reverse().map(n=><SlackNoticeCard key={n.id} notice={n} deliveries={snapshot.slackDeliveries||[]}/> )}{c?.time?.entries.slice(-8).reverse().map(t=><Card as="article" key={t.id}><strong className="text-11 leading-relaxed">{t.key} · {officeDate(t.date)} · {(t.seconds/3600).toFixed(3)}h · {t.status}</strong><p className="leading-body">{withoutIdentifiers(t.detail)}</p></Card>)}{c?.jobs?.filter(job=>job.status!=='cancelled').map(job=><Card as="article" key={job.id}><strong className="text-11 leading-relaxed">{job.key} · {job.stage} · {job.status}</strong><WorkSummary detail={job.detail}/><ApproachSummary approach={job.approach} decisions={job.decisions}/>{Object.entries(job.skippedStages||{}).map(([stage,reason])=><p className={mutedCopy} key={stage}>{stage==='review'?'Separate code review':'Independent verification'} skipped: {reason}</p>)}{job.prUrl?<div className="self-start text-10"><TextLink href={job.prUrl} target="_blank" rel="noreferrer">PR #{job.pr} ↗</TextLink></div>:null}</Card>)}{c?.checkpoints.slice(-5).reverse().map(p=><Card as="article" key={p.id}><strong className="text-11 leading-relaxed">{officeDate(p.date)} · {p.status}</strong><p className="leading-body">{p.detail||'Waiting for the shared team.'}</p></Card>)}</Section>;
}
