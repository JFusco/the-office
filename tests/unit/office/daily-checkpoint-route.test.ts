import { expect, test } from 'vitest';
import { dailyCheckpointRoute } from '../../../server/office/daily-checkpoint-route';

test.each([
    ['azure', 'second-azure', 'projects/second', 'mailbox'],
    ['azure', 'brain', 'projects/brain', 'mailbox'],
    ['github', 'brain', 'alternate/native', 'brain'],
    ['github', 'cms-field-vocabulary', 'alternate/vocabulary', 'cms'],
    ['github', 'accessibility-standards', 'JFusco/accessibility-standards', 'accessibility'],
    ['github', 'accessibility-standards', 'alternate/accessibility-standards', undefined],
    ['github', 'delivery-only', 'JFusco/accessibility-standards', undefined],
] as const)('%s %s in %s has daily route %s', (provider, id, repository, route) => {
    expect(dailyCheckpointRoute({ provider, id, repository })).toBe(route);
});
