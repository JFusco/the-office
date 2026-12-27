import { EmployeeJournal } from '../initiative/EmployeeJournal';
import { officeTime } from '../contracts/office-time';
import { ITDeskBlockers } from '../health/ITDeskBlockers';
import { lessonsView } from '../knowledge/lessons-view';
import { withoutIdentifiers } from '../office/without-identifiers';
import { WorkSummary } from '../work/WorkSummary';
import { useIsPresent } from 'motion/react';
import { ArrowUpRight } from '../ui/icons';
import { PanelTitle, Section, SectionTitle, StatusDot, Tag, cx, envelopeCard, eyebrow, mutedCopy } from '../ui';
import { ROLE_NAMES, PERSONAS, type Role } from '../shared';
import { Conversation } from '../conversations/Conversation';
import { TimeBook } from '../timing/TimeBook';
import { LiveAgentTask } from '../scene/LiveAgentTask';
import { LessonsPanel } from '../knowledge/LessonsPanel';
import { ReportsTo } from './ReportsTo';
import { DrawerRow, DrawerTopic, useDrawerReturnRow } from '../office/drawer/DrawerTopic';
import type { InspectorProps } from '../office/drawer/inspector-props';
const PORTRAIT: Record<Role, string> = {
  pm: 'bg-portrait-pm',
  lead: 'bg-portrait-lead',
  qa: 'bg-portrait-qa',
  developer: 'bg-portrait-default',
  cto: 'bg-portrait-default',
  it: 'bg-portrait-default',
  analyst: 'bg-portrait-default',
  knowledge: 'bg-portrait-default',
};
export function AgentDesk({
  selection,
  snapshot,
  names = ROLE_NAMES,
  onSelect,
  onOpenBrain,
  sendMessage,
  refresh,
}: InspectorProps) {
  const agent = selection.kind === 'agent' ? snapshot.agents.find((a) => a.id === selection.id) : undefined;
  const { opened, remember, release } = useDrawerReturnRow<string>();
  const present = useIsPresent(),
    pmName = names.pm;
  const lessons = lessonsView(snapshot.knowledge, snapshot.officeKnowledge);
  return agent ? (
    <>
      <div
        className={cx(
          'relative mb-6 grid h-19 w-17.25 place-items-center rounded-20 text-39 font-heading text-portrait-ink inset-shadow-portrait',
          PORTRAIT[agent.id],
        )}
      >
        <span aria-hidden="true">{agent.name[0]}</span>
        <StatusDot
          status={agent.activity}
          size="lg"
          className="absolute right-0 bottom-0 outline-4 outline-drawer-dot-ring"
        />
      </div>
      <span className={cx(eyebrow, 'text-9')}>{agent.title}</span>
      <PanelTitle className="mt-3 mb-4">{agent.name}</PanelTitle>
      <Tag tone={agent.activity}>{agent.activity}</Tag>
      <p className={cx(mutedCopy, 'mt-4')}>
        <LiveAgentTask agent={agent} snapshot={snapshot} visible={present} />
      </p>
      {snapshot.project && snapshot.mode!=='demo' && <DrawerTopic title="Professional profile" detail="Memory and talents">
        <EmployeeJournal key={snapshot.project.id+agent.id} role={agent.id} project={snapshot.project.id} open={onOpenBrain}/>
      </DrawerTopic>}
      {agent.id === 'it' && agent.activity === 'blocked' && (
        <ITDeskBlockers snapshot={snapshot} onOpen={id => onSelect({ kind: 'outbox', id })} />
      )}
      {agent.lastOutcome ? (
        <DrawerTopic title="Last report" detail={agent.lastOutcome?.status}>
          <Section data-last-report className="flex flex-col items-start gap-3">
            <SectionTitle>Last report · {agent.lastOutcome.ticket || 'Office'}</SectionTitle>
            <Tag>{agent.lastOutcome.status}</Tag>
            <WorkSummary detail={agent.lastOutcome.summary} className="w-full min-w-0 wrap-anywhere" />
            <small className="block text-11 leading-relaxed">Open the ticket for its current delivery status.</small>
          </Section>
        </DrawerTopic>
      ) : null}
      {[agent.ticket, opened === agent.ticket ? undefined : opened].map(ticket => ticket && (
        <button key={ticket} type="button" className={envelopeCard} onBlur={release} onClick={event => {
          remember(ticket, event.currentTarget);
          onSelect({ kind: 'ticket', id: ticket });
        }}>
          <span className={cx(eyebrow, 'text-8 text-envelope-label')}>{ticket === agent.ticket ? 'At this desk' : 'Previously opened'}</span>
          <strong className="max-w-57.5 text-13 leading-relaxed font-emphasis">{ticket}</strong>
          <span>{snapshot.tickets.find((t) => t.key === ticket)?.summary}</span>
          <ArrowUpRight size={18} className="absolute right-4 bottom-4 text-envelope-icon" />
        </button>
      ))}
      {!agent.ticket && (
        <Section className="flex gap-3 text-11 text-empty">
          <p className="leading-body">{PERSONAS[agent.id].summary}</p>
        </Section>
      )}
      {agent.id === 'it' ? (
        <>
          <DrawerTopic title="Conversation">
            <Conversation snapshot={snapshot} names={names} sendMessage={sendMessage} role="it" />
          </DrawerTopic>
          <DrawerRow title="Service health" onOpen={() => onSelect({ kind: 'health' })} />
        </>
      ) : agent.id === 'knowledge' ? (
        <>
          <DrawerTopic title="Conversation">
            <Conversation snapshot={snapshot} names={names} sendMessage={sendMessage} role="knowledge" />
          </DrawerTopic>
          <DrawerRow title="Open Harper’s knowledge" onOpen={() => onOpenBrain?.()} />
          <DrawerTopic title="Lessons" detail={lessons.reviewCount ? <Tag tone="waiting">{lessons.reviewCount} to review</Tag> : lessons.active.length || undefined}>
            <LessonsPanel snapshot={snapshot} refresh={refresh} titled={false} />
          </DrawerTopic>
        </>
      ) : agent.id === 'cto' ? (
        <DrawerRow title="Conversation" onOpen={() => onSelect({ kind: 'cto-chat' })} />
      ) : (
        <DrawerRow title="Conversation" detail={pmName} onOpen={() => onSelect({ kind: 'chat', ticket: agent.ticket || undefined })} />
      )}
      <DrawerTopic title="Responsibilities">
        <Section>
          <SectionTitle className="mb-4">Responsibilities</SectionTitle>
          <p className={mutedCopy}>{PERSONAS[agent.id].responsibilities}</p>
          <div data-panel-foot className="my-3 text-12 text-muted">
            {agent.id === 'developer' && agent.model && <p>Configured model: {agent.model.replace(/^claude-opus-(\d+)-(\d+)$/, 'Opus $1.$2')} · {agent.effort} effort</p>}
            <p>{agent.sessionId ? 'Session running' : 'No session running'}</p>
          </div>
          <ReportsTo id={agent.id} snapshot={snapshot} names={names} onSelect={onSelect} />
        </Section>
      </DrawerTopic>
      {agent.id === 'pm' ? (
        <DrawerTopic title="Time">
          <TimeBook snapshot={snapshot} />
        </DrawerTopic>
      ) : null}
      <DrawerTopic title="Recent activity">
        <Section>
          <SectionTitle className="mb-4">Recent activity</SectionTitle>
          {snapshot.events
            .filter((e) => e.role === agent.id)
            .slice(0, 8)
            .map((e) => (
              <div className="flex items-start gap-3 border-b border-log-entry-rule py-3 text-10" key={e.id}>
                <time className="min-w-9.75 pt-0.5 text-8 text-log-entry-time">
                  {officeTime(e.at)}
                </time>
                <WorkSummary detail={withoutIdentifiers(e.message)} textClassName="text-log-entry-ink wrap-anywhere" />
              </div>
            ))}
          {!snapshot.events.some((e) => e.role === agent.id) ? (
            <p className={mutedCopy}>No work has been dispatched yet.</p>
          ) : null}
        </Section>
      </DrawerTopic>
    </>
  ) : null;
}
