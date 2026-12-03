import { createHash } from 'node:crypto';
import { closeSync, fstatSync, lstatSync, openSync, writeFileSync } from 'node:fs';
import type { WorkflowLogInput, WorkflowLogOwner } from '../../../../src/contracts/workflow-log-input';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { auditGhOptions, logArchiveLimit, supportedGh } from '../../recovery/workflow-audit/transport';
import { ghLaunchProfile, ProfileGap } from './launch-profile';
import { checkPrivateLogFile, logDestination, UnsafeLogDirectory } from './destination';
import { receiptSchema, type LogReceipt, type ReceiptReason } from './receipt';

/** Only the caller that saved this reservation calls capture. A failed receipt save leaves a reservation. */
export async function captureWorkflowLog(delivery: GitHubDelivery, owner: WorkflowLogOwner, candidate?: string): Promise<WorkflowLogInput> {
    const { store } = delivery, cwd = store.project.repo;
    let paths: ReturnType<typeof logDestination>;
    try { paths = logDestination(store.dataRoot, owner, true); }
    catch (error) {
        // The privacy check refused this exact reservation before the first launch or artifact open.
        // Keep its outcome on the job. Other failures retain the incomplete reservation.
        if (error instanceof UnsafeLogDirectory) return { version: 1, state: 'refused', owner, reason: 'unsafe-destination' };
        throw error;
    }
    const receipt: LogReceipt = { version: 1, owner, destination: 'attempt-logs.zip', profile: 'github.com-raw-attempt-logs-v1',
        implicitGhCache: 'unobserved', soleWriter: 'undetermined', disposition: 'unknown', reason: 'observation-incomplete', before: 'unobserved' };
    // Writer comparison can normalize a thrown hook to an incomplete byte observation. Keep the first
    // privacy failure for the entire invocation, including after the runner closes its descriptor.
    let privacyFailure: { error: unknown } | undefined;
    function verifyPrivacy<T>(check: () => T): T {
        if (privacyFailure) throw privacyFailure.error;
        try { return check(); }
        catch (error) { privacyFailure = { error }; throw error; }
    }
    const checkDestination = () => verifyPrivacy(paths.check);
    let refused = false;
    try {
        if (verifyPrivacy(() => lstatSync(paths.archive, { throwIfNoEntry: false }))) { receipt.before = 'present'; throw new ProfileGap('destination-pre-existed'); }
        receipt.before = 'absent';
        const profile = ghLaunchProfile(cwd, candidate);
        receipt.executable = { name: 'gh', sha256: profile.sha256 };
        const opts = { ...auditGhOptions, cwd, timeout: 15000, env: { ...auditGhOptions.env, GH_HOST: 'github.com' },
            onGitHubRefusal: () => { refused = true; } };
        const version = profile.launch(['--version']);
        const text = await delivery.execute(profile.binary, ['--version'], { ...opts, checkLaunch: version.check });
        version.finish();
        if (refused) throw new ProfileGap('provider-refused');
        if (text.split('\n', 1)[0].match(/^gh version (\S+)(?: |$)/)?.[1] !== supportedGh) throw new ProfileGap('version-unsupported');
        receipt.executable.version = supportedGh;
        const args = ['api', '--hostname', 'github.com', '--method', 'GET',
            `repos/${owner.repository}/actions/runs/${owner.run}/attempts/${owner.attempt}/logs`, '--allow-escape-sequences'];
        const get = profile.launch([...args], paths.archive, logArchiveLimit);
        checkDestination();
        await delivery.execute(profile.binary, args, { ...opts, stdoutLimit: logArchiveLimit, stdoutPath: paths.archive, checkLaunch: get.check,
            observeBinaryWrite: { invocation: owner.invocation, checkDestination,
                checkArchive: expected => checkPrivateLogFile(paths.archive, expected, verifyPrivacy), completed: w => { receipt.writer = w; } } });
        get.finish(); checkDestination();
        if (refused) throw new ProfileGap('provider-refused');
        if (receipt.writer?.result === 'matched' && receipt.writer.childPid && receipt.writer.officePid === process.pid) {
            checkPrivateLogFile(paths.archive, receipt.writer.final, verifyPrivacy);
            receipt.reason = 'observed'; receipt.disposition = 'office-write';
        } else receipt.reason = writerGap(receipt.writer);
    } catch (e) {
        const error = e as NodeJS.ErrnoException;
        if (receipt.before === 'absent' && error?.code === 'EEXIST' && error.path === paths.archive)
            receipt.reason = 'destination-create-collision';
        else receipt.reason = refused ? 'provider-refused' : e instanceof ProfileGap ? e.reason : receipt.writer ? writerGap(receipt.writer) : 'command-failed';
    }
    checkDestination();
    const text = JSON.stringify(receiptSchema.parse(receipt));
    const fd = openSync(paths.receipt, 'wx', 0o600);
    try {
        checkPrivateLogFile(paths.receipt, fstatSync(fd));
        writeFileSync(fd, text);
        checkPrivateLogFile(paths.receipt, fstatSync(fd));
    } finally { closeSync(fd); }
    checkDestination();
    return { version: 1, state: 'complete', owner, disposition: receipt.disposition, receiptSha256: createHash('sha256').update(text).digest('hex') };
}
function writerGap(writer: LogReceipt['writer']): ReceiptReason {
    const result = writer?.result;
    return !result || result === 'incomplete' || result === 'matched' ? 'observation-incomplete' : result;
}
