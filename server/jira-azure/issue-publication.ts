import { twgConnection } from './twg-connection';
import { ownTicket } from '../office/ticket-key';
import { jiraRecord } from './jira-record';
import { intakeJql, intakeLocation } from './intake-scope';
import { descriptionPreimage, publicationDescription } from './publication-description';
import { FeatureError } from '../features/progression/failure';
import { z } from 'zod';
import type { FeatureManifest, FeatureManifestItem, FeatureOperation } from '../../src/contracts/features';
import type { EffectIntent } from '../../src/shared';
import type { Store } from '../store/store';
import { jiraBinding } from '../office/project-bindings';
import { command } from '../workers/process';
import { unpack } from '../jira-azure/jira-operations';
import type { FeaturePublisher, PublicationReceipt } from '../features/publication';

/** A create/update payload, whose space is this project's Jira key. */
const contentSchema = (space: string) => z.object({ space: z.literal(space), type: z.string().min(1), summary: z.string().min(1), description: z.string().min(1), labels: z.array(z.string().regex(/^[a-zA-Z0-9_-]+$/)) }).strict();
const Assignment = z.object({ assignee: z.string().min(1) }).strict();
const coverageNode = z.object({ type: z.string().min(1), text: z.string().optional(), content: z.array(z.unknown()).optional() });
function readableCoverageNode(input: unknown): boolean {
    const node = coverageNode.safeParse(input);
    if (!node.success) return false;
    return node.data.type === 'text' ? typeof node.data.text === 'string' && node.data.content === undefined
        : (node.data.content ?? []).every(readableCoverageNode);
}
const coverageFields = z.object({
    summary: z.string().trim().min(1),
    description: z.union([z.string(), z.object({ type: z.literal('doc'), version: z.literal(1), content: z.array(z.unknown()).refine(nodes => nodes.every(readableCoverageNode)) })]).nullable(),
});
const Transition = z.object({ id: z.string().min(1), status: z.string().min(1) }).strict();
export const jiraText = (value: any): string => typeof value === 'string' ? value : value?.type === 'text' ? value.text : value?.type === 'hardBreak' ? '\n' : Array.isArray(value?.content) ? value.content.map(jiraText).join(value.type === 'doc' ? '\n' : '') : '';
export class JiraIssuePublisher implements FeaturePublisher {
    constructor(private store: Store, private provenance: { id: string; sourceTicket?: string; marker(itemId: string): string }, private execute: typeof command = command) {}
    private get projectKey() { return jiraBinding(this.store.project).projectKey; }
    private get selectedAssignee() { return this.store.state.coordination?.triage?.assignee ?? jiraBinding(this.store.project).account; }
    private get Content() { return contentSchema(this.projectKey); }
    private keyOf(key: string) { if (!ownTicket(this.store.project, key)) throw new Error(`Invalid ${this.projectKey} ticket identity`); return key; }
    private async call(args: string[], readOnly = true) { return unpack(await this.execute('twg', ['jira', ...args, ...twgConnection(jiraBinding(this.store.project)), '-o', 'json', '--output-summary', 'none'], { readOnly, timeout: 60000 })); }
    private async issue(key: string) { const raw = await this.call(['workitem', 'get', this.keyOf(key)]); return jiraRecord(raw, key); }
    private receipt(raw: any): PublicationReceipt { return { key: this.keyOf(raw.key), url: raw.url || jiraBinding(this.store.project).site + '/browse/' + raw.key }; }
    private content(raw: any) { const fields = raw.fields || raw; return { summary: fields.summary, description: descriptionPreimage(fields.description, jiraText), labels: [...(fields.labels || [])].sort() }; }
    private async boardFilter() {
        const raw = await this.call(['board', 'scope', 'query', '--id', String(jiraBinding(this.store.project).board), '--project', this.projectKey]);
        const board = raw.boards?.[0] || raw.board || raw;
        const id = board.filter?.id || board.configuration?.filter?.id;
        if (!id || !/^\d+$/.test(String(id))) throw new Error('Board filter metadata is unavailable; approval requires verified membership rules');
        return String(id);
    }
    private membershipJql(assignee = this.selectedAssignee) { return intakeJql(jiraBinding(this.store.project), () => this.boardFilter(), assignee); }
    private async query(jql: string) {
        const data = await this.call(['workitem', 'query', '--jql', jql, '--first', '100', '--fields', 'summary,description,labels,assignee,status']);
        if (!Array.isArray(data.issues)) throw new Error('Jira query coverage is unavailable');
        if (data.pageInfo?.hasNextPage || data.hasNextPage || data.total > data.issues.length || data.issues.length >= 100) throw new Error('Jira query is incomplete; narrow the reconciliation');
        return data.issues;
    }
    private async types() {
        const values = await this.call(['workitem', 'types', 'query', '--project', this.projectKey, '--level', '0']);
        if (!Array.isArray(values) || !values.length) throw new Error(`${this.projectKey} issue type metadata is unavailable`);
        return values.filter(t => t.hierarchyLevel === 0 && t.subtask === false);
    }
    private async metadata(type: string) {
        if (!(await this.types()).some(t => t.name === type)) throw new FeatureError('unsupported', `${this.projectKey} issue type is not a verified base issue type`);
        const metadata = await this.call(['workitem', 'field', 'create-metadata', '--space', this.projectKey, '--type', type]);
        if (!Array.isArray(metadata.fields)) throw new Error(`${this.projectKey} required-field metadata is unavailable`);
        const missing = metadata.fields.filter((field: any) => field.required && !['summary', 'description', 'project', 'issuetype', 'labels'].includes(field.id));
        if (missing.length) throw new FeatureError('unsupported', `Unsupported required ${this.projectKey} fields: ` + missing.map((field: any) => field.id + ' (' + field.name + ')').join(', '));
        return metadata;
    }
    async closed(key: string): Promise<boolean> { const issue = await this.issue(key); return issue.key === key && (issue.fields || issue).status?.statusCategory?.key === 'done'; }
    async openItems(): Promise<{ key: string; text: string; url: string }[]> {
        return (await this.query(`project = ${this.projectKey} AND statusCategory != Done`)).map((issue: any) => {
            const fields = issue?.fields ?? issue;
            const coverage = coverageFields.safeParse(fields);
            if (!coverage.success) throw Error('Jira inventory is incomplete. Wait for a fresh read.');
            const { summary, description } = coverage.data;
            const text = [summary, jiraText(description), ...(fields.labels || [])].join('\n');
            return { key: issue.key, text, url: this.receipt(issue).url };
        });
    }
    async context() {
        const types = await this.types(), preferred = types.find(t => t.name === 'Build Task') || types[0];
        if (!preferred) throw new FeatureError('unsupported', `No supported ${this.projectKey} base issue type`);
        const metadata = await this.metadata(preferred.name);
        const scope = await this.membershipJql(), existing = this.provenance.sourceTicket ? await this.issue(this.provenance.sourceTicket) : null;
        return JSON.stringify({ provider: 'azure', destination: this.store.project.repository, featureId: this.provenance.id, assignee: this.selectedAssignee, intake: intakeLocation(jiraBinding(this.store.project)), membershipJql: scope, types, recommendedType: preferred.name, metadata, existing,
            contract: 'Manifest items use stable id,title,key(empty for create),action,predecessor,criteria,operations. create/update payload is {space:"' + this.projectKey + '",type:verified issue type name,summary,description,labels:[]}; include the displayed provenance line office-feature-FEATURE_ID-item-ITEM_ID in description and that exact marker as a label. update.expected is observed {summary,description,labels}, retaining the complete raw ADF description for rich documents. An update appends the approved description text to that rich document while preserving its existing nodes. For plain descriptions it replaces the text. assign payload is {assignee:verified Office account}. transition payload {id,status} may only use discovered transitions, with expected {status:observed source status}. Do not invent workflow IDs or required metadata. New tickets retain initial status; their default assignment is guarded until identity is mapped. Every operation has id,kind,payload,expected.' });
    }
    async validate(manifest: FeatureManifest) {
        if (manifest.provider !== 'azure' || manifest.destination !== this.store.project.repository) throw new FeatureError('invalid-content', `Wrong ${this.projectKey} publication destination`);
        await this.membershipJql();
        for (const item of manifest.items) {
            const content = item.operations.find(o => ['create', 'update'].includes(o.kind)), marker = this.provenance.marker(item.id);
            if (!content || !this.Content.parse(content.payload).description.includes(marker) || !this.Content.parse(content.payload).labels.includes(marker)) throw new FeatureError('invalid-content', `${this.projectKey} preview needs its stable provenance text and label`);
            const assignment = item.operations.filter(o => o.kind === 'assign').at(-1);
            if (!assignment || Assignment.parse(assignment.payload).assignee !== this.selectedAssignee) throw new FeatureError('invalid-content', `${this.projectKey} preview must assign the verified Office account`);
            for (const operation of item.operations) await this.preflight(item, operation, item.key);
        }
    }
    async preflight(_item: FeatureManifestItem, operation: FeatureOperation, key: string) {
        if (operation.kind === 'create') await this.metadata(this.Content.parse(operation.payload).type);
        else if (operation.kind === 'update') {
            const payload = this.Content.parse(operation.payload);
            await this.metadata(payload.type);
            const current = await this.issue(key), fields = current.fields || current;
            publicationDescription(payload.description, operation.expected.description);
            if ((fields.labels || []).some((label: string) => !payload.labels.includes(label))) throw new FeatureError('invalid-content', `${this.projectKey} update must preserve existing labels`);
            if (JSON.stringify(this.content(current)) !== JSON.stringify(operation.expected)) throw new Error(`${this.projectKey} ticket content changed since approval preview`);
        } else if (operation.kind === 'assign') {
            if (Assignment.parse(operation.payload).assignee !== this.selectedAssignee) throw new FeatureError('invalid-content', `Wrong ${this.projectKey} assignee`);
        } else if (operation.kind === 'transition') {
            const p = Transition.parse(operation.payload), current = await this.issue(key);
            if ((current.fields || current).status?.name !== operation.expected.status) throw new Error(`${this.projectKey} status changed since preview`);
            const data = await this.call(['workitem', 'transition', '--id', this.keyOf(key)]);
            const transition = data.transitions?.find((t: any) => String(t.id) === p.id && (t.to?.name || t.status?.name) === p.status);
            if (!transition || transition.requirements?.some((r: any) => r.required)) throw new FeatureError('unsupported', 'Transition or required fields need a new product decision');
        } else throw new FeatureError('unsupported', `Unsupported ${this.projectKey} publication operation`);
    }
    async dispatch(_item: FeatureManifestItem, operation: FeatureOperation, key: string, _marker: string): Promise<PublicationReceipt> {
        let args: string[];
        if (operation.kind === 'create' || operation.kind === 'update') {
            const p = this.Content.parse(operation.payload);
            const description = operation.kind === 'update' ? publicationDescription(p.description, operation.expected.description) : p.description;
            args = ['workitem', operation.kind, ...(operation.kind === 'create' ? ['--space', p.space, '--type', p.type] : ['--id', this.keyOf(key)]), '--summary', p.summary, ...(typeof description === 'string' ? ['--description', description, '--description-format', 'plain'] : ['--fields-json', JSON.stringify({description})]), '--labels', p.labels.join(',')];
        } else if (operation.kind === 'assign') args = ['workitem', 'update', '--id', this.keyOf(key), '--assignee', Assignment.parse(operation.payload).assignee];
        else args = ['workitem', 'transition', '--id', this.keyOf(key), '--transition-id', Transition.parse(operation.payload).id];
        const raw = await this.call(args, false), record = Array.isArray(raw) && raw.length === 1 ? raw[0] : raw.workItem || raw.issue || raw;
        return this.receipt(record.key ? record : await this.issue(key));
    }
    async verify(receipt: PublicationReceipt, operation: FeatureOperation) {
        const raw = await this.issue(receipt.key), fields = raw.fields || raw;
        if (operation.kind === 'create' || operation.kind === 'update') {
            const p = this.Content.parse(operation.payload);
            const matches = JSON.stringify(this.content(raw)) === JSON.stringify({ summary: p.summary, description: operation.kind === 'update' ? publicationDescription(p.description, operation.expected.description) : p.description, labels: [...p.labels].sort() });
            if (matches) receipt.requirementPostimage = {target: jiraBinding(this.store.project).site + '/browse/' + receipt.key, content: {summary: fields.summary, description: fields.description ?? null, labels: [...(fields.labels || [])].sort()}};
            return matches;
        }
        if (operation.kind === 'assign') {
            const { assignee } = Assignment.parse(operation.payload);
            if (fields.assignee?.accountId !== assignee) return false;
            const matches = await this.query('(' + await this.membershipJql(assignee) + ') AND key = "' + this.keyOf(receipt.key) + '"');
            return matches.length === 1 && matches[0].key === receipt.key;
        }
        return fields.status?.name === Transition.parse(operation.payload).status;
    }
    async verifyFinal(item: FeatureManifestItem, receipt: PublicationReceipt) {
        const content = item.operations.filter(o => ['create', 'update'].includes(o.kind)).at(-1)!;
        const assignment = item.operations.find(o => o.kind === 'assign')!;
        const raw = await this.issue(receipt.key), fields = raw.fields || raw;
        const status = fields.status, type = fields.issuetype || fields.issueType || raw.issueType;
        return await this.verify(receipt, content) && await this.verify(receipt, assignment) &&
            !raw.subtask && !type?.subtask && type?.name === this.Content.parse(content.payload).type &&
            jiraBinding(this.store.project).statuses.intake.some(intake => status?.name === intake.name && String(status.id) === intake.id);
    }
    async readBack(intent: Readonly<EffectIntent>) {
        const p = intent.payload as { operation: FeatureOperation; key: string; marker: string };
        let key = p.key;
        if (p.operation.kind === 'create') {
            if (!/^[a-zA-Z0-9_-]+$/.test(p.marker)) throw new Error('Invalid marker');
            const matches = await this.query('project = ' + this.projectKey + ' AND labels = "' + p.marker + '"');
            if (matches.length !== 1) return { verified: false, receipt: { key: '', url: '' } };
            key = matches[0].key;
        }
        const receipt = this.receipt(await this.issue(key));
        return { verified: await this.verify(receipt, p.operation), receipt };
    }
}
