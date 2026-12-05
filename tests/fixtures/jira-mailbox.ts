import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { PROJECT_BINDINGS, projectById } from '../../server/office/projects';
import { Store } from '../../server/store/store';
import { Engine } from '../../server/scheduling/engine';
import { Coordinator } from '../../server/scheduling/coordination';
import { JiraOperations } from '../../server/jira-azure/jira-operations';
import { apiRoute } from '../../server/office/http/api-routes';
import { commandRoute } from '../../server/office/http/commands';
import type { command } from '../../server/workers/process';

export async function jiraTriageFixture(root: string) {
    mkdirSync(root, { recursive: true });
    const project = projectById('cec'), registry = PROJECT_BINDINGS as Map<string, NonNullable<ReturnType<typeof PROJECT_BINDINGS.get>>>;
    const previous = registry.get(project.id)!, binding = previous.jira;
    const url = new URL(`/jira/software/c/projects/${binding.projectKey}/list`, binding.site);
    url.searchParams.set('jql', `project = ${binding.projectKey} AND assignee = "${binding.account}" ORDER BY cf[10011] ASC`);
    registry.set(project.id, { ...previous, jira: { ...binding, intakeListUrl: url.href } });
    const selected = 'fixture-joe', coworker = 'fixture-coworker';
    const tickets = [201, 202, 203].map((number, index) => ({
        key: `${binding.projectKey}-${number}`, id: String(10_000 + number), summary: `Fixture ticket ${number}`,
        status: binding.statuses.intake[index === 0 ? 0 : 1], issuetype: { name: 'Story', subtask: false },
        assignee: { accountId: index === 2 ? coworker : selected }, updated: '2026-11-01T09:00:00Z',
        priority: { name: 'Medium' },
    }));
    const calls: string[] = [];
    const readControls: {
        envelope?: 'singleton' | 'items';
        exact?: (rows: typeof tickets) => unknown;
        afterAssignments?: () => void;
        missingFromList?: string;
    } = {};

    const execute: typeof command = async (program, args, options) => {
        if (!options?.readOnly) throw new Error('Unexpected provider write in Jira triage fixture');
        if (program === 'security') return args.includes('-w') ? 'fixture-token' : '"acct"<blob>="fixture@example.invalid"';
        if (program === 'curl') {
            const url = new URL(/^url = "([^"]+)"/.exec(options.input ?? '')![1]);
            if (url.pathname.endsWith('/myself')) return JSON.stringify({ accountId: binding.account });
            if (url.pathname.endsWith('/user/assignable/search') && url.searchParams.get('project') === binding.projectKey)
                return JSON.stringify([selected, coworker].filter(id => !url.searchParams.has('accountId') || url.searchParams.get('accountId') === id)
                    .map(accountId => ({ accountId, accountType: 'atlassian', active: true, displayName: accountId })));
        }
        if (program !== 'twg') throw new Error('Unexpected provider action in Jira triage fixture');
        calls.push(args.join(' '));
        if (args[2] === 'get') {
            const rows = tickets.filter(ticket => args.includes(ticket.key));
            const result = readControls.exact ? readControls.exact(rows) : rows;
            return JSON.stringify({ data: readControls.envelope === 'items' ? { items: result } :
                readControls.envelope === 'singleton' && Array.isArray(result) && result.length === 1 ? result[0] : result });
        }
        if (args[2] !== 'query') throw new Error('Unexpected Jira read in triage fixture');
        const jql = args[args.indexOf('--jql') + 1];
        const after = Number(/key > "[A-Z]+-(\d+)"/.exec(jql)?.[1] || 0), key = /key = "([^"]+)"/.exec(jql)?.[1];
        const owner = /assignee = "([^"]+)"/.exec(jql)?.[1];
        const listedOwners = /assignee IN \(([^)]+)\)/.exec(jql)?.[1];
        const owners = owner ? [owner] : listedOwners ? JSON.parse('[' + listedOwners + ']') as string[] : [binding.account];
        const list = jql.includes('status IN');
        const rows = structuredClone(tickets.filter(ticket =>
            Number(ticket.key.split('-')[1]) > after && (!key || key === ticket.key) && owners.includes(ticket.assignee.accountId) &&
            (!list || ticket.key !== readControls.missingFromList && jql.includes(JSON.stringify(ticket.status.name)))));
        if (jql.includes('resolution = Unresolved')) readControls.afterAssignments?.();
        return JSON.stringify({ data: { issues: rows } });
    };
    const make = () => {
        const store = new Store(resolve(root, 'office.sqlite'), project, root);
        const engine = new Engine(store);
        engine.jira = new JiraOperations(store, execute);
        engine.agents.intake = async () => { throw new Error('A Jira model enumeration is outside triage'); };
        const office = new Coordinator(store, engine, execute);
        office.initializeTriage();
        return office;
    };
    let office = make();
    const getUsers = new URL('http://office.fixture/api/assignable-users');
    const save = new URL('http://office.fixture/api/commands');
    const context = { project, store: office.store, engine: office.engine, coordinator: office,
        offices: { stores: () => new Map([[project.id, office.store]]) } } as unknown as Parameters<typeof apiRoute>[2];
    try {
        const users = await apiRoute(new Request(getUsers), getUsers, context);
        if (!users?.ok || !(await users.json()).users.some((user: { value: string }) => user.value === selected))
            throw new Error('Fixture human is missing from Settings');
        const saved = await commandRoute(new Request(save, { method: 'POST', body: JSON.stringify({
            action: 'configure-triage', triage: { enabled: true, assignee: selected },
        }) }), save, context);
        if (!saved?.ok || (await saved.json()).assignee !== selected)
            throw new Error('Fixture human could not be saved through Settings');
    } catch (error) {
        office.store.close();
        registry.set(project.id, previous);
        throw error;
    }
    return { get office() { return office; }, tickets, selected, coworker, calls, binding, readControls,
        reopen() { office.store.close(); office = make(); },
        close() { office.store.close(); registry.set(project.id, previous); },
    };
}
