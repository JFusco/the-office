import { closeSync, constants, fstatSync, lstatSync, openSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { WorkTime } from '../../src/shared';
import { digest, ownedPath } from '../store/readback-evidence';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import type { Store } from '../store/store';

type Owner = Pick<Store, 'dataRoot' | 'project'>;
const failure = 'The Office could not verify the original CI completion checkpoint';
function pathFor(store: Owner, id: string, name: string) {
    if (!/^[a-zA-Z0-9-]+$/.test(id)) throw Error(failure);
    return resolve(store.dataRoot, 'sessions', id, name);
}
function observed(store: Owner, id: string, name: string) {
    const path = pathFor(store, id, name), ownership = ownedPath(store, path);
    const read = readBoundedBytesNoFollowSync(path, 8 * 1024 * 1024, process.getuid?.());
    if (!('bytes' in read) || !isDeepStrictEqual(ownership, ownedPath(store, path)) ||
        ownership.at(-1)?.ino !== read.identity.ino || ownership.at(-1)?.dev !== read.identity.dev) throw Error(failure);
    return { seal: { path, ownership, identity: read.identity, sha256: read.sha256 }, bytes: read.bytes };
}
const inputs = (store: Owner, id: string) => ['assignment.json', 'provider.json', 'schema.json', 'capabilities.json']
    .map(name => observed(store, id, name).seal);

function assignmentIdentity(store: Owner, id: string) {
    const { seal, bytes } = observed(store, id, 'assignment-identity.json');
    return { seal, identity: JSON.parse(bytes.toString()) };
}

function receipt(store: Owner, work: WorkTime, session: string) {
    const id = work.id, checkpoint = observed(store, id, 'completed-output.json');
    const execution = observed(store, id, 'execution-completion.json'), output = observed(store, id, 'result.json');
    const result = JSON.parse(output.bytes.toString()), completion = JSON.parse(execution.bytes.toString());
    const { seal, identity } = assignmentIdentity(store, id);
    if (!session || work.sessionId !== session || !work.requestId || !work.claimId || work.stage !== 'ci-recovery' || work.role !== 'pm' ||
        identity.attemptId !== id || identity.requestId !== work.requestId || identity.role !== work.role ||
        identity.projectId !== store.project.id || identity.repository !== store.project.repository || identity.threadId !== session ||
        work.provider !== 'codex' || work.executionStatus !== 'completed' || result.session !== session ||
        result.provider !== work.provider || completion.session !== session || completion.workerId !== id ||
        completion.provider !== work.provider || completion.resultSha256 !== output.seal.sha256 ||
        checkpoint.bytes.toString() !== JSON.stringify(result.result)) throw Error(failure);
    return { version: 1, worker: id, request: work.requestId, project: store.project.id, repository: store.project.repository,
        claim: work.claimId, session, operation: 'office-ci-completion', inputs: inputs(store, id),
        identity: seal,
        checkpoint: checkpoint.seal, execution: execution.seal, output: output.seal };
}

/** Capture trusted inputs before dispatch. The worker has no checkpoint operation to perform. */
export function prepareCICheckpoint(store: Owner, id: string) {
    const before = inputs(store, id);
    let issuedIdentity: ReturnType<typeof assignmentIdentity>['seal'] | undefined;
    const bindIdentity = (issuedSha256: string) => {
        const { seal } = observed(store, id, 'assignment-identity.json');
        if (issuedIdentity || seal.sha256 !== issuedSha256) throw Error(failure);
        issuedIdentity = seal;
    };
    const write = (work: WorkTime | undefined, session: string, result: unknown) => {
        if (!work || work.id !== id || work.sessionId !== session || !issuedIdentity ||
            !isDeepStrictEqual(before, inputs(store, id)) ||
            !isDeepStrictEqual(issuedIdentity, observed(store, id, 'assignment-identity.json').seal)) throw Error(failure);
        const path = pathFor(store, id, 'completed-output.json');
        const fd = openSync(path, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o600);
        try {
            const original = fstatSync(fd);
            writeFileSync(fd, JSON.stringify(result));
            const proof = receipt(store, work, session);
            if (original.dev !== proof.checkpoint.identity.dev || original.ino !== proof.checkpoint.identity.ino ||
                proof.checkpoint.sha256 !== digest(result) || !isDeepStrictEqual(before, proof.inputs) ||
                !isDeepStrictEqual(issuedIdentity, proof.identity)) throw Error(failure);
            // Trust comes from the Office work record, never from a file supplied by the worker.
            writeFileSync(pathFor(store, id, 'office-checkpoint.json'), JSON.stringify(proof), { flag: 'wx', mode: 0o600 });
            work.ciCheckpointSha256 = digest(proof);
        } finally { closeSync(fd); }
    };
    return { bindIdentity, write };
}

export function verifyCICheckpoint(store: Owner & Pick<Store, 'db'>, work: WorkTime) {
    if (work.ciCheckpointSha256) {
        const saved = observed(store, work.id, 'office-checkpoint.json');
        if (!work.endedAt || saved.seal.sha256 !== work.ciCheckpointSha256 ||
            digest(receipt(store, work, work.sessionId)) !== work.ciCheckpointSha256) throw Error(failure);
        return;
    }
    // Old assignments without a checkpoint are still eligible for the existing independent audit.
    const key = [store.project.id, work.requestId, work.id] as const;
    if (store.db.prepare('SELECT 1 FROM ci_unsealed_checkpoints WHERE project=? AND job=? AND writer=?').get(...key))
        throw Error(failure);
    if (['office-checkpoint.json', 'completed-output.json'].some(name => lstatSync(pathFor(store, work.id, name), { throwIfNoEntry: false }))) {
        store.db.prepare('INSERT OR IGNORE INTO ci_unsealed_checkpoints(project,job,writer) VALUES(?,?,?)').run(...key);
        throw Error(failure);
    }
    const assignment = JSON.parse(observed(store, work.id, 'assignment.json').bytes.toString());
    if (assignment.officeCheckpoint !== undefined) throw Error(failure);
}
