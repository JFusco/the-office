import { statusRevisionFrom } from '../delivery/stopped-card/status-revision';
import type { PickupBoardValue } from '../../src/shared';

type Option = { id?: string; name?: string };
type Field = { id?: string; name?: string; options?: Option[] };
type Project = { id?: string; fields: { nodes: Field[]; pageInfo: { hasNextPage: boolean } } };

/** Optional identity proof for actions on a board observation. Older responses still supply display labels. */
export function boardStatusIdentity(project: Project) {
    const fields = project.fields.nodes.filter(field => field?.name === 'Status'), status = fields[0];
    if (!project.id || project.fields.pageInfo.hasNextPage !== false || fields.length !== 1 || !status.id || !status.options?.length ||
        status.options.some(option => !option?.id || !option.name) || new Set(status.options.map(o => o.id)).size !== status.options.length ||
        new Set(status.options.map(o => o.name)).size !== status.options.length) return;
    return { project: project.id, field: status.id, options: status.options };
}

export function issueBoardValue(identity: ReturnType<typeof boardStatusIdentity>, item: { id: string; fieldValues: { nodes: { name?: string; field?: Field }[] } }): PickupBoardValue | undefined {
    if (!identity || !item.id) return;
    try {
        const { option, revision } = statusRevisionFrom({ node: item }, item.id, identity.field);
        const values = item.fieldValues.nodes.filter(value => value?.field?.name === 'Status');
        if (!option || !revision || values.length !== 1 || values[0].field?.id !== identity.field ||
            !identity.options.some(o => o.id === option && o.name === values[0].name)) return;
        return { project: identity.project, field: identity.field, item: item.id, option, revision };
    } catch { return; }
}
