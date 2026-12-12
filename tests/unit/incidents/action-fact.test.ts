import { expect, test } from 'vitest';
import { ActionFactSchema } from '../../../server/incidents/action-fact';
import { repairSubject } from '../../../server/incidents/subject-digest';

const projectId = 'project', binding = repairSubject({
    projectId, kind: 'job', id: 'stopped', episodeCount: 1, episode: 'one', stage: 'publish', stop: null, head: '',
});
const fact = { projectId, revision: 4, ...binding, basis: 'history', harper: true };

test('the observer accepts only typed facts with a complete subject binding', () => {
    expect(ActionFactSchema.parse(fact)).toEqual(fact);
    for (const change of [
        { projectId: '' }, { revision: 0 }, { revision: 1.5 }, { subject: '' }, { digest: binding.digest.slice(1) },
        { basis: 'fix' }, { harper: 'true' }, { message: 'provider text' }, { receipt: { source: 'untrusted' } },
    ]) {
        expect(ActionFactSchema.safeParse({ ...fact, ...change }).success).toBe(false);
    }
});
