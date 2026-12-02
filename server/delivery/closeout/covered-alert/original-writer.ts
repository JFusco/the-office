import { actionInventory } from './action-inventory';
import { lstatSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob, WorkTime } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { digest, ownedPath, sha, terminationObservation } from '../../../store/readback-evidence';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { completedResult, offlineNativeEvidence } from '../../../workers/worker-completion';
import { retiredStageClaim } from '../../recovery/published-target/retired-claim';
import { originalClaims } from './original-claims';

const identifier = /^[a-zA-Z0-9-]{1,100}$/;
const commitSha = /^[a-f0-9]{40}$/;
const requireProof: (ok: unknown, reason: string) => asserts ok = (ok, reason) => {
    if (!ok) throw new Error(reason);
};

type WriterStore = Pick<Store, 'db' | 'dataRoot' | 'clock' | 'project' | 'state'>;
type SessionRoots = { claude: string; codex: string };

/** Read the original blocked verdict as an observation. Stage acceptance remains with its original worker. */
export function originalWriter(
    store: WriterStore,
    job: TicketJob,
    roots?: SessionRoots
) {
    return readOriginalWriter(store, job, originalClaims(store, job), roots);
}

/** Identify the covering pull for recovery protection while preceding claims await reconciliation. */
export function originalWriterPull(store: WriterStore, job: TicketJob, worker: WorkTime, roots?: SessionRoots): number {
    const claim = retiredStageClaim(store, job, 'implement', worker.claimId);
    return readOriginalWriter(store, job, { worker, claim, admissions: undefined }, roots).pr;
}

