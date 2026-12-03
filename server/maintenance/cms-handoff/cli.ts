import { CMS_COVERAGE_SOURCE } from '../../../src/contracts/cms-source-coverage';
import { cmsHandoffAction, selectedGitHubId } from './selection';

export async function cmsHandoffCommand(base: string, args: string[]) {
    const flags = new Map<string, string>();
    for (let i = 0; i < args.length; i += 2) flags.set(args[i], args[i + 1]);
    const project = flags.get('--project'), run = flags.get('--run'), attempt = flags.get('--attempt');
    if (args.length !== 6 || flags.size !== 3 || project !== CMS_COVERAGE_SOURCE.projectId ||
        !selectedGitHubId(run) || !selectedGitHubId(attempt)) {
        console.error('Usage: pnpm office verify-cms-source-handoff --project cms-field-vocabulary --run RUN --attempt ATTEMPT');
        return 2;
    }
    const url = new URL('/api/commands', base);
    url.searchParams.set('project', project);
    const response = await fetch(url, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: cmsHandoffAction, run, attempt }),
    });
    console.log(JSON.stringify(await response.json(), null, 2));
    return response.ok ? 0 : 1;
}
