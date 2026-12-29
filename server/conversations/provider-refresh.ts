import type { OfficeProject, OfficeSnapshot } from '../../src/shared';

/** Only project refreshes read the work view. Neither an assignment poll nor a health probe can clear it. */
export function providerRefresh(state: OfficeSnapshot, project: OfficeProject, now: Date) {
    const requests = state.coordination?.requests || [];
    const request = requests.filter(r => r.action === 'refresh' && r.lane === 'operations' && !r.key && !r.head && (!r.providerRefresh ||
        r.providerRefresh.project === project.id && r.providerRefresh.provider === project.provider &&
        r.providerRefresh.repository === project.repository)).at(-1);
    const saved = request?.observation;
    // A legacy request can still be waiting. Its result alone cannot prove which provider was refreshed.
    const receipt = request?.providerRefresh && saved?.request === request.id && saved.claim && request.status === 'completed' &&
        requests.filter(r => r.id === request.id).length === 1 ? saved : undefined;
    const outcome = receipt?.outcome ?? 'unknown';
    const source = state[project.provider];
    const time = now.getTime();
    const stamp = Date.parse(receipt?.observedAt || '');
    const started = Date.parse(request?.requestedAt || '');
    const fresh = outcome === 'fresh' && source?.status === 'idle' && !source.error &&
        source.observedAt === receipt?.observedAt && stamp >= started && stamp <= time &&
        (!receipt?.prior || stamp > Date.parse(receipt.prior));
    const direct = state.github?.directObservation;
    const directRead = project.provider === 'github' && direct && direct.project === project.id &&
        direct.repository === project.repository && direct.observedAt === source?.observedAt &&
        source.status === 'idle' && !source.error && Date.parse(direct.observedAt) <= time &&
        (!request || Date.parse(direct.observedAt) > started);
    const it = !state.it?.projectId || state.it.projectId === project.id ? state.it : undefined;
    const recovery = it?.recoveries?.['project-progress'];
    const report = (it?.followUps ?? it?.reports.at(-1)?.followUps)?.find(f => f.id === 'project-progress');
    const assigned = !!recovery && recovery.status !== 'resolved' && recovery.requestId === request?.id &&
        !!request && !!source?.error && recovery.detail === source.error;
    const owner = assigned && (report?.owner === 'Morgan' && recovery.status === 'needs-human' ||
        report?.owner === 'IT' && recovery.status === 'retrying') ? report.owner : undefined;
    const scheduled = owner === 'IT' && recovery && recovery.attempts < 3 && Date.parse(recovery.nextAt) > time ? recovery.nextAt : '';
    const held = project.provider === 'github' && report?.routine && report.owner === 'IT' &&
        Date.parse(report.nextAt || '') > time && Date.parse(it?.checkedAt || '') <= time ? report.nextAt : '';
    const quotaUntil = held || (outcome === 'deferred' && Date.parse(request?.providerRefresh?.quotaUntil || '') > time
        ? request?.providerRefresh?.quotaUntil : '');
    const prior = receipt?.prior && Date.parse(receipt.prior) <= time ? receipt.prior : '';
    return { request, prior, outcome, owner, scheduled, quotaUntil, fresh: !!(fresh || directRead), direct: !!directRead };
}
