import { afterEach, expect, test } from 'vitest';
import { jiraDocument } from '../../fixtures/jira-markdown';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import { JiraOperations } from '../../../server/jira-azure/jira-operations';
import { LEGACY_JIRA_CONNECTION } from '../../../server/office/config';
const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(store => store.close()));
function setup() { const clock = { now: () => new Date('2026-10-30T14:00:00Z'), monotonic: () => 0 }, store = new Store(':memory:', projectById('cec'), undefined, clock); stores.push(store); store.state.coordination = coordination(); return store; }
test('QA comment uncertainty blocks and cannot be reposted', async () => {
    const store = setup(), ticket: any = { key: 'CEC-999', commit: 'a'.repeat(40), runId: 'run' }, result: any = { outcome: 'passed', summary: 'Independent check result', commit: ticket.commit, evidence: [], findings: [], receipts: [] };
    let writes = 0;
    const execute: any = async (_program: string, args: string[]) => {
        if (args.includes('get'))
            return JSON.stringify({ data: { key: ticket.key, assignee: { accountId: LEGACY_JIRA_CONNECTION.account } } });
        writes++;
        throw new Error('transport lost after dispatch');
    };
    const adapter = new JiraOperations(store, execute);
    await expect(adapter.qaComment(ticket, 'qa', 'attempt', result)).rejects.toThrow();
    await expect(adapter.qaComment(ticket, 'qa', 'attempt', result)).rejects.toThrow('read-back');
    expect(writes).toBe(1);
    expect(store.getEffect('qa-comment:attempt')?.status).toBe('uncertain');
    expect(result.receipts).toEqual([]);
});
test.each([undefined, 'fixture-joe'])('QA uses the admitted assignment %s and reads back the credential author', async triageAssignee => {
    const store = setup(), ticket: any = { key: 'CEC-999', commit: 'a'.repeat(40), runId: 'run', triageAssignee }, result: any = { outcome: 'blocked', summary: 'Evidence missing', blocker: 'Screenshot is absent', commit: ticket.commit, evidence: [], findings: [], receipts: [] };
    let saved: any, owner = triageAssignee ?? LEGACY_JIRA_CONNECTION.account, author = LEGACY_JIRA_CONNECTION.account;
    const execute: any = async (_program: string, args: string[]) => {
        let data: any;
        if (args.includes('get'))
            data = { key: ticket.key, assignee: { accountId: owner } };
        else if (args.includes('create')) {
            const text = args[args.indexOf('--body') + 1];
            expect(text).toBe(text.trimEnd());
            expect(args[args.indexOf('--body-format') + 1]).toBe('markdown');
            expect(text).toBe("**QA: blocked**\n\nEvidence missing\n\n**What's needed:** Screenshot is absent\n\nBuild aaaaaaa · Office ref canonica (qa)");
            saved = { id: '20', author: { accountId: author }, body: jiraDocument(text) };
            data = saved;
        }
        else
            data = { nodes: [saved], pageInfo: { hasNextPage: false } };
        return JSON.stringify({ data });
    };
    const jira = new JiraOperations(store, execute);
    await jira.qaComment(ticket, 'qa', 'canonical', result);
    expect(result.receipts[0].verified).toBe(true);
    if (triageAssignee) {
        author = triageAssignee;
        await expect(jira.qaComment(ticket, 'qa', 'canonical-wrong-author', result)).rejects.toThrow();
        owner = 'third-account';
        await expect(jira.qaComment(ticket, 'qa', 'canonical-reassigned', result)).rejects.toThrow(/assignment/i);
        expect(store.getEffect('qa-comment:canonical-reassigned')?.dispatchedAt).toBe('');
    }
});
