import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent } from '../../../src/shared';
import type { EffectWriter } from '../../../src/contracts/write-identity';
import type { EffectOperation } from '../../store/effects';
import { Effects } from '../../store/effects';
import type { Store } from '../../store/store';
import type { InstallationTokens } from './installation-token';
import { privateIdentity } from './identity-runtime';
import { checkpointPublisher } from './checkpoint-publisher';
import { withWriteCredential } from './write-credential-scope';
import type { SelectedWriter } from './write-boundary';
import { WriteHeld } from './write-refusals';
import { overlappingAssignment } from '../pending-issue-assignment';

/** A stricter caller can require an already committed activation. This policy grants no route transition. */
export interface AppOnly {
    issuer: InstallationTokens;
    authorize(store: Store, current?: Readonly<EffectIntent>): EffectWriter;
}
export interface OriginalApp {
    issuer: InstallationTokens;
    original: EffectIntent;
    authenticate(intent: Readonly<EffectIntent>): void;
    checkpointTrial?: true;
}

export function requireIssuer(store: Store, issuer: InstallationTokens, writer: EffectWriter, checkpointTrial = false) {
    if (writer.principal !== 'app' || writer.grant.kind !== (checkpointTrial ? 'trial' : 'activation') || !writer.appId ||
        checkpointTrial && !checkpointPublisher(store, writer.operation) ||
        !issuer.forApp(writer.appId) || privateIdentity(store).tokens() !== issuer)
        throw new WriteHeld(writer.operation, 'the original installation issuer is unavailable');
}

/** Send through the existing Effects transaction. Never run fallback preflight or acquire an operator credential. */
export async function executeAppOnly<T, R>(store: Store, operation: EffectOperation<T, R>, selected: SelectedWriter,
    policy: AppOnly, check?: () => Promise<void>) {
    const { credential, writer } = selected;
    if (!writer || credential?.principal !== 'app' || credential.label !== 'app:' + writer.installationId)
        throw new WriteHeld(operation.operation, 'a qualified App is required');
    const assert = (intent?: Readonly<EffectIntent>) => {
        requireIssuer(store, policy.issuer, writer);
        if (!isDeepStrictEqual(writer, policy.authorize(store, intent)))
            throw new WriteHeld(operation.operation, 'the selected writer changed');
    };
    const bound = <V>(callback: () => Promise<V>) => withWriteCredential(credential, callback);
    assert(store.getEffect(operation.id));
    return new Effects(store).execute<T, R>({
        ...operation, writer,
        admit: () => { assert(); operation.admit?.(); },
        preflight: () => bound(async () => {
            assert(store.getEffect(operation.id));
            await operation.preflight();
            assert(store.getEffect(operation.id));
            await check?.();
        }),
        claim: intent => {
            try { assert(intent); } catch { return 'The required App writer or authorization changed before dispatch'; }
            return overlappingAssignment(store, intent) ?? operation.claim?.(intent);
        },
        dispatch: payload => bound(() => operation.dispatch(payload)),
        verify: (receipt, payload) => bound(() => operation.verify(receipt, payload)),
    });
}
