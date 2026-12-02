import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { coveredIssueReadback } from '../../../../../server/delivery/closeout/covered-alert/issue-readback';
import { alertClosureNotice } from '../../../../../server/delivery/intake/dependabot/alert-issue';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('requires the saved writer and complete issue lifecycle on the same provider node', async () => {
    const f = providerFixture();
    f.assess();
    await f.poll();
    const read = coveredIssueReadback(f.delivery, f.record, f.issue.node_id),
        body = alertClosureNotice(f.record.alert, 'fixed');
    expect((await read.comment(body))?.id).toBe(301);
    f.comments[0].user.login = 'someone-else';
    await expect(read.comment(body)).rejects.toThrow();
    f.events.unshift({ event: 'reopened' });
    await expect(read.closure()).rejects.toThrow();
});
