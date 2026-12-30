import { Coordinator } from '../../server/scheduling/coordination';
import { GitHubMonitor } from '../../server/github/github';
import { fakeGitHub, CREATED } from '../unit/delivery/support/fake-github';
import type { command } from '../../server/workers/process';

export function githubTriageFixture(options: { accessibility?: boolean } = {}) {
    const f = fakeGitHub(101, { onDisk: true, ...(options.accessibility && { repository: 'JFusco/accessibility-standards' }) });
    if (options.accessibility) f.store.project.id = 'accessibility-standards';
    const project = f.store.project.githubProject!;
    f.state.issue.assignees = [{ login: 'coworker' }];
    f.state.issues[102] = { ...structuredClone(f.state.issue), number: 102, html_url: f.issueUrl.replace('/101', '/102') };
    f.state.cards[0].status = 'progress';
    f.store.state.coordination!.pickup = { enabled: false, status: 'Ready' };
    const matches = () => [f.state.issue, ...Object.values(f.state.issues)];
    const inventoryReceipts: string[][] = [];
    const boardPage = { id: 'project', pageInfo: { hasNextPage: false } as Record<string, unknown> };
    const execute: typeof command = async (program, args, options) => {
        if (program === 'gh' && args[1] === 'graphql' && args.includes('--include')) {
            const body = { data: { user: { login: project.owner, projectV2: { id: 'project', url: project.url, number: project.number } } } };
            return 'HTTP/2.0 200 OK\r\nDate: Sat, 31 Oct 2026 12:00:01 GMT\r\n\r\n' + JSON.stringify(body);
        }
        if (program === 'gh' && args[1] === 'graphql' && args.some(arg => arg.startsWith('query='))) {
            const items = f.state.cards.map(card => ({
                id: card.id, isArchived: card.archived ?? false,
                fieldValues: { pageInfo: { hasNextPage: false }, nodes: [{
                    id: `value-${card.id}`, updatedAt: card.editedAt ?? CREATED,
                    name: f.state.lanes.find(lane => lane.id === card.status)!.name, optionId: card.status, field: { id: 'status', name: 'Status' },
                }] },
                content: { number: card.number, title: 'Synthetic issue', url: matches().find(issue => issue.number === card.number)?.html_url,
                    state: 'OPEN', repository: { nameWithOwner: f.store.project.repository } },
            }));
            return JSON.stringify({ data: { user: { projectV2: { id: boardPage.id, title: 'Fixture board', url: project.url,
                fields: { pageInfo: { hasNextPage: false }, nodes: [{ id: 'status', name: 'Status', options: f.state.lanes }] },
                items: { nodes: items, pageInfo: boardPage.pageInfo },
            } } } });
        }
        if (program === 'gh' && args[1] === `repos/${f.store.project.repository}/issues?state=open&per_page=100`)
            return JSON.stringify([matches()]);
        if (program === 'gh' && args[1] === `repos/${f.store.project.repository}/pulls?state=open&per_page=100`) {
            const receipts = office.store.db.prepare("SELECT id FROM effects WHERE status='verified' AND id LIKE 'backlog-promotion:%' ORDER BY id").all() as { id: string }[];
            inventoryReceipts.push(receipts.map(row => row.id));
            return JSON.stringify([f.state.prs]);
        }
        if (program === 'gh' && args[1]?.includes('assignee=JFusco'))
            return JSON.stringify([matches().filter(issue => issue.assignees.some((owner: {login: string}) => owner.login === 'JFusco'))]);
        return f.execute(program, args, options);
    };
    const coordinator = (store: typeof f.store, engine: typeof f.engine) => {
        engine.github = new GitHubMonitor(store, execute);
        engine.agents.run = async () => { throw new Error('No model call is allowed during fixture triage'); };
        const active = new Coordinator(store, engine, execute);
        active.initializeTriage();
        return active;
    };
    let office = coordinator(f.store, f.engine);
    const clearBridge = {
        refresh: async () => {},
        forProject: (store: typeof f.store, key: string) => ({
            project: store.project.id, key, fresh: true, complete: true, ownership: { status: 'clear' },
        }),
    } as unknown as typeof office.sessionBridge;
    return {
        f, boardPage, inventoryReceipts, clearBridge, get office() { return office; },
        reopen() { const { store, engine } = f.reopen(); office = coordinator(store, engine); },
        moveBacklog(eventLagSeconds = 0) {
            const at = '2026-10-31T12:00:10Z';
            Object.assign(f.state.cards[0], { status: 'backlog', editedAt: at });
            f.state.backlogHistory = () => ({ nodes: [
                { __typename: 'AddedToProjectV2Event', id: 'added', createdAt: CREATED, project: { id: 'project' } },
                { __typename: 'ProjectV2ItemStatusChangedEvent', id: 'backlogged', createdAt: new Date(Date.parse(at) + eventLagSeconds * 1000).toISOString(), project: { id: 'project' }, previousStatus: 'In progress', status: 'Backlog' },
            ], pageInfo: { hasNextPage: false, endCursor: '' } });
        },
        readyDirect() { f.state.cards.push({ id: 'direct-ready', kind: 'Issue', number: 102, status: 'ready' }); },
    };
}
