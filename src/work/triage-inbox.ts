import type { OfficeSnapshot } from '../shared';

export function triageInbox(snapshot: OfficeSnapshot) {
  const coordination = snapshot.coordination;
  const settings = coordination?.triage;
  if (!settings) return;
  const jobs = new Map(coordination.jobs
    ?.filter(job => !['cancelled', 'completed'].includes(job.status))
    .map(job => [job.key, job]));
  const requests = new Map(snapshot.deliveryQueue
    ?.filter(request => ['queued', 'working'].includes(request.status))
    .map(request => [request.key, request]));
  const owned = new Set(snapshot.tickets.filter(ticket => ticket.pilot && ticket.stage !== 'complete')
    .map(ticket => ticket.key));
  const delivery = new Map<string, string>();
  const waiting = new Map<string, string>();

  for (const issue of coordination.listener.assigned) {
    const job = jobs.get(issue.key);
    const request = requests.get(issue.key);
    if (job || request || owned.has(issue.key)) {
      const triaged = (job?.status === 'queued' && job.triageEffect) || (request?.status === 'queued' && request.triage);
      delivery.set(issue.key, triaged ? 'Admitted by automatic triage. Delivery is queued.' : 'Already with the Office.');
      continue;
    }
    if (coordination.triageUnavailable) waiting.set(issue.key, coordination.triageUnavailable);
    else if (!settings.enabled) waiting.set(issue.key, 'Automatic triage is off.');
    else if (snapshot.project?.provider === 'github') {
      if (issue.pickupStatus === 'Ready' && issue.observedBacklogPromotion)
        waiting.set(issue.key, 'Verified in Ready. Waiting for admission checks.');
      else waiting.set(issue.key, issue.pickupStatus === 'Backlog'
        ? 'Waiting for the Office to verify the Backlog entry.'
        : 'Automatic triage requires a verified Backlog entry.');
    } else if (issue.assignee !== settings.assignee) waiting.set(issue.key, 'Waiting for the selected Jira assignee.');
    else if (issue.status !== 'To Do') waiting.set(issue.key, 'Waiting for Jira status To Do.');
    else waiting.set(issue.key, 'Waiting for the Office to verify Jira eligibility.');
  }
  return { delivery, waiting };
}
