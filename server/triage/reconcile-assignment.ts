import { issueAssignees } from '../github/identity/issue-assignees';
import { reconcileGitHubWrite } from '../github/identity/write-boundary';
import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import type { EffectIntent } from '../../src/shared';

/** An attempted assignment retains its original target and authorizing human across settings changes. */
export async function reconcileTriageAssignments(store: Store, execute: Execute) {
    const effects = store.db.prepare(`SELECT body FROM effects WHERE status IN ('dispatching','uncertain')
        AND id GLOB 'assign-unowned:*:backlog-promotion:*:triage:*'
        AND json_extract(body,'$.operation')='github-issue-assign'
        AND json_extract(body,'$.work.projectId')=?`).all(store.project.id) as { body: string }[];
    for (const { body } of effects) {
        const effect = JSON.parse(body) as EffectIntent<{ assignees: string[] }>;
        const url = `https://github.com/${store.project.repository}/issues/${effect.work.id}`;
        if (!effect.dispatchedAt || effect.target !== url || !/^[1-9][0-9]*$/.test(effect.work.id)) continue;
        await reconcileGitHubWrite(store, effect.id, async saved => {
            const path = `repos/${store.project.repository}/issues/${effect.work.id}`;
            const issue = JSON.parse(await execute('gh', ['api', path], { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
            const owners = issueAssignees(issue?.assignees), selected = effect.payload.assignees[0];
            return { verified: !!selected && issue.html_url === url && String(issue.number) === effect.work.id && !issue.pull_request &&
                !!owners?.some(owner => owner.toLowerCase() === selected.toLowerCase()), receipt: { assignees: owners },
                requireUnchangedIntent: saved.dispatchedAt === effect.dispatchedAt };
        }).catch(() => false);
    }
}
