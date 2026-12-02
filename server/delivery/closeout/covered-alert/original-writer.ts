import { actionInventory } from './action-inventory';
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { workKey, type TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { digest, ownedPath, sha, terminationObservation } from '../../../store/readback-evidence';
import { readBoundedBytesNoFollowSync, readBoundedNoFollowSync } from '../../../store/owned-artifact';
import { completedExecution, offlineNativeEvidence } from '../../../workers/worker-completion';
import { retiredStageClaim } from '../../recovery/published-target/retired-claim';

const identifier = /^[a-zA-Z0-9-]{1,100}$/;
const requireProof: (ok: unknown, reason: string) => asserts ok = (ok, reason) => {
    if (!ok) throw new Error(reason);
};

/** Read the original blocked verdict as an observation. Stage acceptance remains with its original worker. */
export function originalWriter(
    store: Pick<Store, 'db' | 'dataRoot' | 'clock' | 'project' | 'state'>,
    job: TicketJob,
    roots?: { claude: string; codex: string }
) {
    const claims = store.db
        .prepare('SELECT id FROM work_claims WHERE work_key=?')
        .all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { id: string }[];
    const workers = (store.state.workLog ?? []).filter((w) => w.requestId === job.id || claims.some((c) => c.id === w.claimId));
    requireProof(
        claims.length === 1 && workers.length === 1 && !job.writerRestarts?.length,
        'Additional or missing original attempts require reconciliation.'
    );
    const worker = workers[0],
        claim = retiredStageClaim(store, job, 'implement', claims[0].id);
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
        const read = readBoundedNoFollowSync(path, 8 * 1024 * 1024, { singleLink: true });
        requireProof('text' in read && isDeepStrictEqual(ownership, ownedPath(store, path)), 'Original evidence was replaced.');
        return { bytes: read.text, file: { path, ownership, sha256: read.sha256 } };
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
    const result = JSON.parse(raw),
        accepted = job.steps[0];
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
    if (accepted) {
        requireProof(
            job.steps.length === 1 &&
                accepted.stage === 'implement' &&
                accepted.workerId === worker.id &&
                accepted.boundWriterSha256 === worker.writerRouteSha256 &&
                accepted.nativeResultSha256 === digest(result) &&
                isDeepStrictEqual(result, accepted.result) &&
                completedExecution(store, worker) &&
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
        (e: { url?: string; kind?: string }) =>
            typeof e.url === 'string' &&
            e.url.startsWith(prefix) &&
            /^[1-9]\d*$/.test(e.url.slice(prefix.length)) &&
            (e.kind === 'pr' || e.kind === 'provider')
    );
    requireProof(
        observations.length === 1 && dirname(observations[0].path) === outputs && /^[a-f0-9]{40}$/.test(observations[0].commit),
        'Missing a unique same-repository covering PR observation.'
    );
    const pr = Number(observations[0].url.slice(prefix.length));
    requireProof(Number.isSafeInteger(pr), 'Invalid covering pull number.');
    const files = readdirSync(outputs)
        .sort()
        .map((name) => readArtifact(store, resolve(outputs, name)).file);
    requireProof(
        files.some((f) => f.path === observations[0].path),
        'Missing retained PR observation.'
    );
    let observedOpen = false;
    if (accepted) {
        try {
            const artifact = JSON.parse(readArtifact(store, observations[0].path).bytes.toString());
            const pull = JSON.parse(artifact.stdout);
            observedOpen =
                artifact.exit === 0 &&
                pull.number === pr &&
                pull.url === observations[0].url &&
                pull.headRefOid === observations[0].commit &&
                pull.state === 'OPEN' &&
                pull.baseRefName === store.project.target;
        } catch {
            /* A non-JSON observation can still cite the exact landed SHA. */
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
        session: worker.sessionId,
        resultDigest: sha(raw),
        native: native.file.sha256,
        pr,
        cited: String(observations[0].commit),
        accepted: !!accepted,
        observedOpen,
        evidence: digest({
            files,
            native: native.file,
            group: termination.processGroupId,
            claim,
            assignment: readArtifact(store, resolve(dir, 'assignment.json')).file,
            identity: readArtifact(store, resolve(dir, 'assignment-identity.json')).file
        }),
        commands: commands.length,
        actions: actionInventory(records),
        retained: files.map((f) => f.sha256)
    };
}
