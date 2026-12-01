import { afterEach, expect, test } from 'vitest';
import { closingPull } from '../../../../../server/delivery/recovery/owner-completion/closing-pull';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test.each(['changed owner','reopened event','partial event','unrelated PR','changed target','different merger','partial merge'])('demands exact native evidence for %s', async fault => {
    const {f,job,event,pull,issue} = closedImplementation();
    if (fault === 'changed owner') issue.assignees.nodes = [{login:'new-owner'}];
    if (fault === 'reopened event') event.__typename = 'ReopenedEvent';
    if (fault === 'partial event') event.closer.mergeCommit.oid = '';
    if (fault === 'unrelated PR') pull.body = 'Closes #19';
    if (fault === 'changed target') pull.base.ref = 'dev';
    if (fault === 'different merger') pull.merged_by.login = 'other';
    if (fault === 'partial merge') pull.merged = false;
    await expect(closingPull(f.delivery,job)).rejects.toThrow();
    expect(f.state.mutations).toEqual([]);
});
