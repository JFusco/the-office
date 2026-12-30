import { officeTime } from '../contracts/office-time';
import { LoadingMark } from '../ui/LoadingState';
import { PanelHeader } from '../ui/PanelHeader';
import { Button, Notice, Section, SectionTitle, interactive, mutedCopy, noticeIcon } from '../ui';
import { AlertCircle, Clock3, ChevronRight, Inbox } from '../ui/icons';
import { githubInventoryMatchesProject, pendingMailForProject, STAGE_LABELS } from '../shared';
import { pendingGitHubMailbox } from './github-mailbox';
import { DrawerRow, DrawerTopic, useDrawerReturnRow } from '../office/drawer/DrawerTopic';
import type { InspectorProps } from '../office/drawer/inspector-props';
import { Checkpoints } from './Checkpoints';
import { InboxQueue } from './InboxQueue';
import { providerNotice } from './ProviderObservation';
import { ProjectWork } from './ProjectWork';

const textRow = `-mx-2 flex w-[calc(100%+16px)] justify-between rounded-5 border-b border-row-rule px-2 py-2.5 text-left text-11 hover:bg-icon-hover ${interactive}`;

export function Mailbox({snapshot,act,busy,preferences,onSelect}: Pick<InspectorProps,'snapshot'|'act'|'busy'|'preferences'|'onSelect'>) {
  const mailQueued = !!pendingMailForProject(snapshot);
  const lastChecked = snapshot.project?.provider === 'github' && !githubInventoryMatchesProject(snapshot) ? '' : snapshot.intake.lastChecked;
  const { opened: openedPriority, remember, release } = useDrawerReturnRow<string>();
  const teamReturn = useDrawerReturnRow<InspectorProps['snapshot']['tickets'][number]>();
  const priority = snapshot.tickets.find(ticket => ticket.activity === 'blocked') || snapshot.tickets.find(ticket => ticket.activity === 'working') || snapshot.tickets.find(ticket => ticket.stage !== 'complete');
  const previousPriority = openedPriority !== priority?.key
    ? snapshot.tickets.find(ticket => ticket.key === openedPriority)
    : undefined;
  const withTeam = snapshot.tickets.filter(ticket => ticket.stage !== 'mailbox');
  const previousTeam = teamReturn.opened;
  const teamRows = previousTeam && !withTeam.some(ticket => ticket.key === previousTeam.key)
    ? [...withTeam, snapshot.tickets.find(ticket => ticket.key === previousTeam.key) ?? previousTeam]
    : withTeam;
  return (
    <>
      <PanelHeader icon={<Inbox size={26} />}>PM mailbox</PanelHeader>
      <Button
        variant="primary"
        full
        className="mt-5"
        disabled={
          busy ||
          mailQueued ||
          snapshot.intake.status === 'working' ||
          snapshot.mode === 'demo' ||
          snapshot.paused
        }
        onClick={() => act('check-mail')}
      >
        {snapshot.intake.status === 'working' ? <LoadingMark /> : <Inbox size={16} />}{' '}
        {mailQueued ? 'Mail check queued' : 'Check mail now'}
      </Button>
      <div className="mt-4 flex items-start gap-2 text-9 text-schedule">
        <Clock3 size={14} />
        <span>
          {snapshot.intake.schedule}
          <small className="mt-1 block text-8 leading-relaxed text-schedule-detail">
            {lastChecked
              ? `Last checked ${officeTime(lastChecked)}`
              : 'Mailbox has not been checked yet'}
          </small>
        </span>
      </div>
      {snapshot.intake.error && (snapshot.project?.provider !== 'github' || pendingGitHubMailbox(snapshot) && !providerNotice(snapshot)) ? (
        <Notice className="mt-5">
          <AlertCircle className={noticeIcon} size={17} />
          <span>{snapshot.intake.error}</span>
        </Notice>
      ) : null}
      {[priority, previousPriority].map(ticket => ticket && (
        <div className="my-section-gap" key={ticket.key}>
          <SectionTitle className="mb-2">{ticket !== priority ? 'Previously opened' : ticket.activity === 'blocked' ? 'Needs attention' : 'Current ticket'}</SectionTitle>
          <DrawerRow title={ticket.key + ' · ' + ticket.summary} detail={STAGE_LABELS[ticket.stage]} onBlur={release} onOpen={source => {
            remember(ticket.key, source);
            onSelect({kind: 'ticket', id: ticket.key});
          }}/>
        </div>
      ))}
      <InboxQueue snapshot={snapshot} onOpen={(key) => onSelect({ kind: 'ticket', id: key })} />
      <DrawerRow title="Project settings" disabled={!preferences?.preferences} onOpen={() => onSelect({kind:'settings', page:'project'})} />
      <DrawerTopic title="Checkpoints">
        <Checkpoints snapshot={snapshot} />
      </DrawerTopic>
      <DrawerTopic title="Project board">
        <ProjectWork snapshot={snapshot} onOpen={(key) => onSelect({ kind: 'ticket', id: key })} />
      </DrawerTopic>
      <DrawerTopic title="Already with the team" detail={withTeam.length} available={withTeam.length > 0}>
        <Section>
          <SectionTitle className="mb-4">Already with the team</SectionTitle>
          {!withTeam.length && <p className={mutedCopy}>No tickets with the team.</p>}
          {teamRows.map((ticket) => (
            <button
              type="button"
              key={ticket.key}
              className={textRow}
              onBlur={teamReturn.release}
              onClick={event => {
                teamReturn.remember(ticket, event.currentTarget);
                onSelect({ kind: 'ticket', id: ticket.key });
              }}
            >
              <span>
                {ticket.key}
                <small className="mt-1 block text-9 leading-relaxed text-row-detail">
                  {STAGE_LABELS[ticket.stage]}
                </small>
              </span>
              <ChevronRight size={15} />
            </button>
          ))}
        </Section>
      </DrawerTopic>
    </>
  );
}
