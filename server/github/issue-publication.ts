import { savedAuthor } from './identity/office-authors';
import { readVendorIssueCreator, weeklyAppCreate } from '../maintenance/vendor-issue-creator';
import { IncompleteIssueInventory, readVendorIssueOperator } from '../maintenance/vendor-issue-operator';
import { humanDefaultAssignee } from './identity/human-default-assignee';
import { FeatureError } from '../features/progression/failure';
import { z } from 'zod';
import type { FeatureManifest, FeatureManifestItem, FeatureOperation } from '../../src/contracts/features';
import type { EffectIntent } from '../../src/shared';
import type { Store } from '../store/store';
import type { EffectReadback } from '../store/effects';
import { command } from '../workers/process';
import { cardStatus, projectCards, projectGraphql, setCardStatus, statusField } from '../delivery/board/project-graphql';
import type { FeaturePublisher, PublicationReceipt } from '../features/publication';

const Content = z.object({ title: z.string().min(1), body: z.string().min(1), labels: z.array(z.string()), assignees: z.array(z.string()) }).strict();
const Assign = z.object({ assignees: z.array(z.string()).min(1) }).strict();
const Board = z.object({ action: z.enum(['add', 'status']), projectId: z.string().min(1), fieldId: z.string().min(1), optionId: z.string(), name: z.string() }).strict();
const number = (key: string) => { if (!/^GH-[1-9][0-9]*$/.test(key)) throw new Error('Invalid GitHub feature ticket'); return key.slice(3); };
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
export const hasIssueBody = (issue: { body?: unknown } | null | undefined) => issue?.body === null || typeof issue?.body === 'string';
export class GitHubIssuePublisher implements FeaturePublisher {
    constructor(private store: Store, private provenance: { id: string; sourceTicket?: string; marker(itemId: string): string }, private execute: typeof command = command) {}
    private async api(path: string, method = 'GET', body?: unknown) {
        return JSON.parse(await this.execute('gh', ['api', path, '--method', method, ...(body ? ['--input', '-'] : [])], { input: body ? JSON.stringify(body) : undefined, readOnly: method === 'GET', timeout: 60000, cwd: this.store.project.repo }));
    }
    private async issue(key: string) { return this.api('repos/' + this.store.project.repository + '/issues/' + number(key)); }
    private content(raw: any) { return { title: raw.title, body: raw.body || '', labels: raw.labels.map((l: any) => l.name).sort(), assignees: raw.assignees.map((a: any) => a.login).sort() }; }
    private receipt(raw: any): PublicationReceipt { return { key: 'GH-' + raw.number, url: raw.html_url }; }
    async closed(key: string): Promise<boolean> { const issue = await this.issue(key); return issue.number === Number(number(key)) && issue.state === 'closed'; }
    async openItems(): Promise<{ key: string; text: string; url: string }[]> {
        const pages = JSON.parse(await this.execute('gh', ['api', 'repos/' + this.store.project.repository + '/issues?state=open&per_page=100', '--paginate', '--slurp'], { readOnly: true, timeout: 60000 }));
        if (!Array.isArray(pages) || !pages.length || pages.some(page => !Array.isArray(page) ||
            page.some(issue => !Number.isSafeInteger(issue?.number) || !issue.html_url || typeof issue.title !== 'string' || !hasIssueBody(issue))))
            throw new Error('Incomplete GitHub duplicate coverage');
        return pages.flat().map((issue: any) => ({ key: 'GH-' + issue.number, text: issue.title + '\n' + (issue.body ?? ''), url: issue.html_url }));
    }
    async context() {
        const field = this.store.project.githubProject ? await statusField(this.store, this.execute) : null;
        const existing = this.provenance.sourceTicket ? this.content(await this.issue(this.provenance.sourceTicket)) : null;
        return JSON.stringify({ provider: 'github', destination: this.store.project.repository, featureId: this.provenance.id, assignee: humanDefaultAssignee(this.store), pickupStatus: this.store.state.coordination?.triage ? 'Backlog' : this.store.state.coordination?.pickup?.status || 'Ready', board: field, existing,
            contract: 'Each item has a stable id, title, key (empty for create), action, predecessor id (empty for first), criteria, operations. create/update payload: {title,body,labels:[],assignees:[]}; create uses empty assignees. body must include office-feature-FEATURE_ID-item-ITEM_ID as a visible provenance line. update expected is the exact observed {title,body,labels,assignees}. assign payload: {assignees:[the verified account]}. If pickupStatus is Backlog, omit assign and preserve existing owners. On updates retain the current board status and omit its Status operation. For configured board add two board operations with payload {action:add|status,projectId,fieldId,optionId,name}; add uses empty optionId/name, status uses the verified pickupStatus option. Every operation has a stable id, kind, payload, expected object. Preserve IDs from prior mappings. Only these operations are supported.' });
    }
    async validate(manifest: FeatureManifest) {
        if (manifest.provider !== 'github' || manifest.destination !== this.store.project.repository) throw new FeatureError('invalid-content', 'Wrong publication destination');
        const repository = await this.api('repos/' + this.store.project.repository);
        if (!repository.permissions?.push) throw new FeatureError('unsupported', 'GitHub publication permission is unavailable');
        for (const item of manifest.items) {
            const content = item.operations.find(o => ['create', 'update'].includes(o.kind));
            if (!content || !Content.parse(content.payload).body.split(/\r?\n/).some(line => line.trim() === this.provenance.marker(item.id))) throw new FeatureError('invalid-content', 'Ticket content needs its displayed stable provenance marker');
            const original = item.operations.find(o => o.kind === 'update')?.expected;
            const proposed = Content.parse(content.payload);
            if (original && ((original.labels as string[] || []).some(label => !proposed.labels.includes(label)))) throw new FeatureError('invalid-content', 'Preserve unrelated existing issue labels');
            const assignment = item.operations.filter(o => o.kind === 'assign').at(-1);
            const triage = this.store.state.coordination?.triage;
            if (triage && assignment) throw new FeatureError('invalid-content', 'Automatic triage owns GitHub assignment');
            if (!triage && (!assignment || !Assign.parse(assignment.payload).assignees.includes(humanDefaultAssignee(this.store)))) throw new FeatureError('invalid-content', 'Feature delivery requires the verified Office GitHub assignee');
            if (assignment && original && (original.assignees as string[] || []).some(assignee => !Assign.parse(assignment.payload).assignees.includes(assignee))) throw new FeatureError('invalid-content', 'Preserve existing issue assignees');
            if (this.store.project.githubProject && (!triage || item.action === 'create')) {
                const board = item.operations.filter(o => o.kind === 'board').at(-1);
                if (!board || Board.parse(board.payload).action !== 'status' || Board.parse(board.payload).name !== (triage ? 'Backlog' : this.store.state.coordination?.pickup?.status || 'Ready')) throw new FeatureError('invalid-content', 'Feature preview must include the configured initial board lane');
            }
            for (const operation of item.operations) await this.preflight(item, operation, item.key);
        }
    }
    async preflight(item: FeatureManifestItem, op: FeatureOperation, key: string, intent?: Readonly<EffectIntent>) {
        if (op.kind === 'create') {
            const content = Content.parse(op.payload);
            for (const label of content.labels) await this.api('repos/' + this.store.project.repository + '/labels/' + encodeURIComponent(label));
            if (content.assignees.length) throw new FeatureError('invalid-content', 'Create must be unassigned until identity is reserved');
        } else if (op.kind === 'update') {
            const desired = Content.parse(op.payload), expected = Content.parse(op.expected);
            if (intent && !(intent.payload as { additiveOwners?: boolean }).additiveOwners && !same([...desired.assignees].sort(), [...expected.assignees].sort()))
                throw new Error('Historical content update changes assignment and needs a new reviewed preview');
            if (!key || !same(this.content(await this.issue(key)), expected)) throw new Error('Existing issue changed since the preview');
        } else if (op.kind === 'assign') Assign.parse(op.payload);
        else if (op.kind === 'board') {
            const payload = Board.parse(op.payload), field = await statusField(this.store, this.execute);
            if (payload.projectId !== field.projectId || payload.fieldId !== field.fieldId || payload.action === 'status' && !field.options.some(o => o.id === payload.optionId && o.name === payload.name)) throw new Error('Board metadata changed since the preview');
            if (this.store.state.coordination?.triage && payload.action === 'status') {
                if (item.action !== 'create' || payload.name !== 'Backlog')
                    throw new FeatureError('invalid-content', 'Publication can only set Backlog for a newly created issue');
                if (key) {
                    const cards = await projectCards(this.store, this.execute, payload.projectId, [{ kind: 'Issue', number: Number(number(key)) }]);
                    if (cards.length > 1 || intent && cards.length !== 1) throw new Error('A unique mapped board card is required');
                    if (cards.length) {
                        const lane = await cardStatus(this.store, this.execute, cards[0].id, payload.fieldId);
                        if (lane && lane !== payload.optionId) throw new Error('The project card already has a different lane');
                    }
                }
            }
        } else throw new FeatureError('unsupported', 'Unsupported GitHub publication operation');
    }
    async dispatch(item: FeatureManifestItem, op: FeatureOperation, key: string, _marker: string): Promise<PublicationReceipt> {
        const endpoint = 'repos/' + this.store.project.repository + '/issues';
        if (op.kind === 'create') return this.receipt(await this.api(endpoint, 'POST', Content.parse(op.payload)));
        if (op.kind === 'assign') return this.receipt(await this.api(endpoint + '/' + number(key) + '/assignees', 'POST', Assign.parse(op.payload)));
        if (op.kind === 'update') {
            const { title, body, labels } = Content.parse(op.payload);
            return this.receipt(await this.api(endpoint + '/' + number(key), 'PATCH', { title, body, labels }));
        }
        const payload = Board.parse(op.payload), issue = await this.issue(key);
        if (payload.action === 'add') await projectGraphql(this.store, this.execute, 'mutation($project:ID!,$content:ID!){addProjectV2ItemById(input:{projectId:$project,contentId:$content}){item{id}}}', { project: payload.projectId, content: issue.node_id }, false);
        else {
            const cards = await projectCards(this.store, this.execute, payload.projectId, [{ kind: 'Issue', number: Number(number(key)) }]);
            if (cards.length !== 1) throw new Error('A unique mapped board card is required');
            if (this.store.state.coordination?.triage) {
                if (item.action !== 'create' || payload.name !== 'Backlog') throw new Error('Publication does not own this Status');
                const lane = await cardStatus(this.store, this.execute, cards[0].id, payload.fieldId);
                if (lane === payload.optionId) return this.receipt(issue);
                if (lane) throw new Error('The project card already has a different lane');
            }
            await setCardStatus(this.store, this.execute, payload.projectId, cards[0].id, payload.fieldId, payload.optionId);
        }
        return this.receipt(issue);
    }
    async verify(receipt: PublicationReceipt, op: FeatureOperation, intent?: Readonly<EffectIntent>) {
        return this.verifyIssue(await this.issue(receipt.key), receipt, op, intent);
    }
    private async verifyIssue(issue: any, receipt: PublicationReceipt, op: FeatureOperation, intent?: Readonly<EffectIntent>) {
        if (issue.html_url !== receipt.url || receipt.url !== `https://github.com/${this.store.project.repository}/issues/${number(receipt.key)}` || issue.number !== Number(number(receipt.key)) || issue.pull_request || issue.state !== 'open') return false;
        const additive = !intent || (intent.payload as { additiveOwners?: boolean }).additiveOwners === true;
        if (op.kind === 'create' && intent && issue.user?.login !== savedAuthor(intent)) return false;
        const includes = (actual: string[], expected: string[]) => expected.every(owner => actual.some(login => login.toLowerCase() === owner.toLowerCase()));
        if (op.kind === 'create' || op.kind === 'update') {
            const expected = Content.parse(op.payload), actual = this.content(issue);
            const matches = actual.title === expected.title && actual.body === expected.body && same(actual.labels, [...expected.labels].sort()) && (additive || same(actual.assignees, [...expected.assignees].sort()));
            if (matches) receipt.requirementPostimage = {target: this.store.project.repository + '#' + number(receipt.key), content: {summary: issue.title, description: issue.body || '', labels: actual.labels}};
            return matches;
        }
        if (op.kind === 'assign') {
            const actual = this.content(issue).assignees, expected = Assign.parse(op.payload).assignees;
            return additive ? includes(actual, expected) : same(actual, [...expected].sort());
        }
        const payload = Board.parse(op.payload), cards = await projectCards(this.store, this.execute, payload.projectId, [{ kind: 'Issue', number: Number(number(receipt.key)) }]);
        return cards.length === 1 && (payload.action === 'add' || await cardStatus(this.store, this.execute, cards[0].id, payload.fieldId) === payload.optionId);
    }
    async verifyFinal(item: FeatureManifestItem, receipt: PublicationReceipt) {
        const content = item.operations.filter(o => ['create', 'update'].includes(o.kind)).at(-1)!;
        const assignment = item.operations.find(o => o.kind === 'assign');
        const finalContent = assignment ? { ...content, payload: { ...content.payload, ...assignment.payload } } : content;
        const board = item.operations.filter(o => o.kind === 'board').at(-1);
        return await this.verify(receipt, finalContent) && (!assignment || await this.verify(receipt, assignment)) && (!board || await this.verify(receipt, board));
    }
    /** Complete issue inventory for create preflight and recovery, including closed matches. */
    async allIssues(includePullRequests = false) {
        const output = await this.execute('gh', ['api', 'repos/' + this.store.project.repository + '/issues?state=all&per_page=100', '--paginate', '--slurp'],
            { readOnly: true, timeout: 60000, cwd: this.store.project.repo });
        let pages: unknown;
        try { pages = JSON.parse(output); }
        catch (error) {
            if (includePullRequests) throw new IncompleteIssueInventory();
            throw error;
        }
        if (!Array.isArray(pages) || !pages.length || pages.some(page => !Array.isArray(page))) throw new IncompleteIssueInventory();
        const issues = pages.flat();
        return includePullRequests ? issues : issues.filter(issue => !issue.pull_request);
    }
    async readBack(intent: Readonly<EffectIntent>, mode: 'immediate' | 'reconcile' = 'reconcile'): Promise<EffectReadback<PublicationReceipt>> {
        const payload = intent.payload as { operation: FeatureOperation; key: string; marker: string };
        if (weeklyAppCreate(this.store.project, intent))
            return readVendorIssueCreator(this.store.project, intent, () => this.allIssues(), key => this.issue(key),
                (issue, receipt) => this.verifyIssue(issue, receipt, payload.operation, intent));
        if (this.store.project.id === 'cms-field-vocabulary' && intent.id.startsWith('cms-issue:'))
            return readVendorIssueOperator(this.store.project, intent, {
                viewer: () => this.api('user'),
                issue: key => this.issue(key),
                inventory: () => this.allIssues(true),
                verifyContent: (issue, receipt, operation) => this.verifyIssue(issue, receipt, operation, intent),
            }, mode);
        let key = payload.key;
        if (payload.operation.kind === 'create') {
            const improvement = intent.operation === 'improvement-create';
            const issues = await this.allIssues(improvement);
            const saved = intent.receipt as PublicationReceipt | null;
            if (improvement && issues.some(issue => !hasIssueBody(issue)))
                return { verified: false, receipt: saved ?? { key: '', url: '' } };
            const matches = issues.filter(issue => (!improvement || !issue.pull_request) &&
                String(issue.body).split(/\r?\n/).some(line => line.trim() === payload.marker));
            if (matches.length !== 1) return { verified: false, receipt: { key: '', url: '' } };
            key = 'GH-' + matches[0].number;
            if (saved && (saved.key !== key || saved.url !== matches[0].html_url) || matches[0].user?.login !== savedAuthor(intent)) return { verified: false, receipt: saved ?? { key: '', url: '' } };
        }
        const receipt = this.receipt(await this.issue(key));
        return { verified: await this.verify(receipt, payload.operation, intent), receipt };
    }
}
