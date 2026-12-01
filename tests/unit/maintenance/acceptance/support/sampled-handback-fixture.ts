import type { MaintenanceEditorSettlement, WorkTime } from '../../../../../src/shared';
import { parseProposalCommit } from '../../../../../server/maintenance/verification/git';
import type { BoundMaintenanceVerification } from '../../../../../server/maintenance/verification/verify-proposal';
import { readSampledJournal, startSampledJournal } from '../../../../../server/maintenance/publication/sampled-watch-journal';
import type { ProcessWitness } from '../../../../../server/maintenance/publication/process-generation';
import { handbackFixture } from './handback-fixture';

// A checkpoint starts with a returned editor. Store both sides of its evidence as a finished
// native worker row and the separately sealed metadata brackets on its actual private clone.
export async function sampledProposal(clean: (() => void)[]) {
    const fixture = handbackFixture(clean);
    const proposal = await fixture.proposal('fix: fixture proposal', 2);
    const { attempt } = proposal, editor = fixture.candidate.editor!;
    const now = fixture.store.clock.now().toISOString();
    const work: WorkTime = {
        id: attempt.workerId!, requestId: fixture.run.id, stage: 'proposal', role: 'developer', task: 'fixture', ticket: '',
        sessionId: 'fixture-session', provider: 'claude', model: 'fixture', effort: '', status: 'completed', executionStatus: 'completed',
        processId: 18, startedAt: now, endedAt: now, lastHeartbeatAt: now, elapsedMs: 1, queuedMs: 0,
        durationUncertain: false, inputTokens: null, outputTokens: null, reportedAt: '',
    };
    fixture.store.state.workLog = [work];
    fixture.store.save();
    const binding = editor.sampledWatch!;
    const writer = startSampledJournal(editor.root, binding);
    for (const phase of ['baseline', 'running', 'returned'] as const) {
        if (phase === 'running') writer.native('spawned', work.id, true);
        if (phase === 'returned') {
            writer.native('exited', work.id, true);
            writer.native('drained', work.id, true);
            writer.native('returned', work.id, true);
        }
        writer.begin(phase);
        writer.finish({ complete: true, linked: [], ended: [], unknown: false });
    }
    writer.close();
    const history = readSampledJournal(editor.root, binding);
    const whole: MaintenanceEditorSettlement = {
        outcome: 'not-observed', settled: true, window: 'whole', coverage: 'complete', payloads: [], observations: [], reasons: [],
        scans: history.samples, failedScans: 0, unrecognizedHolders: 0, holdersAtEnd: 0, startedAt: now, returnedAt: now, endedAt: now,
        sampledWatch: { version: 2, ...binding, workerId: work.id, journalSha256: history.journalSha256, possibleHolders: 0, remainingHolders: 0 },
    };
    return { ...fixture, ...proposal, editor, whole, work };
}

// Inject only the independent verification output. The import still reads the real commit
// bytes, fetches and checks the object, and performs the real compare-and-swap on the fixture.
type VerificationFixture = Pick<Awaited<ReturnType<typeof sampledProposal>>, 'head' | 'base' | 'editor' | 'execute' | 'run' | 'attempt' | 'branch'>;
export async function fixtureVerification(f: VerificationFixture): Promise<BoundMaintenanceVerification> {
    const { head, tree, messageSha256 } = parseProposalCommit(Buffer.from(await f.execute('git',
        ['cat-file', 'commit', f.head], { cwd: f.editor.worktree })), f.base, f.head);
    const digest = 'b'.repeat(64);
    return {
        runId: f.run.id, attemptId: f.attempt.id, branch: f.branch, base: f.base, head, tree, messageSha256,
        version: 1, outcome: 'passed', policyDigest: f.attempt.policyDigest, artifactSha256: digest, deltaSha256: digest,
        quarantineGitDir: f.editor.gitDir, checks: [], supply: {
            acceptancePolicyDigest: f.attempt.policyDigest, policyDigest: digest, inputsDigest: digest, bundleDigest: digest,
            indexDigest: digest, metadataDigest: digest, contentDigest: digest, materializationPolicyDigest: digest,
            materializationProof: { modulesDigest: digest, outputDigest: digest, isolationDigest: digest }, expiresAt: '2030-01-01T00:00:00.000Z',
        },
    };
}

export function fixtureWitness(): ProcessWitness {
    return {
        arm: async () => {},
        observe: async pids => ({ holders: pids.map(pid => pid + '@0000000000000001'), ended: [] }),
        close: async () => {},
    };
}
