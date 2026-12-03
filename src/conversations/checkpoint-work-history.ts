import type { HumanAction, MaintenanceRun, OfficeSnapshot } from '../shared';

const runStatusLabels: Record<MaintenanceRun['status'], string> = {
  queued: 'queued',
  working: 'running',
  completed: 'completed',
  blocked: 'blocked',
  interrupted: 'interrupted',
  reconciled: 'reconciled',
};

export function checkpointWorkHistory(snapshot: Pick<OfficeSnapshot, 'coordination' | 'maintenance'>, action: HumanAction): string | undefined {
  const prefix = 'checkpoint:';
  if (action.status !== 'open' || action.role !== 'pm' || !action.id.startsWith(prefix) || action.ticket || action.url || action.ownerSteps || action.maintenanceReadback || action.nextAction)
    return;
  const checkpointId = action.id.slice(prefix.length);
  if (!checkpointId.trim()) return;
  const checkpoints = snapshot.coordination?.checkpoints.filter(checkpoint => checkpoint.id === checkpointId);
  if (checkpoints?.length !== 1) return;
  const [checkpoint] = checkpoints;
  if ((checkpoint.status !== 'blocked' && checkpoint.status !== 'interrupted') || action.detail !== checkpoint.detail)
    return;

  const unverified = 'Work history is unverified.';
  if (!checkpoint.runId) return `No maintenance run is linked in this record. ${unverified}`;

  const runs = snapshot.maintenance?.runs.filter(run => run.id === checkpoint.runId) ?? [];
  if (runs.length === 1) {
    const [run] = runs;
    if ((!run.checkpointId || run.checkpointId === checkpointId) && Object.hasOwn(runStatusLabels, run.status))
      return `The linked maintenance run is marked ${runStatusLabels[run.status]}. Full work history is unverified.`;
  }
  return `The linked maintenance run is unavailable in this record. ${unverified}`;
}
