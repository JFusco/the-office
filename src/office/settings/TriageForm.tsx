import { useEffect, useState } from 'react';
import { officeUrl } from '../../shared';
import { Button, CheckField, Select, fieldLabel, inputField, mutedCopy } from '../../ui';
import { SaveFeedback } from '../SaveFeedback';
import { useProjectSetting, type ProjectFormProps } from './useProjectSetting';

type User = { value: string; label: string };

export function TriageForm({ snapshot, refresh }: ProjectFormProps) {
  const projectId = snapshot.project?.id || '';
  const settings = snapshot.coordination?.triage;
  const unavailable = snapshot.coordination?.triageUnavailable;
  const [enabled, setEnabled] = useState(settings?.enabled ?? false);
  const [assignee, setAssignee] = useState(settings?.assignee ?? '');
  const [users, setUsers] = useState<User[]>([]);
  const [readError, setReadError] = useState('');
  const { save, disabled, pending, message, error } = useProjectSetting({
    projectId, refresh, demo: snapshot.mode === 'demo', success: 'Triage settings saved.',
  });
  useEffect(() => {
    if (!settings || unavailable) return;
    const controller = new AbortController();
    async function load() {
      const response = await fetch(officeUrl('/api/assignable-users', projectId), { signal: controller.signal });
      const data = await response.json();
      if (!response.ok || !Array.isArray(data.users)) throw new Error(data.error || 'Could not read assignable users');
      if (controller.signal.aborted) return;
      setUsers(data.users);
      setAssignee(data.selected);
    }
    void load().catch(cause => { if (!controller.signal.aborted) setReadError(String(cause)); });
    return () => controller.abort();
  }, [projectId, Boolean(settings), unavailable]);
  if (unavailable) return <p className={mutedCopy}>{unavailable}</p>;
  if (!settings) return <p className={mutedCopy}>Automatic triage needs a configured GitHub board or Jira intake binding.</p>;
  const available = users.some(user => user.value === assignee);
  return <form className="grid gap-3" onSubmit={event => {
    event.preventDefault();
    void save('configure-triage', { triage: enabled ? { enabled, assignee } : { enabled } });
  }}>
    <CheckField checked={enabled} disabled={disabled} onChange={event => setEnabled(event.target.checked)}>Automatic triage</CheckField>
    <label className={fieldLabel}>Assignee<Select className={inputField} value={assignee} disabled={disabled || !users.length}
      onChange={event => setAssignee(event.target.value)}>
      {!available && <option value={assignee} disabled>{assignee || 'Select an assignee'}</option>}
      {users.map(user => <option key={user.value} value={user.value}>{user.label}</option>)}
    </Select></label>
    <p className={mutedCopy}>{snapshot.project?.provider === 'github'
      ? 'When an issue enters Backlog, triage adds the assignee and moves it to Ready.'
      : 'Tickets assigned to this person in To Do are queued for delivery.'}</p>
    <Button type="submit" className="justify-self-start" disabled={disabled || enabled && !available}>Save triage settings</Button>
    <SaveFeedback message={message || readError} error={error || !!readError && !message} pending={pending} />
  </form>;
}
