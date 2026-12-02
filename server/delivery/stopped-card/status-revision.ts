import { cardStatusFrom, IncompleteCardStatusRead, projectGraphql, type Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';

export const statusRevisionFields = `id fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{id updatedAt optionId field{... on ProjectV2SingleSelectField{id}}}} pageInfo{hasNextPage}}`;
const query = `query($item:ID!){node(id:$item){... on ProjectV2Item{${statusRevisionFields}}}}`;

/** A field value's identity and last edit distinguish a later return to the same lane between Office reads. */
export async function statusRevision(store: Store, execute: Execute, item: string, field: string) {
    let data: unknown;
    try { data = await projectGraphql(store, execute, query, { item }); }
    catch (error) { throw new IncompleteCardStatusRead(String(error), { cause: error }); }
    return statusRevisionFrom(data, item, field);
}

export function statusRevisionFrom(data: unknown, item: string, field: string) {
    const option = cardStatusFrom(data, item, field);
    const { node } = data as { node: { fieldValues: { nodes: { id: string; updatedAt: string; field?: { id: string } }[] } } };
    const values = node.fieldValues.nodes;
    // A non-single-select value can be {} under this query. A missing node cannot identify its field.
    if (values.some(value => value === null || typeof value !== 'object' || Array.isArray(value)))
        throw new IncompleteCardStatusRead('Incomplete issue-card Status revision');
    const matches = values.filter(value => value.field?.id === field);
    if (!matches.length) return { option, revision: '' };
    const [value] = matches;
    if (matches.length !== 1 || typeof option !== 'string' || !option || typeof value.id !== 'string' || !value.id || !Number.isFinite(Date.parse(value.updatedAt)))
        throw new IncompleteCardStatusRead('Incomplete issue-card Status revision');
    return { option, revision: JSON.stringify([value.id, value.updatedAt]) };
}
