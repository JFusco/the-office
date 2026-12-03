import { useEffect, useState } from 'react';
import { officeUrl } from '../../shared';
import { Button, Select, fieldLabel, selectField } from '../../ui';
import { SaveFeedback } from '../SaveFeedback';
import { useProjectSetting, type ProjectFormProps } from './useProjectSetting';

export function HumanAssigneeForm({ snapshot, refresh }: ProjectFormProps) {
  const projectId = snapshot.project?.id || '';
  const [users, setUsers] = useState<string[]>([]), [value, setValue] = useState(''), [readError, setReadError] = useState('');
  const { save, disabled, pending, message, error } = useProjectSetting({ projectId, refresh, demo: snapshot.mode === 'demo', success: 'Default assignee saved.' });
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const res = await fetch(officeUrl('/api/assignable-users', projectId), { signal: controller.signal });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.logins)) throw new Error(data.error || 'Could not read assignable users');
      if (!controller.signal.aborted) { setUsers(data.logins); setValue(data.logins.find((login: string) => login.toLowerCase() === data.selected?.toLowerCase()) ?? data.selected); }
    }
    void load().catch(e => { if (!controller.signal.aborted) setReadError(String(e)); });
    return () => controller.abort();
  }, [projectId]);
  return <form className="grid gap-card-padding" onSubmit={e => { e.preventDefault(); void save('configure-human-assignee', { assignee: value }, result => {
      const selected = (result as { selected?: string } | null)?.selected;
      if (!selected || selected.toLowerCase() !== value.toLowerCase()) return false;
      setUsers(previous => previous.map(login => login.toLowerCase() === selected.toLowerCase() ? selected : login));
      setValue(selected);
      return true;
    }); }}>
    <label className={fieldLabel}>Default human assignee<Select className={selectField} value={value} onChange={e => setValue(e.target.value)} disabled={disabled || !users.length}>
      {!users.includes(value) && <option value={value} disabled>{value ? value + ' (unavailable)' : 'Select a user'}</option>}
      {users.map(login => <option key={login} value={login}>{login}</option>)}
    </Select></label>
    <Button type="submit" className="justify-self-start" disabled={disabled || !users.includes(value)}>Save assignee</Button>
    <SaveFeedback message={readError || message} pending={pending} error={!!readError || error} />
  </form>;
}
