import { projectGraphql, type Execute } from '../../delivery/board/project-graphql';
import type { Store } from '../../store/store';
import { humanDefaultAssignee } from './human-default-assignee';
import { githubIdentity } from './identity-runtime';

const query = `query($owner:String!,$name:String!,$after:String) {
  repository(owner:$owner,name:$name) { nameWithOwner assignableUsers(first:100,after:$after) {
    nodes { __typename login } pageInfo { hasNextPage endCursor }
  } }
}`;

/** A complete, explicit settings read. It is never called by the poll or snapshot projection. */
export async function assignableUsers(store: Store, execute: Execute, check: () => void) {
    if (store.project.provider !== 'github') throw new Error('Select a GitHub project');
    const repository = store.project.repository, [owner, name] = repository.split('/');
    const bot = githubIdentity(store).config()?.botLogin.toLowerCase();
    const seen = new Set<string>(), logins = new Map<string, string>();
    let after = '';
    do {
        check();
        const data = await projectGraphql(store, execute, query, { owner, name, ...(after ? { after } : {}) });
        const page = data?.repository?.assignableUsers;
        if (data?.repository?.nameWithOwner?.toLowerCase() !== repository.toLowerCase() ||
            !Array.isArray(page?.nodes) || typeof page.pageInfo?.hasNextPage !== 'boolean') throw new Error('Incomplete assignable-user list');
        for (const user of page.nodes) {
            if (!user || typeof user.login !== 'string' || !user.login || typeof user.__typename !== 'string')
                throw new Error('Invalid assignable-user identity');
            const login = user.login.toLowerCase();
            if (user.__typename === 'User' && login !== bot && !login.endsWith('[bot]')) logins.set(login, user.login);
        }
        if (!page.pageInfo.hasNextPage) break;
        after = page.pageInfo.endCursor;
        if (typeof after !== 'string' || !after || seen.has(after)) throw new Error('Assignable-user pagination did not advance');
        seen.add(after);
    } while (true);
    check();
    return { logins: [...logins.values()].sort((a,b) => a.localeCompare(b)), selected: humanDefaultAssignee(store) };
}

export async function saveHumanAssignee(store: Store, execute: Execute, value: unknown, check: () => void) {
    if (typeof value !== 'string' || !value.trim()) throw new Error('Select an assignable human');
    const { logins } = await assignableUsers(store, execute, check);
    const login = logins.find(candidate => candidate.toLowerCase() === value.toLowerCase());
    if (!login || !store.state.coordination) throw new Error('The selected user is unavailable for this project');
    store.transaction(() => {
        store.state.coordination!.humanDefaultAssignee = login;
        store.state.coordination!.listener.nextCheckAt = '';
        store.emit('assignee-configured', `Default human assignee set to ${login}.`, 'pm');
    });
    const saved = store.db.prepare("SELECT json_extract(body,'$.humanDefaultAssignee') AS selected FROM state_parts WHERE key='coordination'").get() as { selected?: string } | undefined;
    if (saved?.selected !== login) throw new Error('Could not verify the saved project assignee');
    return { selected: saved.selected };
}
