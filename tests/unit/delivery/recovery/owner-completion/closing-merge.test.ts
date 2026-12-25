import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { closingMerge } from '../../../../../server/delivery/recovery/owner-completion/closing-merge';
import { mergedIssue } from './merged-issue';

afterEach(cleanupFakes);
test.each(['reopened', 'ambiguous', 'different ticket', 'wrong repo', 'wrong base', 'unmerged', 'no commit',
    'no branch', 'before stop', 'different closure', 'early merge', 'merge at stop', 'later merge'])(
    'rejects closing evidence on %s', async change => {
        const { f, issue, event, pull } = mergedIssue('historical-validation');
        const closure = { node: issue.id, closedAt: issue.closedAt, reason: 'completed' };
        const stopped = change === 'before stop' ? issue.closedAt : '2026-12-04T12:00:00Z';
        if (change === 'reopened') event.__typename = 'ReopenedEvent';
        if (change === 'ambiguous') issue.timelineItems.nodes.push(event);
        if (change === 'different ticket') issue.number++;
        if (change === 'wrong repo') pull.repository = { nameWithOwner: 'other/repo' };
        if (change === 'wrong base') pull.baseRefName = 'other';
        if (change === 'unmerged') pull.merged = false;
        if (change === 'no commit') pull.mergeCommit.oid = '';
        if (change === 'no branch') pull.headRefName = '';
        if (change === 'different closure') event.createdAt = '2026-11-01T00:00:00Z';
        if (change === 'early merge') pull.mergedAt = '2026-12-03T00:00:00Z';
        if (change === 'merge at stop') pull.mergedAt = stopped;
        if (change === 'later merge') pull.mergedAt = '2026-12-06T00:00:00Z';
        const candidate = { head: 'a'.repeat(40), branch: 'codex/5-topic' };
        await expect(closingMerge(f.delivery, 5, closure, stopped, candidate)).rejects.toThrow(
            change === 'before stop' ? 'must follow the stop' : 'A verified closing merge');
    });
