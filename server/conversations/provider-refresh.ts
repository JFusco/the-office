import { azureInventoryMatchesProject, azureReadMatchesProject, githubFailureMatchesProject, githubInventoryMatchesProject, type HarnessRequest, type ITState, type OfficeProject, type OfficeSnapshot } from '../../src/shared';
import { RETAINED_PER_ACTION } from '../operations/request-retention';

type Failure = NonNullable<ITState['recoveries'][string]['providerFailure']>;

export function providerFailure(state: OfficeSnapshot, provider: OfficeProject['provider']): Failure | undefined {
    const request = provider === 'github' ? state.github?.failureOrigin?.requestId : state.azure.failedRefreshId;
    if (request) return { kind: 'request', id: request };
    const direct = provider === 'github' ? state.github?.directFailure?.id : state.azure.directFailure?.id;
    if (direct) return { kind: 'direct', id: direct };
}

/** Only project refreshes read the work view. Neither an assignment poll nor a health probe can clear it. */
export function providerRefresh(state: OfficeSnapshot, project: OfficeProject, now: Date) {
    const requests = state.coordination?.requests || [];
    const matches = (read: { project: string; repository: string } | undefined) =>
        read?.project === project.id && read.repository === project.repository;
    const matchesBinding = (binding: HarnessRequest['providerRefresh']) =>
        binding?.provider === project.provider && matches(binding);
    const refreshes = requests.filter(r => r.action === 'refresh' && r.lane === 'operations' && !r.key && !r.head &&
        (!r.providerRefresh || matchesBinding(r.providerRefresh)));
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
    const github = project.provider === 'github' ? state.github : undefined;
    const matchingAzureRead = project.provider !== 'azure' ||
        azureReadMatchesProject({ project, azure: state.azure, coordination: state.coordination });
    const matchingInventory = project.provider === 'azure'
        ? azureInventoryMatchesProject({ project, azure: state.azure }) : githubInventoryMatchesProject({ github, project });
    const fresh = freshReceipt(request, receipt) && source?.status === 'idle' && !source.error && source.observedAt === receipt?.observedAt &&
        matchingAzureRead && matchingInventory &&
        (!github?.inventoryOrigin?.requestId || github.inventoryOrigin.requestId === request?.id);
    const direct = github?.directObservation;
    const directStamp = direct && matches(direct) ? Date.parse(direct.observedAt) : NaN;
    const directRead = directStamp <= time && direct?.observedAt === github?.observedAt &&
        github?.status === 'idle' && !github.error && (!request || directStamp > started);
    const matchingFailure = matchingAzureRead && githubFailureMatchesProject({ github, project });
    const failure = matchingFailure && providerFailure(state, project.provider);
    const directFailure = source?.error && failure && failure.kind === 'direct' ? failure.id : undefined;
    const failedRequestId = project.provider === 'github'
        ? github?.failureOrigin?.requestId ?? (github?.failureOrigin || directFailure ? null : undefined)
        : state.azure.failedRefreshId;
    const directError = !!source?.error && matchingFailure && failedRequestId === null;
    const azureFailureAt = project.provider === 'azure' ? state.azure.directFailure?.at : undefined;
    const directFailed = directError && (!azureFailureAt || !request || Date.parse(azureFailureAt) >= started);
    const it = !state.it?.projectId || state.it.projectId === project.id ? state.it : undefined;
    const recovery = it?.recoveries?.['project-progress'];
    const report = (it?.followUps ?? it?.reports.at(-1)?.followUps)?.find(f => f.id === 'project-progress');
    const recoveryIndex = refreshes.findIndex(row => row.id === recovery?.requestId);
    const recoveryRequest = refreshes[recoveryIndex];
    // A standing IT assignment can outlive its completed refresh. A short history or an
    // ID belonging to a different source cannot explain a missing request by retention.
    const savedBinding = recovery?.providerRefresh;
    const sameTarget = !savedBinding || matchesBinding(savedBinding);
    const retained = sameTarget && !recoveryRequest && recovery?.requestId && !requests.some(row => row.id === recovery.requestId)
        ? (savedBinding ? requests.filter(row => row.action === 'refresh') : refreshes).filter(row => row.status === 'completed') : [];
    // Bound recoveries use the global refresh window, including rows for other repositories.
    const first = recoveryRequest ?? retained.at(-RETAINED_PER_ACTION);
    const savedSuccess = recovery?.providerSuccess;
    const recorded = savedSuccess && matches(savedSuccess) && savedSuccess.provider === project.provider &&
        savedSuccess.requestId === recovery.requestId && Date.parse(savedSuccess.observedAt) <= time;
    const verified = sameTarget && first && unique(first) && matchingFailure && (
        directStamp <= time && directStamp > Date.parse(first.requestedAt) ? direct?.observedAt :
        requests.slice(requests.indexOf(first)).reverse().find(row => refreshes.includes(row) &&
            freshReceipt(row, receiptFor(row)))?.observation?.observedAt
    );
    const recoveryOutcome = receiptFor(recoveryRequest)?.outcome;
    const recoveryFailed = recoveryOutcome === 'failed' || recoveryOutcome === 'partial';
    const assignedFailure = recoveryRequest && recoveryFailed &&
        (failedRequestId === recoveryRequest.id || failedRequestId === undefined &&
            recoveryRequest === refreshes.filter(row => row.status !== 'queued').at(-1));
    // A direct failure must be the one this handoff covers. Scheduled retries can continue the same diagnostic.
    const originalDirect = directFailure && recovery?.providerFailure?.kind === 'direct' && recovery.providerFailure.id === directFailure;
    const assigned = sameTarget && !!recovery && recovery.status !== 'resolved' && !!first && unique(first) && matchingFailure &&
        !recorded && !verified && !!source?.error && (assignedFailure || (directError ? originalDirect : recovery.detail === source.error));
    const owner = assigned && (report?.owner === 'Morgan' && recovery.status === 'needs-human' ||
        report?.owner === 'IT' && recovery.status === 'retrying') ? report.owner : undefined;
    const scheduled = owner === 'IT' && recovery && recovery.attempts < 3 && Date.parse(recovery.nextAt) > time ? recovery.nextAt : '';
    const held = project.provider === 'github' && report?.routine && report.owner === 'IT' &&
        Date.parse(report.nextAt || '') > time && Date.parse(it?.checkedAt || '') <= time ? report.nextAt : '';
    const deadline = request?.providerRefresh?.quotaUntil || '';
    const mailboxHold = github && (matchingFailure && github.error || matchingInventory && github.board?.error) && github.mailboxQuotaUntil;
    const quotaUntil = held || (mailboxHold && Date.parse(mailboxHold) > time ? mailboxHold : '') ||
        (outcome === 'deferred' && Date.parse(deadline) > time ? deadline : '');
    const publication = github?.inventoryOrigin?.requestId && refreshes.find(row => row.id === github.inventoryOrigin?.requestId);
    const publicationReceipt = publication ? receiptFor(publication) : undefined;
    const unverifiedInventory = !!publication && !(['fresh', 'partial'].includes(publicationReceipt?.outcome ?? '') &&
        publicationReceipt?.observedAt === github?.observedAt);
    const prior = matchingInventory && receipt?.prior && Date.parse(receipt.prior) <= time ? receipt.prior : '';
    const verifiedPrior = unverifiedInventory ? refreshes.slice(0, refreshes.indexOf(publication)).reverse()
        .find(row => freshReceipt(row, receiptFor(row)))?.observation?.observedAt : undefined;
    return { request, prior, outcome, owner, scheduled, quotaUntil, fresh: !!(fresh || directRead), direct: directRead, directFailure,
        directFailed, unverifiedInventory, verifiedPrior,
        superseded: recovery?.requestId && verified ? { recovery, requestId: recovery.requestId, observedAt: verified } : undefined };
}

/** Keep one proof on the affected assignment after its successful read leaves the request window. */
export function rememberProviderRecoverySuccess(state: OfficeSnapshot, project: OfficeProject, now: Date) {
    if (!state.it?.recoveries?.['project-progress']?.requestId) return;
    const { superseded } = providerRefresh(state, project, now);
    if (superseded) {
        const { recovery, requestId, observedAt } = superseded;
        recovery.providerSuccess = { project: project.id, provider: project.provider, repository: project.repository, requestId, observedAt };
    }
}
