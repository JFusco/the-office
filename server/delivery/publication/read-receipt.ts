import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { currentAssignment } from '../../workers/assignment-context';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

/** Open the owned evidence receipt for one logical read, including any retries. */
export function openPublicationReadReceipt(store: Store, job: TicketJob, root: string) {
    const id = `publication-read-${randomUUID()}`;
    const path = resolve(root, `${id}.json`);
    const assignment = currentAssignment();
    const claim = structuredClone(assignment?.claim || null);
    const lane = assignment?.lane || null;
    const original = claim && store.db.prepare("SELECT body FROM work_claims WHERE id=? AND status='running'").get(claim.id) as { body: string } | undefined;
    const assignedDraft = job.stage === 'draft' && lane === 'delivery' && claim?.lane === 'delivery' && claim.stage === 'draft' &&
        claim.work.projectId === store.project.id && claim.work.kind === 'delivery' && claim.work.id === job.id && original && isDeepStrictEqual(JSON.parse(original.body), claim);
    // Only the original live draft assignment can bind the receipt to a claim.
    const session = assignedDraft ? claim.id : '';

    return {
        claim,
        lane,
        save(proof: { attempts: { outcome: string }[] }) {
            const body = JSON.stringify(proof, null, 2);
            writeFileSync(path, body, { mode: 0o600 });
            store.db.prepare('INSERT INTO attempts(id,ticket,stage,status,session,body) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,body=excluded.body')
                .run(id, job.key, 'publication-read', proof.attempts.at(-1)!.outcome, session, body);
        },
    };
}
