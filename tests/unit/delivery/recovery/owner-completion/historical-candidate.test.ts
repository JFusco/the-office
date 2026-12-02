import { afterEach, expect, test } from 'vitest';
import { verifyHistoricalCandidate } from '../../../../../server/delivery/recovery/owner-completion/historical-candidate';
import { cleanupFakes } from '../../support/fake-github';
import { historicalFixture } from './historical-fixture';

afterEach(cleanupFakes);

test.each(['original', 'ticket only', 'snapshot', 'wrong worker path', 'user session', 'assistant branch', 'reversed', 'duplicate heading'])(
    'matches historical candidate fields in their original prompt positions: %s', fault => {
        const {f, job, entries} = historicalFixture(1), {worker, rows, lines, user, assistant} = entries[0];
        if (fault === 'ticket only') { lines[5] += JSON.stringify(lines[3]); lines[3] = 'Another task'; }
        if (fault === 'snapshot') lines[6] = lines[6].replace(job.candidateBase!, 'f'.repeat(40));
        if (fault === 'wrong worker path') lines[10] = lines[10].replace(worker.id, crypto.randomUUID());
        if (fault === 'user session') user.sessionId = crypto.randomUUID();
        if (fault === 'assistant branch') assistant.gitBranch = 'other';
        if (fault === 'reversed') rows.reverse();
        if (fault === 'duplicate heading') lines.push(lines[1]);
        user.message.content = lines.join('\n');
        const check = () => verifyHistoricalCandidate(f.store, job, worker, rows);
        if (fault === 'original') expect(check).not.toThrow();
        else expect(check).toThrow(/historical/i);
    });
