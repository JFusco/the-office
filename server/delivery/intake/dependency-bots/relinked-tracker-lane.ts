import { createHash } from 'node:crypto';
import { workKey, type DependabotAdoption, type EffectIntent } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { projectGraphql, type Execute } from '../../board/project-graphql';

type LinkEffect = EffectIntent<{ issue: number }> & { receipt: { issue?: number; head?: string; bodySha256?: string } | null };

const query = `query RelinkedTrackerLane($owner:String!,$name:String!,$issue:Int!){
    repository(owner:$owner,name:$name){issue(number:$issue){url
        timelineItems(last:1,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]){nodes{... on ProjectV2ItemStatusChangedEvent{
            createdAt previousStatus status actor{__typename login ... on Bot{databaseId}}
            project{number owner{... on User{login} ... on Organization{login}}}
        }}}
    }}
}`;

/** GitHub Projects can move the original tracker to In progress as it processes the Office's restored closing link. */
export async function relinkedTrackerLane(store: Store, execute: Execute, adoption: DependabotAdoption, pull: { head: { sha: string }; body: string; html_url: string }): Promise<boolean> {
    const board = store.project.githubProject;
    if (!board || adoption.bot !== 'pin-courier' || adoption.status !== 'adopted' || pull.html_url !== adoption.url ||
        !/^[a-f0-9]{40}$/.test(pull.head.sha) || typeof pull.body !== 'string') return false;
    const matches = store.state.coordination?.adoptions?.filter(record => record.issue === adoption.issue || record.pr === adoption.pr);
    if (matches?.length !== 1 || matches[0] !== adoption) return false;
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: adoption.id });
    const prefix = `harness:${adoption.id}:pr-body:${adoption.pr}:${pull.head.sha}:body-`;
    const bodySha = createHash('sha256').update(JSON.stringify(pull.body)).digest('hex');
    const receipts = (store.db.prepare("SELECT body FROM effects WHERE work_key=? AND status='verified'").all(key) as { body: string }[])
        .map(row => JSON.parse(row.body) as LinkEffect)
        .filter(effect => effect.id.startsWith(prefix) && effect.operation === 'github-pr-body' && effect.target === adoption.url &&
            effect.payload?.issue === adoption.issue && effect.dispatchedAt && effect.verifiedAt && effect.receipt?.issue === adoption.issue &&
            effect.receipt.head === pull.head.sha && effect.receipt.bodySha256 === bodySha);
    if (!receipts.length) return false;
    const [owner, name] = store.project.repository.split('/');
    const issue = (await projectGraphql(store, execute, query, { owner, name, issue: adoption.issue })).repository?.issue;
    const nodes = issue?.timelineItems?.nodes, event = nodes?.[0];
    if (issue?.url !== `https://github.com/${store.project.repository}/issues/${adoption.issue}` || nodes?.length !== 1 ||
        event?.previousStatus !== 'In review' || event.status !== 'In progress' || event.project?.owner?.login !== board.owner || event.project?.number !== board.number ||
        event.actor?.__typename !== 'Bot' || event.actor.login !== 'github-project-automation' || event.actor.databaseId !== 113052574) return false;
    // GitHub records timeline events to the second. Compare them to the dispatch and read-back for the exact body revision.
    const at = Date.parse(event.createdAt);
    return receipts.some(effect => at >= Math.floor(Date.parse(effect.dispatchedAt) / 1000) * 1000 && at <= Date.parse(effect.verifiedAt));
}
