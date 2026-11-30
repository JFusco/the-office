import { useState } from 'react';
import { SoundSettings } from './SoundSettings';
import { settingsSwitch } from '../sound/interactions';
import { DrawerTopic } from '../drawer/DrawerTopic';
import { LoadingState } from '../../ui/LoadingState';
import { Settings2 } from '../../ui/icons';
import { PanelHeader } from '../../ui/PanelHeader';
import type { OfficeSnapshot } from '../../shared';
import { Notice, PanelTitle, Section, SectionTitle, mutedCopy } from '../../ui';
import { GoalNoticeForm } from './GoalNoticeForm';
import { MergeCloseoutForm } from './MergeCloseoutForm';
import { OfficeConfigSection } from './OfficeConfigSection';
import { OfficePreferencesForm } from './OfficePreferencesForm';
import { HumanAssigneeForm } from './HumanAssigneeForm';
import { PickupForm } from './PickupForm';
import { SlackNoticesForm } from './SlackNoticesForm';
import { SlackChannelForm } from './SlackChannelForm';
import { TimeForm } from './TimeForm';
import type { OfficePreferencesController } from './useOfficePreferences';

function ProjectForms({ snapshot, refresh }: { snapshot: OfficeSnapshot; refresh?: () => Promise<void> }) {
  const [assigneeVisit, setAssigneeVisit] = useState(0);
  return <div>
    {snapshot.project?.provider === 'github' && <DrawerTopic title="Default assignee" onOpen={() => setAssigneeVisit(visit => visit + 1)}>{assigneeVisit > 0 && <HumanAssigneeForm key={assigneeVisit} snapshot={snapshot} refresh={refresh} />}</DrawerTopic>}
    <DrawerTopic title="Pickup"><PickupForm snapshot={snapshot} refresh={refresh} /></DrawerTopic>
    {snapshot.project?.provider === 'github' ? <DrawerTopic title="Delivery"><MergeCloseoutForm snapshot={snapshot} refresh={refresh} /></DrawerTopic> : null}
    <DrawerTopic title="Notifications"><div className="grid gap-section-gap"><SlackNoticesForm snapshot={snapshot} refresh={refresh} />
    <SlackChannelForm snapshot={snapshot} refresh={refresh} />
    <GoalNoticeForm snapshot={snapshot} refresh={refresh} /></div></DrawerTopic>
    <DrawerTopic title="Time"><TimeForm snapshot={snapshot} refresh={refresh} /></DrawerTopic>
  </div>;
}

export function ProjectSettings({ snapshot, refresh }: { snapshot: OfficeSnapshot; refresh?: () => Promise<void> }) {
  const tour = snapshot.mode === 'demo';
  return <Section data-settings-block="project" onChangeCapture={settingsSwitch}>
    <SectionTitle className="mb-4">{tour ? 'Project' : `Project · ${snapshot.project?.name || 'Loading'}`}</SectionTitle>
    {tour
      ? <Notice tone="tour">Project settings are unavailable during the illustrative tour. Return to the live office to change them.</Notice>
      : <ProjectForms key={snapshot.project?.id} snapshot={snapshot} refresh={refresh} />}
  </Section>;
}

/** Settings drawer: Office preferences, read-only Office configuration, then this project's settings. */
export function SettingsPanel({ snapshot, preferences, osReduced, refresh }: { snapshot: OfficeSnapshot; preferences: OfficePreferencesController; osReduced: boolean; refresh?: () => Promise<void> }) {
  return <>
    <PanelHeader icon={<Settings2 size={26}/>}>Settings</PanelHeader>
    <DrawerTopic title="Office preferences"><Section data-settings-block="office" onChangeCapture={settingsSwitch}><SectionTitle className="mb-4">Office</SectionTitle>
      {preferences.displayed ? <OfficePreferencesForm preferences={preferences.displayed} osReduced={osReduced} pending={preferences.pending} feedback={preferences.feedback} writable={preferences.writable} onChange={patch => void preferences.save(patch)} /> : <LoadingState className={mutedCopy} >Loading Office preferences…</LoadingState>}
    </Section></DrawerTopic>
    <DrawerTopic title="Sound"><SoundSettings controller={preferences}/></DrawerTopic>
    <DrawerTopic title="Office configuration"><Section data-settings-block="configuration"><SectionTitle className="mb-4">Office configuration</SectionTitle><OfficeConfigSection /></Section></DrawerTopic>
    <DrawerTopic title="Project settings" detail={snapshot.mode === 'demo' ? undefined : snapshot.project?.name}>
      <ProjectSettings snapshot={snapshot} refresh={refresh} />
    </DrawerTopic>
  </>;
}
