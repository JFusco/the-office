import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';

const sha = process.argv[3];
const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' }).trim();
if (process.argv[2] !== '--candidate' || !sha || git('rev-parse', 'HEAD') !== sha || git('status', '--porcelain'))
    throw new Error('Use --candidate with the full reviewed SHA in a clean checkout');

const root = mkdtempSync(join(tmpdir(), 'office-triage-'));
process.env.OFFICE_DATA_ROOT = root;
const { githubTriageFixture } = await import('./github-assignment-poll');
const { jiraTriageFixture } = await import('./jira-mailbox');
const { cleanupFakes } = await import('../unit/delivery/support/fake-github');

let github = githubTriageFixture(), jira = jiraTriageFixture(join(root, 'jira'));
const line = createInterface({ input: process.stdin, output: process.stdout });
const help = 'Actions: poll, inspect, backlog, ready, jira-owner, jira-status, reopen, reset, quit';
function inspect() {
    console.log(JSON.stringify({
        candidate: sha,
        github: {
            checkedAt: github.office.state.listener.lastCheckedAt, error: github.office.state.listener.error,
            cards: github.f.state.cards, owners: github.f.state.issue.assignees,
            jobs: github.office.state.jobs?.map(({ id, key, stage, triageEffect }) => ({ id, key, stage, triageEffect })),
        },
        jira: {
            checkedAt: jira.office.state.listener.lastCheckedAt, error: jira.office.state.listener.error,
            tickets: jira.tickets.map(({ key, status, assignee }) => ({ key, status, assignee })),
            requests: jira.office.store.state.deliveryQueue,
        },
    }, null, 2));
}
try {
    console.log(help);
    console.log('Poll to establish the baseline. Move GH-101 to Backlog and GH-102 directly to Ready, then poll twice.');
    console.log('On Jira, ticket 201 qualifies immediately. Ticket 202 stays Open. Ticket 203 needs both Jira actions.');
    for await (const action of line) {
        switch (action.trim()) {
            case 'poll': await github.office.poll(); await jira.office.poll(); inspect(); break;
            case 'inspect': inspect(); break;
            case 'backlog': github.moveBacklog(); break;
            case 'ready': github.readyDirect(); break;
            case 'jira-owner': jira.tickets[2].assignee.accountId = jira.selected; break;
            case 'jira-status': jira.tickets[2].status = jira.binding.statuses.intake[0]; break;
            case 'reopen': github.reopen(); jira.reopen(); inspect(); break;
            case 'reset':
                cleanupFakes();
                jira.close();
                rmSync(join(root, 'jira'), { recursive: true, force: true });
                github = githubTriageFixture();
                jira = jiraTriageFixture(join(root, 'jira'));
                break;
            case 'quit': line.close(); break;
            default: console.log(help);
        }
    }
} finally {
    line.close();
    cleanupFakes();
    jira.close();
    rmSync(root, { recursive: true, force: true });
}
