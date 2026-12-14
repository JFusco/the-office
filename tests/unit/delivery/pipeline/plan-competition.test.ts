import { afterEach, expect, test } from 'vitest';
import { checkPlanCompetition } from '../../../../server/delivery/pipeline/plan-competition';
import { BASE, cleanupFakes, HEAD } from '../support/fake-github';
import { planningFixture } from '../support/planning-fixture';

afterEach(cleanupFakes);

test.each(['clear', 'remote', 'missing', 'partial', 'moved', 'malformed', 'different issue',
    'closing directive', 'unrelated directive', 'incomplete inventory', 'missing PR body', 'local conflict', 'remote conflict'])(
    'requires complete PR and local and remote branch reads (%s)', async reason => {
        const { delivery, job, state } = planningFixture();
        const issue = { number: reason === 'different issue' ? 6 : 5, state: 'OPEN', url: state.issue.html_url,
            closedByPullRequestsReferences: { totalCount: 0, nodes: [] } };
        delivery.execute = async (cmd, args, options) => {
            expect(options?.readOnly).toBe(true);
            if (cmd === 'gh' && args[1] === 'graphql') return JSON.stringify({
                data: { repository: { nameWithOwner: delivery.store.project.repository, issue } },
                errors: reason === 'partial' ? [{}] : undefined,
            });
            if (cmd === 'gh') {
                expect(args).toEqual(['api', 'repos/' + delivery.store.project.repository + '/pulls?state=open&per_page=100',
                    '--paginate', '--slurp']);
                const pull = { number: 75, head: { ref: 'feature/renderer' } };
                if (reason === 'closing directive') return JSON.stringify([[{ ...pull, body: 'Closes #5' }]]);
                if (reason === 'unrelated directive') return JSON.stringify([[{ ...pull, body: 'Closes #51' }]]);
                if (reason === 'missing PR body') return JSON.stringify([[pull]]);
                if (reason === 'incomplete inventory') return JSON.stringify([[], null]);
                return '[[]]';
            }
            if (args[0] === 'for-each-ref') {
                if (reason === 'missing') return '';
                const ref = '\trefs/heads/' + job.branch;
                return BASE + ref + (reason === 'local conflict' ? '\n' + HEAD + ref : '');
            }
            const ref = '\trefs/heads/main';
            const target = (reason === 'moved' ? HEAD : BASE) + ref;
            const other = reason === 'malformed' ? 'truncated' : BASE + '\trefs/heads/feature/gh-' + (reason === 'remote' ? 5 : 51) + '-work';
            return target + '\n' + other + (reason === 'remote conflict' ? '\n' + HEAD + ref : '');
        };
        const result = checkPlanCompetition(delivery, job, 5);
        if (reason === 'clear' || reason === 'unrelated directive') await expect(result).resolves.toBeUndefined();
        else if (reason === 'incomplete inventory' || reason === 'missing PR body') await expect(result).rejects.toThrow(/inventory is incomplete/);
        else await expect(result).rejects.toThrow(/competing/);
    });
