import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import { responseBody } from '../github/graphql-answer';

export function projectOwnerQuery(url: string, loginVariable: string) {
    return new URL(url).pathname.startsWith('/orgs/')
        ? `user:organization(login:${loginVariable})`
        : `user(login:${loginVariable})`;
}

/** A provider timestamp acquired before the paginated scan and retained across failed scans. */
export async function readBacklogCutoff(store: Store, execute: Execute) {
    const config = store.project.githubProject!;
    const query = `query($owner:String!,$number:Int!){${projectOwnerQuery(config.url, '$owner')}{login projectV2(number:$number){id number url}}}`;
    const raw = await execute('gh', ['api', 'graphql', '--input', '-', '--include'], {
        cwd: store.project.repo, timeout: 60000, readOnly: true,
        input: JSON.stringify({ query, variables: { owner: config.owner, number: config.number } }),
    });
    const headers = raw.split(/\r?\n\r?\n/, 1)[0];
    const time = Date.parse(/^date: (.+)\r?$/im.exec(headers)?.[1] || '');
    const result = JSON.parse(responseBody(raw, true)), owner = result.data?.user, board = owner?.projectV2;
    if (result.errors?.length || !Number.isFinite(time) || owner?.login?.toLowerCase() !== config.owner.toLowerCase() ||
        !board?.id || board.url !== config.url || board.number !== config.number)
        throw new Error('GitHub triage could not establish the configured board time boundary');
    return { project: board.id as string, time: new Date(time).toISOString() };
}
