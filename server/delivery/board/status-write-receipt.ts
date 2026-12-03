import { projectGraphql, type Execute } from './project-graphql';
import { statusRevision, statusRevisionFields, observedStatusRevision } from '../stopped-card/status-revision';
import type { Store } from '../../store/store';
import type { BoardUpdate } from '../../../src/shared';

export type StatusTarget = Pick<BoardUpdate, 'project' | 'item' | 'field' | 'option'>;
export type StatusWriteReceipt = { mutation: string; item: string; field: string; option: string; revision: string };

const mutation = `mutation($project:ID!,$item:ID!,$field:ID!,$option:String!,$mutation:String!){
    updateProjectV2ItemFieldValue(input:{projectId:$project,itemId:$item,fieldId:$field,clientMutationId:$mutation,value:{singleSelectOptionId:$option}}){
        clientMutationId projectV2Item{${statusRevisionFields}}
    }
}`;

/** Keep the field revision carried by this mutation response before the independent read-back. */
export async function writeStatusWithReceipt(store: Store, execute: Execute, target: StatusTarget, id: string): Promise<StatusWriteReceipt> {
    const { item, field, option } = target;
    const response = (await projectGraphql(store, execute, mutation, { ...target, mutation: id }, false))?.updateProjectV2ItemFieldValue;
    if (response?.clientMutationId !== id) throw new Error('Missing Status mutation identity in the provider response');
    const { identified: value } = observedStatusRevision({ node: response.projectV2Item }, item, field);
    if (!value || value.option !== option || !value.revision) throw new Error('Missing exact Status revision in the mutation response');
    return { mutation: id, item, field, option, revision: value.revision };
}

export function hasStatusWriteReceipt(receipt: unknown, target: StatusTarget, id: string): receipt is StatusWriteReceipt {
    const value = receipt as Partial<StatusWriteReceipt> | null | undefined;
    return value?.mutation === id && value.item === target.item && value.field === target.field && value.option === target.option &&
        typeof value.revision === 'string' && value.revision.length > 0;
}

export async function verifyStatusWrite(store: Store, execute: Execute, target: StatusTarget, receipt: StatusWriteReceipt): Promise<boolean> {
    const current = await statusRevision(store, execute, target.item, target.field, receipt);
    return current.option === target.option && current.revision === receipt.revision;
}
