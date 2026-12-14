import { isDeepStrictEqual } from 'node:util';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { canonicalDigest } from '../github/identity/route-entry';
import { ticketNumber } from '../office/ticket-key';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import { githubGraphql } from './board-number-field';
import { hoursHistory } from './hours-history';

type History = NonNullable<ReturnType<typeof hoursHistory>>;
export type HoursProof = History['target'] & { fieldUpdatedAt: string; fingerprint: string };
export type HoursHold = 'ledger-conflict' | 'board-identity-or-permission' | 'field-changed';

const query = `query HoursEvidence($owner:String!,$number:Int!,$item:ID!){
  viewer{login}
  user(login:$owner){projectV2(number:$number){
    id closed viewerCanUpdate
    fields(first:100){nodes{... on ProjectV2FieldCommon{id name dataType}} pageInfo{hasNextPage}}
  }}
  node(id:$item){... on ProjectV2Item{
    id isArchived project{id}
    content{... on Issue{number repository{nameWithOwner}}}
    fieldValues(first:100){
      nodes{... on ProjectV2ItemFieldNumberValue{number updatedAt field{... on ProjectV2Field{id}}}}
      pageInfo{hasNextPage}
    }
  }}
}`;

/** Use one provider snapshot for the configured board, the pinned card and its exact writable Number field. */
export async function readHoursBoard(store: Store, target: History['target'], execute: typeof command = command):
    Promise<{ value: number; updatedAt: string } | null> {
    const { project } = store, config = project.githubProject;
    if (!config || project.provider !== 'github' || project.id !== target.projectId || project.repository !== target.repository) return null;
    const data = await githubGraphql(store, execute)(query, { owner: config.owner, number: config.number, item: target.itemId });
    const board = data?.user?.projectV2, item = data?.node;
    if (data?.viewer?.login !== OPERATOR_LOGIN || board?.id !== target.boardId || board.closed !== false || board.viewerCanUpdate !== true
        || item?.id !== target.itemId || item.isArchived !== false || item.project?.id !== target.boardId
        || item.content?.number !== ticketNumber(project, target.key) || item.content?.repository?.nameWithOwner !== target.repository
        || board.fields?.pageInfo?.hasNextPage !== false || item.fieldValues?.pageInfo?.hasNextPage !== false) return null;
    const fields = board.fields.nodes, values = item.fieldValues.nodes;
    if (!Array.isArray(fields) || !Array.isArray(values) || fields.some(field => !field?.id || !field.name)
        || values.some(row => !row)) return null;
    const named = fields.filter(field => field.name === 'Time Spent (Hours)');
    const matching = values.filter(row => row.field?.id === target.fieldId);
    if (named.length !== 1 || named[0].dataType !== 'NUMBER' || named[0].id !== target.fieldId || matching.length !== 1) return null;
    const { number, updatedAt } = matching[0];
    if (!Number.isFinite(number) || typeof updatedAt !== 'string' || !Number.isFinite(Date.parse(updatedAt))) return null;
    return { value: number, updatedAt };
}

function bind(history: History, fieldUpdatedAt: string): HoursProof | null {
    // GitHub timestamps have second precision. Require the field update to fit the
    // verified write's 60s command window and unambiguously predate the first miss.
    const updated = Date.parse(fieldUpdatedAt);
    if (history.previousFieldUpdatedAt !== undefined && fieldUpdatedAt !== history.previousFieldUpdatedAt) return null;
    if (!(updated >= Math.floor(history.previousAt / 1000) * 1000 && updated < history.previousAt + 60_000
        && updated + 1000 <= history.firstAt)) return null;
    return { ...history.target, fieldUpdatedAt, fingerprint: canonicalDigest([history.digest, fieldUpdatedAt]) };
}

/** Synchronous final check for the dispatch claim and for committing a verified read-back. */
export function proofStillCurrent(store: Store, proof: HoursProof): boolean {
    const history = hoursHistory(store, proof.entryId);
    return !!history && isDeepStrictEqual(bind(history, proof.fieldUpdatedAt), proof);
}

/** This proposal carries no write authority. A late success or conflicting evidence cannot propose a correction. */
export async function assessHours(store: Store, entryId: string, execute: typeof command = command,
    onHold?: (reason: HoursHold) => void): Promise<HoursProof | null> {
    const hold = (reason: HoursHold) => { onHold?.(reason); return null; };
    const history = hoursHistory(store, entryId);
    if (!history) return hold('ledger-conflict');
    const board = await readHoursBoard(store, history.target, execute);
    if (!board) return hold('board-identity-or-permission');
    const proof = bind(history, board.updatedAt);
    if (!proof || board.value !== proof.previousValue) return hold('field-changed');
    return proofStillCurrent(store, proof) ? proof : hold('ledger-conflict');
}