function readOriginalWriter(
    store: WriterStore,
    job: TicketJob,
    { worker, claim, admissions }: ReturnType<typeof originalClaims>,
    roots?: SessionRoots
) {
    requireProof(
        identifier.test(job.id) &&
            identifier.test(worker.id) &&
            identifier.test(worker.sessionId) &&
            worker.claimId === claim.id &&
            worker.requestId === job.id &&
            worker.ticket === job.key &&
            worker.role === 'developer' &&
            worker.lane === 'delivery' &&
            worker.stage === 'github-implement' &&
            worker.provider === 'codex' &&
            worker.endedAt,
        'Unbound original implementation worker.'
    );
    const termination = terminationObservation(store, worker);
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    function readArtifact(store: Pick<Store, 'dataRoot'>, path: string) {
        const ownership = ownedPath(store, path);
        const read = readBoundedBytesNoFollowSync(path, 8 * 1024 * 1024), leaf = ownership.at(-1)!;
        requireProof(
            'bytes' in read && read.identity.dev === leaf.dev && read.identity.ino === leaf.ino &&
                isDeepStrictEqual(ownership, ownedPath(store, path)),
            'Original evidence is unavailable or was replaced.'
        );
        return { bytes: read.bytes, file: { path, ownership, sha256: read.sha256 } };
    }
    const saved = (name: string) => JSON.parse(readArtifact(store, resolve(dir, name)).bytes.toString());
    const issued = saved('assignment.json'),
        id = saved('assignment-identity.json'),
        binding = issued.writerBinding;
    const outputs = resolve(store.dataRoot, 'ticket-work', job.id, 'writer-checks-' + worker.id);
    requireProof(
        issued.id === worker.id &&
            issued.claimId === claim.id &&
            isDeepStrictEqual(issued.work, claim.work) &&
            issued.stage === worker.stage &&
            issued.scope?.worktree === job.worktree &&
            issued.scope.repository === store.project.repository &&
            id.attemptId === worker.id &&
            id.threadId === worker.sessionId &&
            id.requestId === job.id &&
            id.projectId === store.project.id &&
            id.repository === store.project.repository &&
            id.role === worker.role &&
            binding?.claim === claim.id &&
            digest(binding) === worker.writerRouteSha256 &&
            binding.route?.ticket === job.key &&
            binding.route.job === job.id &&
            binding.route.repository === store.project.repository &&
            binding.route.project === store.project.id &&
            binding.cwd === job.worktree &&
            binding.head === job.candidateBase &&
            binding.branch === job.branch &&
            binding.outputs === outputs &&
            binding.outputIdentity === digest(ownedPath(store, outputs)),
        'The original assignment or retained directory changed.'
    );
    const native = offlineNativeEvidence(store, worker, job.worktree, roots, true);
    const bytes = readBoundedBytesNoFollowSync(native.file.path, 8 * 1024 * 1024);
    requireProof('bytes' in bytes && bytes.sha256 === native.file.sha256, 'The native transcript changed.');
    const records = bytes.bytes
        .toString('utf8')
        .trimEnd()
        .split('\n')
        .map((line) => JSON.parse(line));
    const terminal = records.at(-1),
        messages = records.filter((r) => r.type === 'response_item' && r.payload.type === 'message');
    const prompt = messages
        .filter((r) => r.payload.role === 'user')
        .map((r) => r.payload.content.map((part: { text?: string }) => part.text || '').join(''));
    const last = messages.filter((r) => r.payload.role === 'assistant' && r.payload.phase === 'final_answer');
    const raw = terminal?.payload?.last_agent_message;
    requireProof(
        terminal?.type === 'event_msg' &&
            terminal.payload.type === 'task_complete' &&
            records.filter((r) => r.type === 'event_msg' && r.payload.type === 'task_complete').length === 1 &&
            typeof raw === 'string' &&
            last.length === 1 &&
            last[0].payload.content.length === 1 &&
            last[0].payload.content[0].text === raw &&
            prompt.some((text) =>
                [worker.id, job.id, job.key, job.worktree, job.candidateBase].every((v) => !!v && text.includes(v))
            ),
        'The terminal response does not match the issued implementation.'
    );
    const result: StageResult = JSON.parse(raw);
    const accepted = job.steps[0];
    requireProof(
        result.outcome === 'blocked' &&
            !result.prId &&
            result.commit === job.candidateBase &&
            result.worktree === job.worktree &&
            result.branch === job.branch &&
            (!result.qaRunDir || result.qaRunDir === outputs) &&
            Array.isArray(result.evidence) &&
            Array.isArray(result.receipts) &&
            result.receipts.every((r: { verified?: boolean; uncertain?: boolean }) => r.verified === true && r.uncertain === false),
        'Original blocked result has unexplained work or receipts.'
    );
    const sealed = accepted ? completedResult(store, worker) : undefined;
    if (accepted) {
        requireProof(
            job.steps.length === 1 &&
                accepted.stage === 'implement' &&
                accepted.workerId === worker.id &&
                accepted.boundWriterSha256 === worker.writerRouteSha256 &&
                accepted.nativeResultSha256 === digest(result) &&
                isDeepStrictEqual(result, accepted.result) &&
                sealed &&
                worker.status === 'blocked',
            'Accepted worker and native evidence disagree.'
        );
    } else {
        const error = saved('error.json');
        requireProof(
            worker.status === 'failed' &&
                !worker.executionStatus &&
                error.provider === worker.provider &&
                error.session === worker.sessionId &&
                error.error === 'Error: The original worker PR proposal filename is required',
            'Unaccounted worker failure.'
        );
    }
    const prefix = 'https://github.com/' + store.project.repository + '/pull/';
    const observations = result.evidence.filter(
        (e) =>
            typeof e.url === 'string' &&
            e.url.startsWith(prefix) &&
            /^[1-9]\d*$/.test(e.url.slice(prefix.length)) &&
            (accepted ? e.kind === 'pr-read' || e.kind === 'provider' : e.kind === 'pr')
    );
    requireProof(observations.length === 1, 'Missing a unique same-repository covering PR observation.');
    const reference = observations[0], suffix = relative(outputs, reference.path);
    requireProof(
        reference.path === resolve(reference.path) && suffix && suffix !== '..' && !suffix.startsWith('..' + sep) &&
            !isAbsolute(suffix) && commitSha.test(reference.commit),
        'The PR observation must be an owned worker output.'
    );
    const pr = Number(reference.url.slice(prefix.length));
    requireProof(Number.isSafeInteger(pr), 'Invalid covering pull number.');
    const files: ReturnType<typeof readArtifact>['file'][] = [];
    let observation: ReturnType<typeof readArtifact> | undefined;
    function inventory(directory: string) {
        const ownership = ownedPath(store, directory);
        for (const name of readdirSync(directory).sort()) {
            const path = resolve(directory, name);
            if (lstatSync(path).isDirectory()) inventory(path);
            else {
                const artifact = readArtifact(store, path);
                files.push(artifact.file);
                if (path === reference.path) observation = artifact;
            }
        }
        requireProof(isDeepStrictEqual(ownership, ownedPath(store, directory)), 'Original evidence directory changed.');
    }
    inventory(outputs);
    requireProof(observation && binding.outputIdentity === digest(ownedPath(store, outputs)), 'Missing retained PR observation.');
    if (sealed) {
        const envelope = JSON.parse(sealed.bytes.toString('utf8'));
        requireProof(
            envelope.session === worker.sessionId &&
                envelope.provider === worker.provider &&
                envelope.writerRouteSha256 === worker.writerRouteSha256 &&
                isDeepStrictEqual(envelope.result, result),
            'The sealed worker result or writer binding changed.'
        );
        const checks = result.evidence
            .filter((e) => e.kind === 'checks' || (binding.route.stage === 'implement' && (e.kind === 'pr' || e.kind === 'pr-read')))
            .map((e) => {
                const file = files.find((f) => f.path === e.path);
                requireProof(
                    file && e.commit === result.commit && commitSha.test(e.commit) &&
                        (e.kind !== 'pr' || e.path === resolve(outputs, 'pr.json')) &&
                        (e.kind !== 'pr-read' || relative(outputs, e.path).toLowerCase() !== 'pr.json'),
                    'Missing or substituted sealed worker check.'
                );
                return { kind: e.kind, head: e.commit, file };
            });
        requireProof(isDeepStrictEqual(checks, envelope.checks), 'The sealed worker checks changed.');
    }
    let observedOpen = false, cited = reference.commit;
    if (accepted) {
        const contents = observation.bytes.toString('utf8');
        let pull;
        try {
            const artifact = JSON.parse(contents);
            if (typeof artifact?.stdout === 'string') {
                if (artifact.exit === 0) pull = JSON.parse(artifact.stdout);
            } else if (reference.kind === 'pr-read') pull = artifact;
        } catch {
            // The worker can also retain the four-column merged PR read.
            const fields = contents.trimEnd().split('\t');
            if (reference.kind === 'pr-read' && fields.length === 4 && fields[0] === String(pr) && fields[2] === 'MERGED')
                pull = { number: pr, url: fields[1], state: fields[2], mergeCommit: fields[3] };
        }
        const samePull = pull?.number === pr && pull.url === reference.url;
        const openOnTarget = samePull && pull.state === 'OPEN' && pull.baseRefName === store.project.target;
        if (reference.kind === 'pr-read') {
            const observed = openOnTarget ? pull.headRefOid :
                samePull && pull.state === 'MERGED' && (pull.baseRefName === undefined || pull.baseRefName === store.project.target)
                    ? pull.mergeCommit?.oid ?? pull.mergeCommit : undefined;
            requireProof(typeof observed === 'string' && commitSha.test(observed), 'The sealed PR read does not identify the covering pull and commit.');
            cited = observed;
            observedOpen = openOnTarget;
        } else {
            observedOpen = openOnTarget && pull.headRefOid === cited;
        }
    }
    const commands = records
        .filter((r) => r.type === 'event_msg' && r.payload.type === 'item_completed' && r.payload.item.type === 'CommandExecution')
        .map((r) => r.payload.item);
    requireProof(
        commands.length > 0 &&
            commands.every(
                (c) =>
                    (c.cwd === job.worktree || c.cwd === pathToFileURL(job.worktree).href) &&
                    Number.isInteger(c.exit_code) &&
                    ['completed', 'failed'].includes(c.status)
            ),
        'Unaccounted original command or process.'
    );
    return {
        worker: worker.id,
        claim: claim.id,
        ...(admissions ? { admissions } : {}),
        session: worker.sessionId,
        resultDigest: sha(raw),
        native: native.file.sha256,
        pr,
        cited,
        accepted: !!accepted,
        observedOpen,
        evidence: digest({
            files,
            ...(sealed ? { sealedResult: sealed.sha256 } : {}),
            native: native.file,
            group: termination.processGroupId,
            ...(admissions ? { admissions } : {}),
            claim,
            assignment: readArtifact(store, resolve(dir, 'assignment.json')).file,
            identity: readArtifact(store, resolve(dir, 'assignment-identity.json')).file
        }),
        commands: commands.length,
        actions: actionInventory(records),
        retained: files.map((f) => f.sha256)
    };
}
