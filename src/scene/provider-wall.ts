import { githubFailureMatchesProject, type OfficeSnapshot } from '../shared';
import { providerNotice } from '../work/ProviderObservation';

export function providerWall(snapshot: OfficeSnapshot) {
    const github = snapshot.project?.provider === 'github';
    const source = snapshot.github;
    const direct = source?.directObservation;
    const foreign = github && (!githubFailureMatchesProject(snapshot) || direct &&
        (direct.project !== snapshot.project?.id || direct.repository !== snapshot.project?.repository));
    const buildCount = github ? (foreign ? 0 : source?.runs.length ?? 0) : snapshot.azure.builds.length;
    const prCount = github ? (foreign ? 0 : source?.prs.filter(p => p.state === 'open').length ?? 0) : snapshot.azure.prs.length;
    const observation = providerNotice(snapshot)?.observation;
    const status = observation
        ? observation.state === 'working' ? 'Checking saved data' : observation.state === 'queued' ? 'Check queued' :
            observation.state === 'quota' ? 'Waiting for quota' : 'Saved data · stale'
        : github
            ? foreign ? 'No data' : source?.error ? 'Needs attention' : source?.status === 'working' ? 'Checking GitHub' :
                source?.observedAt ? 'Connected' : 'Not connected'
            : snapshot.azure.error ? 'Needs attention' : snapshot.azure.builds.some(b => b.status !== 'completed') ?
                'Build running' : snapshot.azure.observedAt ? 'Connected' : 'Not connected';
    return { github, buildCount, prCount, status };
}
