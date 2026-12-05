import { projectOwnerQuery } from '../../triage/github-cutoff';
import { command } from '../../workers/process';
import type { Store } from '../../store/store';

export type Execute = typeof command;

export async function projectGraphql(store: Store, execute: Execute, query: string, variables: Record<string, string | number | string[]>, readOnly = true): Promise<any> {
    const result = JSON.parse(await execute('gh', ['api', 'graphql', '--input', '-'], { input: JSON.stringify({ query, variables }), cwd: store.project.repo, timeout: 60000, readOnly }));
    if (result.errors?.length)
        throw new Error(result.errors.map((e: any) => e.message).join('; '));
    return result.data;
}

export interface StatusField { projectId: string; fieldId: string; options: { id: string; name: string }[] }

export async function statusField(store: Store, execute: Execute): Promise<StatusField> {
    const config = store.project.githubProject!;
    const data = await projectGraphql(store, execute, `query($owner:String!,$number:Int!){${projectOwnerQuery(config.url, '$owner')}{projectV2(number:$number){id fields(first:100){nodes{... on ProjectV2SingleSelectField{id name options{id name}}} pageInfo{hasNextPage}}}}}`, { owner: config.owner, number: config.number });
    const project = data?.user?.projectV2, page = project?.fields;
    const fields = Array.isArray(page?.nodes) ? page.nodes.filter((f: any) => f?.name === 'Status') : [];
    if (!project?.id || page?.pageInfo?.hasNextPage !== false || fields.length !== 1)
        throw new Error('Project Status metadata is incomplete');
    return { projectId: project.id, fieldId: fields[0].id, options: fields[0].options };
}

export interface ProjectCard { id: string; kind: 'Issue' | 'PullRequest'; number: number }

/** Complete pagination; only cards for this repository's issue and PR numbers are returned. */
export async function projectCards(store: Store, execute: Execute, projectId: string, wanted: { kind: ProjectCard['kind']; number: number }[]): Promise<ProjectCard[]> {
    const found: ProjectCard[] = [], seen = new Set<string>();
    let after = '';
    do {
        const page = (await projectGraphql(store, execute, `query($project:ID!,$after:String){node(id:$project){... on ProjectV2{items(first:100,after:$after){nodes{id content{__typename ... on Issue{number repository{nameWithOwner}} ... on PullRequest{number repository{nameWithOwner}}}} pageInfo{hasNextPage endCursor}}}}}`, { project: projectId, ...(after ? { after } : {}) })).node?.items;
        if (!Array.isArray(page?.nodes) || typeof page.pageInfo?.hasNextPage !== 'boolean')
            throw new Error('Project items are unavailable or incomplete');
        for (const item of page.nodes) {
            const content = item.content;
            if (content?.repository?.nameWithOwner !== store.project.repository) continue;
            if (wanted.some(w => w.kind === content.__typename && w.number === content.number))
                found.push({ id: item.id, kind: content.__typename, number: content.number });
        }
        if (page.pageInfo.hasNextPage && (typeof page.pageInfo.endCursor !== 'string' || !page.pageInfo.endCursor || seen.has(page.pageInfo.endCursor)))
            throw new Error('Project item pagination did not advance');
        after = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : '';
        seen.add(after);
    } while (after);
    return found;
}

/** The fixed read of one card's single-select values; a draft's recorded card read uses it unchanged (`card-read.ts`). */
export const CARD_STATUS_QUERY = `query($item:ID!){node(id:$item){... on ProjectV2Item{id fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{optionId field{... on ProjectV2SingleSelectField{id}}}} pageInfo{hasNextPage}}}}}`;

export class IncompleteCardStatusRead extends Error {}

type SelectedFieldValue = { id?: string; updatedAt?: string; optionId?: string };

/** Only the single-select union member populates this fragment. An empty object identifies a different value type. */
export function cardFieldValuesFrom(data: any, item: string, field: string) {
    const page = data?.node?.fieldValues;
    if (data?.node?.id && data.node.id !== item) throw new Error('Board status read-back coverage is incomplete');
    if (data?.node?.id !== item || page?.pageInfo?.hasNextPage !== false || !Array.isArray(page.nodes))
        throw new IncompleteCardStatusRead('Board status read-back coverage is incomplete');
    const matches: SelectedFieldValue[] = [];
    let unidentified = false;
    for (const value of page.nodes) {
        if (value && typeof value === 'object' && !Array.isArray(value) && !Object.keys(value).length) continue;
        const fieldId = value?.field?.id;
        if (typeof fieldId !== 'string' || !fieldId.trim()) unidentified = true;
        else if (fieldId === field) matches.push(value);
    }
    return { matches, unidentified };
}

/** Historical option-only reads select the first identified value without requiring a revision. */
export function cardStatusFrom(data: any, item: string, field: string): string | undefined {
    return cardFieldValuesFrom(data, item, field).matches[0]?.optionId;
}

export async function cardStatus(store: Store, execute: Execute, item: string, field: string): Promise<string | undefined> {
    return cardStatusFrom(await projectGraphql(store, execute, CARD_STATUS_QUERY, { item }), item, field);
}

/** Confirm all bound cards in the same provider observation before publishing a decision. */
export async function cardsAtStatus(store: Store, execute: Execute, items: string[], field: string, option: string) {
    const data = await projectGraphql(store, execute, `query($items:[ID!]!){nodes(ids:$items){... on ProjectV2Item{
        id fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{optionId field{... on ProjectV2SingleSelectField{id}}}} pageInfo{hasNextPage}}
    }}}`, { items });
    return Array.isArray(data?.nodes) && data.nodes.length === items.length &&
        items.every((item, index) => cardStatusFrom({ node: data.nodes[index] }, item, field) === option);
}

export async function setCardStatus(store: Store, execute: Execute, projectId: string, item: string, field: string, option: string): Promise<void> {
    await projectGraphql(store, execute, `mutation($project:ID!,$item:ID!,$field:ID!,$option:String!){updateProjectV2ItemFieldValue(input:{projectId:$project,itemId:$item,fieldId:$field,value:{singleSelectOptionId:$option}}){projectV2Item{id}}}`, { project: projectId, item, field, option }, false);
}
