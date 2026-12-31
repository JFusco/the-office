import { useState } from 'react';
import { Button, CheckField, mutedCopy } from '../../ui';
import { SaveFeedback } from '../SaveFeedback';
import { useProjectSetting, type ProjectFormProps } from './useProjectSetting';

export function TimeForm({ snapshot, refresh }: ProjectFormProps) {
  const time = snapshot.coordination?.time, azure = snapshot.project?.provider === 'azure', github = snapshot.project?.provider === 'github';
  const [trackTime, setTrackTime] = useState(time?.enabled ?? true), [publishCost, setPublishCost] = useState(!!time?.cost?.githubField);
  const { save, pending, message, error, disabled } = useProjectSetting({ projectId: snapshot.project?.id || '', demo: snapshot.mode === 'demo', refresh, success: 'Settings saved for this project.' });
  return <form className="grid gap-3" onSubmit={e => { e.preventDefault(); void save('configure-time', { time: { enabled: trackTime, ...(github ? { cost: { githubField: publishCost } } : {}) } }); }}>
    <h4 className="text-13 font-semibold">Local time and estimated cost</h4>
    <CheckField checked={trackTime} disabled={disabled} onChange={e => setTrackTime(e.target.checked)}>Track ticket time in the Office</CheckField>
    {github ? <CheckField checked={publishCost} disabled={disabled} onChange={e => setPublishCost(e.target.checked)}>Update Est. Cost (USD) on this board</CheckField> : null}
    <p className={mutedCopy}>Ticket time stays in the Office. It counts confirmed work from activation, excluding queue waits, CI and overlapping intervals. Individual worker durations remain in session history.</p>
    {azure ? <p className={mutedCopy}>Estimated model cost is tracked in the Office for every run on this project and shown in Telemetry. Syncing it to Jira is not enabled yet.</p> : null}
    {github ? <p className={mutedCopy}>Hours and cost count all model work on a ticket. Est. Cost uses API list prices for runs started inside the tracking window. Unpriced runs leave a subtotal. Requires a Number field named Est. Cost (USD) on the board.</p> : null}
    <Button type="submit" className="justify-self-start" disabled={disabled}>Save time settings</Button><SaveFeedback message={message} error={error} pending={pending} />
  </form>;
}
