import type { HarnessRequest, OfficeProject, OfficeSnapshot } from '../../src/shared';
import { RETAINED_PER_ACTION } from '../operations/request-retention';

/** Only project refreshes read the work view. Neither an assignment poll nor a health probe can clear it. */
export function providerRefresh(state: OfficeSnapshot, project: OfficeProject, now: Date) {
    const requests = state.coordination?.requests || [];
    const refreshes = requests.filter(r => r.action === 'refresh' && r.lane === 'operations' && !r.key && !r.head && (!r.providerRefresh ||
        r.providerRefresh.project === project.id && r.providerRefresh.provider === project.provider &&
        r.providerRefresh.repository === project.repository));
    const request = refreshes.at(-1);
    // A legacy request can still be waiting. Its result alone cannot prove which provider was refreshed.
    const unique = (request: HarnessRequest) => requests.filter(row => row.id === request.id).length === 1;
    const receiptFor = (request: HarnessRequest | undefined) => {
        const saved = request?.observation;
        return request?.providerRefresh && saved?.request === request.id && saved.claim && request.status === 'completed' &&
            unique(request) ? saved : undefined;
    };
    const receipt = receiptFor(request);
    const outcome = receipt?.outcome ?? 'unknown';
    const source = state[project.provider];
    const time = now.getTime();
    const started = Date.parse(request?.requestedAt || '');
    const freshReceipt = (request: HarnessRequest | undefined, receipt: ReturnType<typeof receiptFor>) => {
        const stamp = Date.parse(receipt?.observedAt || '');
        return receipt?.outcome === 'fresh' && stamp >= Date.parse(request?.requestedAt || '') && stamp <= time &&
            (!receipt.prior || stamp > Date.parse(receipt.prior));
    };
    const fresh = freshReceipt(request, receipt) && source?.status === 'idle' && !source.error && source.observedAt === receipt?.observedAt;
    const github = project.provider === 'github' ? state.github : undefined;
    const matches = (read: { project: string; repository: string } | undefined) =>
        read?.project === project.id && read.repository === project.repository;
    const direct = github?.directObservation;
    const directStamp = direct && matches(direct) ? Date.parse(direct.observedAt) : NaN;
    const directRead = directStamp <= time && direct?.observedAt === github?.observedAt &&
        github?.status === 'idle' && !github.error && (!request || directStamp > started);
    const directFailure = github?.error && matches(github.directFailure) ? github.directFailure?.id : undefined;
    const it = !state.it?.projectId || state.it.projectId === project.id ? state.it : undefined;
    const recovery = it?.recoveries?.['project-progress'];
    const report = (it?.followUps ?? it?.reports.at(-1)?.followUps)?.find(f => f.id === 'project-progress');
    const recoveryIndex = refreshes.findIndex(row => row.id === recovery?.requestId);
    const recoveryRequest = refreshes[recoveryIndex];
    // A standing IT assignment can outlive its completed refresh. A short history or an
    // ID belonging to a different source cannot explain a missing request by retention.
    const retained = !recoveryRequest && recovery?.requestId && !requests.some(row => row.id === recovery.requestId)
        ? refreshes.filter(row => row.status === 'completed') : [];
    const first = recoveryRequest ?? retained.at(-RETAINED_PER_ACTION);
    const superseded = first && (directStamp <= time && directStamp > Date.parse(first.requestedAt) ||
        refreshes.slice(recoveryIndex + 1).some(row => freshReceipt(row, receiptFor(row))));
    const assigned = !!recovery && recovery.status !== 'resolved' && !!first && unique(first) &&
        !superseded && !!source?.error && recovery.detail === source.error;
    const owner = assigned && (report?.owner === 'Morgan' && recovery.status === 'needs-human' ||
        report?.owner === 'IT' && recovery.status === 'retrying') ? report.owner : undefined;
    const scheduled = owner === 'IT' && recovery && recovery.attempts < 3 && Date.parse(recovery.nextAt) > time ? recovery.nextAt : '';
    const held = project.provider === 'github' && report?.routine && report.owner === 'IT' &&
        Date.parse(report.nextAt || '') > time && Date.parse(it?.checkedAt || '') <= time ? report.nextAt : '';
    const deadline = request?.providerRefresh?.quotaUntil || '';
    const quotaUntil = held || (outcome === 'deferred' && Date.parse(deadline) > time ? deadline : '');
    const prior = receipt?.prior && Date.parse(receipt.prior) <= time ? receipt.prior : '';
    return { request, prior, outcome, owner, scheduled, quotaUntil, fresh: !!(fresh || directRead), direct: directRead, directFailure };
}
