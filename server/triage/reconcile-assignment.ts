import { isDeepStrictEqual } from 'node:util';
import { issueAssignees } from '../github/identity/issue-assignees';
import { reconcileGitHubWrite } from '../github/identity/write-boundary';
import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import type { EffectIntent } from '../../src/shared';

/** An attempted assignment retains its original target and authorizing human across settings changes. */
export async function reconcileTriageAssignments(store: Store, execute: Execute) {
    const effects = store.db.prepare(`SELECT body FROM effects WHERE status IN ('prepared','dispatching','uncertain')
        AND id GLOB 'assign-unowned:*:backlog-promotion:*:triage:*'
        AND json_extract(body,'$.operation')='github-issue-assign'
        AND json_extract(body,'$.work.projectId')=?`).all(store.project.id) as { body: string }[];
    for (const { body } of effects) {
        const effect = JSON.parse(body) as EffectIntent<{ assignees: string[] }>;
        const url = `https://github.com/${store.project.repository}/issues/${effect.work.id}`;
        if (effect.target !== url || effect.work.kind !== 'issue' || !/^[1-9][0-9]*$/.test(effect.work.id) ||
            !effect.id.startsWith(`assign-unowned:${store.project.repository}:${effect.work.id}:backlog-promotion:`)) continue;
        if (effect.status === 'prepared' && !effect.dispatchedAt) {
            const identity = /:triage:([1-9][0-9]*):[a-f0-9]{64}(?::retry-[1-9][0-9]*){0,2}$/.exec(effect.id);
            const settings = store.state.coordination?.triage;
            if (identity && settings && Number(identity[1]) < settings.generation) store.transaction(() => {
                if (!isDeepStrictEqual(store.getEffect(effect.id), effect)) return;
                store.updateEffect(effect.id, 'prepared', current => {
                    current.status = 'rejected';
                    current.error = 'The original triage selection changed before assignment dispatch';
                });
            });
            continue;
        }
        if (!effect.dispatchedAt) continue;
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
