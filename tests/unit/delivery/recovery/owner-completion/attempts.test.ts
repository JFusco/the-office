import { afterEach, expect, test } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { settledAttempts } from '../../../../../server/delivery/recovery/owner-completion/attempts';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test('binds both sides of every retired claim to native writer receipts and unchanged-base restarts', () => {
    const {f,job,work,nextAttempt} = closedImplementation(), last = nextAttempt();
    const proof = settledAttempts(f.store,job);
    expect(proof.map(a => [a.worker,a.claim])).toEqual([[work.id,work.claimId],[last.id,last.claimId]]);
    expect(proof[0].receipts.assignment).toMatch(/^[a-f0-9]{64}$/);
    f.store.state.workLog!.pop();
    expect(() => settledAttempts(f.store,job)).toThrow('Attempt 2');
});

test.each(['unaccepted output','missing assignment','abandoned changes','no refusal','active process'])('retains prior attempt with %s', fault => {
    const {f,job,work,dir,nextAttempt} = closedImplementation(); nextAttempt();
    if (fault === 'unaccepted output') writeFileSync(resolve(dir,'unaccepted-result.json'),'{}');
    if (fault === 'missing assignment') writeFileSync(resolve(dir,'assignment.json'),'{}');
    if (fault === 'abandoned changes') job.writerRestarts![0].ref = 'refs/office/salvage/kept';
    if (fault === 'no refusal') delete work.quotaRefusal;
    if (fault === 'active process') delete work.processId;
    expect(() => settledAttempts(f.store,job)).toThrow(/Attempt 1 of 2/);
});

test('a malformed historical refusal cannot prove the writer stopped before using tools', () => {
    const {f,job,work} = closedImplementation();
    Object.assign(work.quotaRefusal!, {replaySafe:'false'});
    expect(() => settledAttempts(f.store,job)).toThrow(/Attempt 1 of 1: missing saved proof/);
    expect(job.status).toBe('blocked');
});
