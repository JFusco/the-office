import { resolve } from 'node:path';
import { dependencyPath } from '../dependencies/dependency-inputs';
import { dependencyHash } from '../dependencies/dependency-policy';
import type { SupplyEvidence } from '../dependencies/proposal-supply';
import { protectedBytes, pathsDisjoint, privateDirectory } from '../dependencies/protected-files';
import { ProposalVerificationHold } from './disposition';
import type { MaintenanceVerificationPolicy } from './policy';

export interface VerificationNativeInput { checkId: string; argument: string; path: string; assertCurrent(): void }

const unavailable = (): never => {
    throw new ProposalVerificationHold('supply', 'The qualified native dependency output has no exact read-only verification consumer');
};

/** Only the reviewed regular QA check can read the separately qualified exact output. */
export function verifyNativeConsumerDeclaration(policy: MaintenanceVerificationPolicy, supply: SupplyEvidence) {
    const approved = supply.materializationProof.native;
    const use = [policy.commitMessage, policy.lintStaged, ...policy.checks]
        .flatMap(check => check.args.filter(arg => arg.startsWith('@native/')).map(argument => ({ check, argument })));
    if (!approved) return use.length ? unavailable() : undefined;
    const useOnly = use[0];
    if (use.length !== 1 || !useOnly || !policy.checks.includes(useOnly.check) || useOnly.check.id !== approved.consumer.checkId ||
        useOnly.argument !== approved.consumer.argument || approved.consumer.argument !== `@native/${approved.relativeOutput}` ||
        !dependencyPath(approved.relativeOutput))
        return unavailable();
    return { approved, checkId: useOnly.check.id, argument: useOnly.argument };
}

export function bindVerificationNativeInput(policy: MaintenanceVerificationPolicy, supply: SupplyEvidence,
    paths: { project: string; scratch: string; home: string; supply: string }): VerificationNativeInput | undefined {
    const declaration = verifyNativeConsumerDeclaration(policy, supply);
    if (!declaration) return;
    const { approved, checkId, argument } = declaration;
    const root = privateDirectory(paths.supply);
    if (![paths.project, paths.scratch, paths.home].every(path => pathsDisjoint(path, root)))
        return unavailable();
    const path = resolve(root, 'dependency-materialization', 'native', approved.relativeOutput);
    const assertCurrent = () => {
        if (dependencyHash(protectedBytes(path, 128 * 1024 * 1024)) !== approved.digest) return unavailable();
    };
    assertCurrent();
    return { checkId, argument, path, assertCurrent };
}
