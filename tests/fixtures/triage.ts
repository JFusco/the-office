import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';

const sha = process.argv[3];
const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' }).trim();
if (process.argv[2] !== '--candidate' || !sha || git('rev-parse', 'HEAD') !== sha || git('status', '--porcelain'))
    throw new Error('Use --candidate with the full reviewed SHA in a clean checkout');

const root = mkdtempSync(join(tmpdir(), 'office-triage-'));
const resetRoots = () => {
    for (const directory of ['office', 'codex', 'tmp']) mkdirSync(join(root, directory), { recursive: true });
};
resetRoots();
process.env.OFFICE_DATA_ROOT = join(root, 'office');
process.env.CODEX_HOME = join(root, 'codex');
process.env.TMPDIR = join(root, 'tmp');
const { githubTriageFixture } = await import('./github-assignment-poll');
const { jiraTriageFixture } = await import('./jira-mailbox');
const { cleanupFakes } = await import('../unit/delivery/support/fake-github');

let github = githubTriageFixture(), jira = await jiraTriageFixture(join(root, 'jira'));
const line = createInterface({ input: process.stdin, output: process.stdout });
const help = 'Actions: poll, inspect, backlog, ready, jira-owner, jira-status, reopen, reset, quit';
function inspect(action: string, moment: string) {
    console.log(JSON.stringify({
        action, moment, root,
        candidate: sha,
        github: {
            checkedAt: github.office.state.listener.lastCheckedAt, error: github.office.state.listener.error,
            cards: github.f.state.cards.map(card => {
                const key = 'GH-' + card.number;
                const issue = card.number === github.f.state.issue.number ? github.f.state.issue : github.f.state.issues[card.number];
                const job = github.office.state.jobs?.find(row => row.key === key);
                const receipt = job?.triageEffect && github.office.store.getEffect(job.triageEffect)?.receipt;
                return { key, card: card.id, lane: card.status, owners: issue?.assignees, job: job?.id, receipt,
                    waiting: !job ? github.office.state.listener.error || 'Awaiting a verified Ready observation or eligible Backlog placement' : undefined };
            }),
        },
        jira: {
            checkedAt: jira.office.state.listener.lastCheckedAt, error: jira.office.state.listener.error,
            tickets: jira.tickets.map(({ key, status, assignee }) => {
                const request = jira.office.store.state.deliveryQueue?.find(row => row.key === key);
                return { key, status, assignee, request: request?.id, proof: request?.triage,
                    waiting: !request ? jira.office.state.listener.error || 'Awaiting the selected human in exact To Do' : undefined };
            }),
        },
    }, null, 2));
}
try {
    console.log(help);
    console.log('Poll to establish the baseline. Move GH-101 to Backlog and GH-102 directly to Ready, then poll twice.');
    console.log('On Jira, ticket 201 qualifies immediately. Ticket 202 stays Open. Ticket 203 needs both Jira actions.');
    for await (const action of line) {
        const selected = action.trim();
        if (['poll', 'backlog', 'ready', 'jira-owner', 'jira-status', 'reopen', 'reset'].includes(selected)) inspect(selected, 'before');
        switch (selected) {
            case 'poll': await github.office.poll(); await jira.office.poll(); break;
            case 'inspect': break;
            case 'backlog': github.moveBacklog(); break;
            case 'ready': github.readyDirect(); break;
            case 'jira-owner': jira.tickets[2].assignee.accountId = jira.selected; break;
            case 'jira-status': jira.tickets[2].status = jira.binding.statuses.intake[0]; break;
            case 'reopen': github.reopen(); jira.reopen(); break;
            case 'reset':
                cleanupFakes();
                jira.close();
                for (const directory of ['jira', 'office', 'codex', 'tmp']) rmSync(join(root, directory), { recursive: true, force: true });
                resetRoots();
                github = githubTriageFixture();
                jira = await jiraTriageFixture(join(root, 'jira'));
                break;
            case 'quit': line.close(); break;
            default: console.log(help);
        }
        if (selected !== 'quit') inspect(selected, 'after');
    }
} finally {
    line.close();
    cleanupFakes();
    jira.close();
    rmSync(root, { recursive: true, force: true });
}
