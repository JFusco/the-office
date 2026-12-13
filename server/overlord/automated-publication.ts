import { isDeepStrictEqual } from 'node:util';
import { workKey, type EffectIntent } from '../../src/shared';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { privateIdentity } from '../github/identity/identity-runtime';
import { withWriteCredential } from '../github/identity/write-credential-scope';
import { command } from '../workers/process';
import { ownsFollow } from './follow-ownership';
import { publicationReader, type PublicationInput } from './publication-evidence';
import { publicationIdentity } from './publication-identity';
import { project } from './read-checkpoint';
import { repairWriter } from './repair-activation';
import { repairPublisher } from './repair-publisher';
import { requireProof, sha } from './trial-github';
import { trialAction, trialBefore, trialReadback, trialReceipt } from './trial-proof';

export { approvedBot } from './publication-identity';
export { publicationEvidence } from './publication-evidence';

interface Publication extends PublicationInput {
    id: string; claim: string; repair: string; source: string; current(): boolean; recheck(): Promise<boolean>;
}

/** The stage claim changes after a restart. The case, original attempt and provider intent never do. */
export async function publishApproved(input: Publication, execute = command): Promise<{ record: string }> {
    const { store, data, id, claim, hook, repositoryId, source } = input;
    const route = trialAction(id, input.action), action = route.payload;
    const [owner] = store.activeClaims();
    requireProof(owner && owner.id === claim && ownsFollow(owner, input.repair) && sha(source));
    const { repair } = input, original = store.getEffect(id);
    const identity = publicationIdentity(store, data, repositoryId, hook, execute);
    const { bot, issuer } = identity;
    const { provider, observe } = publicationReader(input, bot, execute);
    const owns = () => {
        identity.check(route);
        return isDeepStrictEqual(store.activeClaims(), [owner]);
    };
    const enabled = () => owns() && !store.state.paused && !store.state.draining && input.current() &&
        !store.db.prepare(`SELECT 1 FROM effects WHERE id<>? AND (status IN ('prepared','dispatching','uncertain')
            OR (work_key=? AND json_extract(body,'$.operation')=? AND json_extract(body,'$.dispatchedAt')<>'')) LIMIT 1`)
            .get(id, workKey(owner.work), route.operation);
    const fresh = !original || original.status === 'prepared';
    requireProof(owns());
    if (fresh) {
        requireProof(enabled() && (!original || !original.dispatchedAt && !original.verifiedAt && original.receipt === null));
        repairWriter(store, bot, privateIdentity(store).config()!, route, id);
    }
    const before = original ? trialBefore(bot, action, (original.expectedState as { before?: unknown })?.before)
        : (await observe()).before;
    const branch = 'branch' in action ? action.branch : 'branch' in before ? before.branch : undefined;
    requireProof((!('base' in before) || before.base === source) &&
        (action.kind === 'issue' || branch && /^codex\/[1-9]\d*-repair-[a-f0-9]{12}$/.test(branch) && branch.endsWith(repair.slice(0, 12))));
    const expected = { before, source, ...(action.kind === 'push' ? { pushHook: hook } : {}) };
    const readBack = async (row: Readonly<EffectIntent>) => {
        requireProof(owns() && row.id === id && row.dispatchedAt && isDeepStrictEqual(store.getEffect(id), row));
        const answer = await provider.readBack(action, row);
        requireProof(owns() && isDeepStrictEqual(store.getEffect(id), row));
        return trialReadback(bot, row, action, answer, store.clock.now());
    };
    const publish = repairPublisher<{ record: string }>({ store, project: project.id, bot, issuer, enabled, owns }, {
        async preflight() {
            const observed = await observe();
            requireProof(observed.base === source && isDeepStrictEqual(observed.before, before));
        },
        async credentialCheck() {
            // Keep the Office and reviewer recheck outside the installation credential's scope.
            requireProof(await withWriteCredential(operatorRollbackCredential(), () => input.recheck()) && enabled());
            await provider.credentialCheck(action);
        },
        dispatch: async () => trialReceipt(action, await provider.dispatch(action)),
        async verify(_, receipt) {
            const row = store.getEffect(id);
            requireProof(row?.status === 'dispatching' && isDeepStrictEqual(row.receipt, receipt));
            return readBack(row);
        },
        readBack: (_, row) => readBack(row),
    });
    const receipt = await publish(store, { id, repair, attempt: original?.attemptId ?? claim, action, expected });
    const final = store.getEffect(id);
    requireProof(owns() && final?.status === 'verified');
    return trialReadback(bot, final, action, { verified: true, receipt, qualification: final.qualification }, new Date(final.verifiedAt)).receipt;
}
