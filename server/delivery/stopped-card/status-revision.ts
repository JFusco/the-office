import { cardStatusFrom, projectGraphql, type Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';

const query = `query($item:ID!){node(id:$item){... on ProjectV2Item{id fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{id updatedAt optionId field{... on ProjectV2SingleSelectField{id}}}} pageInfo{hasNextPage}}}}}`;

/** A field value's identity and last edit distinguish a later return to the same lane between Office reads. */
export async function statusRevision(store: Store, execute: Execute, item: string, field: string) {
    const data = await projectGraphql(store, execute, query, { item });
    const option = cardStatusFrom(data, item, field);
    if (!option) return { option, revision: '' };
    const matches = data.node.fieldValues.nodes.filter((value: { field?: { id: string } }) => value?.field?.id === field);
    const [value] = matches;
    if (matches.length !== 1 || typeof value.id !== 'string' || !value.id || !Number.isFinite(Date.parse(value.updatedAt)))
        throw new Error('Incomplete issue-card Status revision');
    return { option, revision: JSON.stringify([value.id, value.updatedAt]) };
}
