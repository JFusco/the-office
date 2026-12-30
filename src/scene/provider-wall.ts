import { azureInventoryMatchesProject, azureReadMatchesProject, githubFailureMatchesProject, githubInventoryMatchesProject, type OfficeSnapshot } from '../shared';
import { providerNotice } from '../work/ProviderObservation';

export function providerWall(snapshot: OfficeSnapshot) {
    const github = snapshot.project?.provider === 'github';
    const source = snapshot.github;
    const foreign = github ? !githubInventoryMatchesProject(snapshot) : !azureInventoryMatchesProject(snapshot);
    const error = githubFailureMatchesProject(snapshot) && source?.error;
    const buildCount = foreign ? 0 : github ? source?.runs.length ?? 0 : snapshot.azure.builds.length;
    const prCount = foreign ? 0 : github ? source?.prs.filter(p => p.state === 'open').length ?? 0 : snapshot.azure.prs.length;
    const observation = providerNotice(snapshot)?.observation;
    const status = observation
        ? observation.state === 'working' ? 'Checking saved data' : observation.state === 'queued' ? 'Check queued' :
            observation.state === 'quota' ? 'Waiting for quota' : 'Saved data · stale'
        : github
            ? error ? 'Needs attention' : foreign ? 'No data' : source?.status === 'working' ? 'Checking GitHub' :
                source?.observedAt ? 'Connected' : 'Not connected'
            : azureReadMatchesProject(snapshot) && snapshot.azure.error ? 'Needs attention' : foreign ? 'No data' : snapshot.azure.builds.some(b => b.status !== 'completed') ?
                'Build running' : snapshot.azure.observedAt ? 'Connected' : 'Not connected';
    return { github, buildCount, prCount, status };
}
