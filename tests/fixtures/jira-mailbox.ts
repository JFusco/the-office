import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { PROJECT_BINDINGS, projectById } from '../../server/office/projects';
import { Store } from '../../server/store/store';
import { Engine } from '../../server/scheduling/engine';
import { Coordinator } from '../../server/scheduling/coordination';
import { JiraOperations } from '../../server/cec/jira-operations';
import type { command } from '../../server/workers/process';

export function jiraTriageFixture(root: string) {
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
    const execute: typeof command = async (program, args, options) => {
        if (program !== 'twg' || !options?.readOnly) throw new Error('Unexpected provider action in Jira triage fixture');
        calls.push(args.join(' '));
        if (args[2] === 'get') return JSON.stringify({ data: tickets.filter(ticket => args.includes(ticket.key)) });
        if (args[2] !== 'query') throw new Error('Unexpected Jira read in triage fixture');
        const jql = args[args.indexOf('--jql') + 1];
        const after = Number(/key > "[A-Z]+-(\d+)"/.exec(jql)?.[1] || 0), key = /key = "([^"]+)"/.exec(jql)?.[1];
        const owner = /assignee = "([^"]+)"/.exec(jql)?.[1] || (jql.includes('assignee IN') ? selected : binding.account);
        return JSON.stringify({ data: { issues: tickets.filter(ticket =>
            Number(ticket.key.split('-')[1]) > after && (!key || key === ticket.key) && ticket.assignee.accountId === owner &&
            (!jql.includes('status IN') || jql.includes(JSON.stringify(ticket.status.name)))) } });
    };
    const make = () => {
        const store = new Store(resolve(root, 'office.sqlite'), project, root);
        const engine = new Engine(store);
        engine.jira = new JiraOperations(store, execute);
        engine.agents.intake = async () => { throw new Error('A Jira model enumeration is outside triage'); };
        const office = new Coordinator(store, engine, execute);
        office.initializeTriage();
        office.state.triage!.assignee = selected;
        store.save();
        return office;
    };
    let office = make();
    return { get office() { return office; }, tickets, selected, coworker, calls, binding,
        reopen() { office.store.close(); office = make(); },
        close() { office.store.close(); registry.set(project.id, previous); },
    };
}
