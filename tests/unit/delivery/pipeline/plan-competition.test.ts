import { afterEach, expect, test } from 'vitest';
import { checkPlanCompetition, CompetingPlanWork } from '../../../../server/delivery/pipeline/plan-competition';
import { BASE, cleanupFakes, HEAD } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';

afterEach(cleanupFakes);

test.each([
    ['clear', 'clear'],
    ['remote', 'competing'],
    ['missing', 'unavailable'],
    ['partial', 'unavailable'],
    ['moved', 'unavailable'],
    ['malformed', 'unavailable'],
    ['different issue', 'unavailable'],
    ['closing directive', 'competing'],
    ['unrelated directive', 'clear'],
    ['unlinked PR', 'competing'],
    ['native link to issue', 'competing'],
    ['fork ticket branch', 'competing'],
    ['issue URL in title', 'competing'],
    ['issue URL in body', 'competing'],
    ['issue mention in title', 'competing'],
    ['ticket key in title', 'competing'],
    ['ticket key in body', 'competing'],
    ['different ticket key', 'clear'],
    ['ticket key inside a token', 'clear'],
    ['different issue URL and branch', 'clear'],
    ['other repository references', 'clear'],
    ['incomplete inventory', 'incomplete'],
    ['missing PR body', 'incomplete'],
    ['missing PR title', 'incomplete'],
    ['invalid PR title', 'incomplete'],
    ['missing PR head ref', 'incomplete'],
    ['invalid PR head ref', 'incomplete'],
    ['named PR after unrelated PR', 'competing'],
    ['named PR before unrelated PR', 'competing'],
    ['native link read failed', 'read failed'],
    ['local ticket branch with remote read failure', 'competing'],
    ['remote branch read failed', 'read failed'],
    ['local conflict', 'unavailable'],
    ['remote conflict', 'unavailable'],
])(
    'requires complete PR and local and remote branch reads (%s)', async (reason, outcome) => {
        const { delivery, job, state } = planningFixture();
        const { repository } = delivery.store.project;
        const issue = { number: reason === 'different issue' ? 6 : 5, state: 'OPEN', url: state.issue.html_url,
            closedByPullRequestsReferences: { totalCount: 0, nodes: [] } };
        delivery.execute = async (cmd, args, options) => {
            expect(options?.readOnly).toBe(true);
            if (cmd === 'gh' && args[2] === '--input') {
                const { pr } = JSON.parse(options!.input!).variables;
                if (pr === 75 && (reason === 'native link read failed' ||
                    reason === 'named PR after unrelated PR' || reason === 'named PR before unrelated PR'))
                    throw Error('Native link read failed');
                const target = reason === 'native link to issue' ? 5 : 51;
                const nodes = reason === 'unlinked PR' ? [] : [{ number: target, url: `https://github.com/${repository}/issues/${target}` }];
                return JSON.stringify({ data: { repository: { nameWithOwner: repository, pullRequest: {
                    number: pr, url: `https://github.com/${repository}/pull/${pr}`,
                    closingIssuesReferences: { nodes, pageInfo: { hasNextPage: false } },
                } } } });
            }
            if (cmd === 'gh' && args[1] === 'graphql') return JSON.stringify({
                data: { repository: { nameWithOwner: repository, issue } },
                errors: reason === 'partial' ? [{}] : undefined,
            });
            if (cmd === 'gh') {
                expect(args).toEqual(['api', 'repos/' + repository + '/pulls?state=open&per_page=100',
                    '--paginate', '--slurp']);
                const pull = { number: 75, head: { ref: 'feature/renderer' }, title: 'Update renderer' };
                if (reason === 'closing directive') return JSON.stringify([[{ ...pull, body: 'Closes #5' }]]);
                if (reason === 'unrelated directive') return JSON.stringify([[{ ...pull, body: 'Closes #51' }]]);
                if (reason === 'unlinked PR' || reason === 'native link to issue') return JSON.stringify([[{ ...pull, body: null }]]);
                if (reason === 'fork ticket branch') return JSON.stringify([[{ ...pull, head: { ref: 'contrib/gh-5-work' }, body: null }]]);
                if (reason === 'issue URL in title') return JSON.stringify([[{ ...pull, title: `Related to ${issue.url}.`, body: null }]]);
                if (reason === 'issue URL in body') return JSON.stringify([[{ ...pull, body: `See [the issue](${issue.url}#issuecomment-10).` }]]);
                if (reason === 'issue mention in title') return JSON.stringify([[{ ...pull, title: 'Related to #5', body: null }]]);
                if (reason === 'ticket key in title') return JSON.stringify([[{ ...pull, title: 'Restore scanner for GH-5', body: null }]]);
                if (reason === 'ticket key in body') return JSON.stringify([[{ ...pull, body: 'Restore scanner for (gh-5).' }]]);
                if (reason === 'different ticket key') return JSON.stringify([[{ ...pull, title: 'Restore scanner for GH-51', body: null }]]);
                if (reason === 'ticket key inside a token') return JSON.stringify([[{ ...pull, body: 'See XGH-5, GH-5x and prior-GH-5.' }]]);
                if (reason === 'different issue URL and branch') return JSON.stringify([[{ ...pull, head: { ref: 'contrib/gh-51-work' },
                    body: `See https://github.com/${repository}/issues/51.` }]]);
                if (reason === 'other repository references') return JSON.stringify([[{ ...pull,
                    body: 'See other/repo#5 and https://github.com/other/repo/issues/5.' }]]);
                if (reason === 'missing PR body') return JSON.stringify([[pull]]);
                const unrelated = { ...pull, body: null };
                if (reason === 'missing PR title') return JSON.stringify([[{ ...unrelated, title: undefined }]]);
                if (reason === 'invalid PR title') return JSON.stringify([[{ ...unrelated, title: 5 }]]);
                if (reason === 'missing PR head ref') return JSON.stringify([[{ ...unrelated, head: {} }]]);
                if (reason === 'invalid PR head ref') return JSON.stringify([[{ ...unrelated, head: { ref: ' ' } }]]);
                const named = { ...unrelated, number: 76, title: 'Related to #5' };
                if (reason === 'named PR after unrelated PR') return JSON.stringify([[unrelated, named]]);
                if (reason === 'named PR before unrelated PR') return JSON.stringify([[named, unrelated]]);
                if (reason === 'native link read failed') return JSON.stringify([[unrelated]]);
                if (reason === 'incomplete inventory') return JSON.stringify([[], null]);
                return '[[]]';
            }
            if (args[0] === 'for-each-ref') {
                if (reason === 'missing') return '';
                const ref = '\trefs/heads/' + job.branch;
                if (reason === 'local ticket branch with remote read failure')
                    return BASE + ref + '\n' + BASE + '\trefs/heads/feature/gh-5-work';
                return BASE + ref + (reason === 'local conflict' ? '\n' + HEAD + ref : '');
            }
            if (reason === 'remote branch read failed' || reason === 'local ticket branch with remote read failure')
                throw Error('Remote branch read failed');
            const ref = '\trefs/heads/main';
            const target = (reason === 'moved' ? HEAD : BASE) + ref;
            const other = reason === 'malformed' ? 'truncated' : BASE + '\trefs/heads/feature/gh-' + (reason === 'remote' ? 5 : 51) + '-work';
            return target + '\n' + other + (reason === 'remote conflict' ? '\n' + HEAD + ref : '');
        };
        const result = checkPlanCompetition(delivery, job, 5);
        if (outcome === 'clear') await expect(result).resolves.toBeUndefined();
        else if (outcome === 'competing') await expect(result).rejects.toBeInstanceOf(CompetingPlanWork);
        else {
            const message = outcome === 'incomplete' ? /inventory is incomplete/ : outcome === 'read failed' ? /read failed/ : /competing/;
            await expect(result).rejects.toThrow(message);
            await expect(result).rejects.not.toBeInstanceOf(CompetingPlanWork);
        }
    });
