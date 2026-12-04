import { workKey, type DependabotAdoption, type EffectIntent } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { projectGraphql, type Execute } from '../../board/project-graphql';

type LinkEffect = EffectIntent<{ issue: number }> & { receipt: { issue?: number; head?: string; bodySha256?: string } | null };

export const trackerStatusEventFields = `id createdAt previousStatus status wasAutomated
    actor{__typename login ... on Bot{databaseId}}
    project{id number owner{... on User{login} ... on Organization{login}}}`;

export function projectAutomationActor(actor: any): boolean {
    return actor?.__typename === 'Bot' && actor.login === 'github-project-automation' && actor.databaseId === 113052574;
}

const query = `query RelinkedTrackerLane($owner:String!,$name:String!,$issue:Int!){
    repository(owner:$owner,name:$name){issue(number:$issue){url
        timelineItems(last:1,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){nodes{... on ProjectV2ItemStatusChangedEvent{
            ${trackerStatusEventFields}
        }}}
    }}
}`;

/** A subsequent PR description does not change who last moved the tracker. Link repair and admission check the current PR separately. */
export async function relinkedTrackerLane(store: Store, execute: Execute, adoption: DependabotAdoption): Promise<boolean> {
    const board = store.project.githubProject;
    if (!board || adoption.bot !== 'pin-courier' || adoption.status !== 'adopted' ||
        adoption.url !== `https://github.com/${store.project.repository}/pull/${adoption.pr}`) return false;
    const matches = store.state.coordination?.adoptions?.filter(record => record.issue === adoption.issue || record.pr === adoption.pr);
    if (matches?.length !== 1 || matches[0] !== adoption) return false;
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: adoption.id });
    const prefix = `harness:${adoption.id}:pr-body:${adoption.pr}:`;
    const receipts = (store.db.prepare("SELECT body FROM effects WHERE work_key=? AND status='verified'").all(key) as { body: string }[])
        .map(row => JSON.parse(row.body) as LinkEffect)
        .filter(effect => effect.operation === 'github-pr-body' && effect.target === adoption.url && effect.payload?.issue === adoption.issue &&
            effect.receipt?.issue === adoption.issue && /^[a-f0-9]{40}$/.test(effect.receipt.head ?? '') && /^[a-f0-9]{64}$/.test(effect.receipt.bodySha256 ?? '') &&
            effect.id.startsWith(`${prefix}${effect.receipt.head}:body-`) && Date.parse(effect.verifiedAt) >= Date.parse(effect.dispatchedAt));
    if (!receipts.length) return false;
    const [owner, name] = store.project.repository.split('/');
    const issue = (await projectGraphql(store, execute, query, { owner, name, issue: adoption.issue })).repository?.issue;
    const nodes = issue?.timelineItems?.nodes, event = nodes?.[0];
    if (issue?.url !== `https://github.com/${store.project.repository}/issues/${adoption.issue}` || nodes?.length !== 1 ||
        event?.previousStatus !== 'In review' || event.status !== 'In progress' || event.project?.owner?.login !== board.owner || event.project?.number !== board.number ||
        !projectAutomationActor(event.actor)) return false;
    // GitHub timestamps status events to the second. A later bot rewrite can occur long after this transition.
    const at = Date.parse(event.createdAt);
    return receipts.some(effect => at >= Math.floor(Date.parse(effect.dispatchedAt) / 1000) * 1000);
}
