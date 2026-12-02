import { cardFieldValuesFrom, IncompleteCardStatusRead, projectGraphql, type Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';

export const statusRevisionFields = `id fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{id updatedAt optionId field{... on ProjectV2SingleSelectField{id}}}} pageInfo{hasNextPage}}`;
const query = `query($item:ID!){node(id:$item){... on ProjectV2Item{${statusRevisionFields}}}}`;

/** A field value's identity and last edit distinguish a later return to the same lane between Office reads. */
export async function statusRevision(store: Store, execute: Execute, item: string, field: string, expected?: { option: string; revision: string }) {
    let data: unknown;
    try { data = await projectGraphql(store, execute, query, { item }); }
    catch (error) { throw new IncompleteCardStatusRead(String(error), { cause: error }); }
    return statusRevisionFrom(data, item, field, expected);
}

/** Retain the sole attributable target value independently of unknown siblings on this page. */
export function observedStatusRevision(data: unknown, item: string, field: string) {
    const { matches, unidentified } = cardFieldValuesFrom(data, item, field);
    const [value] = matches;
    if (!value) return { identified: undefined, unidentified };
    if (matches.length !== 1 || typeof value.optionId !== 'string' || !value.optionId || typeof value.id !== 'string' || !value.id ||
        typeof value.updatedAt !== 'string' || !Number.isFinite(Date.parse(value.updatedAt)))
        throw new IncompleteCardStatusRead('Incomplete issue-card Status revision');
    return { identified: { option: value.optionId, revision: JSON.stringify([value.id, value.updatedAt]) }, unidentified };
}

export function statusRevisionFrom(data: unknown, item: string, field: string, expected?: { option: string; revision: string }) {
    const { identified, unidentified } = observedStatusRevision(data, item, field);
    const conflict = identified && expected && (identified.option !== expected.option || identified.revision !== expected.revision);
    if (unidentified && !conflict) throw new IncompleteCardStatusRead('Incomplete issue-card Status revision');
    return identified ?? { option: undefined, revision: '' };
}
