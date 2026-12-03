import { z } from 'zod';
import { CMS_COVERAGE_SOURCE, cmsSourceCoverageProject } from '../../../src/contracts/cms-source-coverage';
import { sha } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { cmsCaptureRecipient, openCaptureEnvelope } from '../sealed-source-capture';
import { readCmsArchive, sealedLimit } from './archive';
import type { CmsSourceHandoffPolicy } from './policy';
import { cmsGitHubReader, gitSha, positiveId, sha256 } from './provider';
import { readCmsProducer, type CmsCaptureSelection, type CmsProducer } from './producer';
import { cmsComparisonUrl, readCmsReplayInputs, verifyCmsReplay } from './replay';

const bodyLimit = 2 * 1024 * 1024;
const payloadLimit = 12 * 1024 * 1024;
const originShape = z.strictObject({
    repository: z.string(), repositoryId: positiveId, workflowId: positiveId, workflowRef: z.string(), workflowSha: gitSha,
    scannerCheckout: gitSha, run: positiveId, attempt: positiveId, checkRunId: positiveId,
});
const responseShape = z.strictObject({
    requestedUrl: z.string(), effectiveUrl: z.string(), status: z.literal(200), redirects: z.tuple([]),
    capturedAt: z.iso.datetime({ precision: 3 }), sha256, html: z.string().min(1),
});
const payloadShape = z.strictObject({ origin: originShape, registered: responseShape, comparison: responseShape });

export interface CmsCaptureWitness {
    run: number;
    attempt: number;
    artifactId: number;
    archiveSha256: string;
    producerCommit: string;
    checkRunId: number;
    registeredCapturedAt: string;
    comparisonCapturedAt: string;
    registeredSha256: string;
    comparisonSha256: string;
    registryBlob: string;
    lockBlob: string;
    expiresAt: string;
}

export class CmsCaptureRefusal extends Error {
    constructor(public readonly reason: 'producer-unverified' | 'artifact-unavailable' | 'capture-invalid' | 'comparison-unverified') {
        super(reason);
    }
}

async function proofStage<T>(reason: CmsCaptureRefusal['reason'], read: () => T): Promise<Awaited<T>> {
    try { return await read(); } catch { throw new CmsCaptureRefusal(reason); }
}

export function cmsCaptureContext(origin: CmsProducer['origin']) {
    return [
        'office-cms-source-capture-v1',
        origin.repository, origin.repositoryId, origin.workflowId, origin.workflowRef, origin.workflowSha,
        origin.scannerCheckout, origin.run, origin.attempt, origin.checkRunId,
    ];
}

function verifyResponse(
    response: z.infer<typeof responseShape>, url: string, { stepStarted, stepCompleted }: CmsProducer, upper: number,
) {
    const timestamp = Date.parse(response.capturedAt);
    const body = Buffer.from(response.html, 'utf8');
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString() !== response.capturedAt ||
        timestamp < stepStarted || timestamp > stepCompleted || timestamp > upper ||
        response.requestedUrl !== url || response.effectiveUrl !== url || body.length > bodyLimit ||
        body.toString('utf8') !== response.html || sha(response.html) !== response.sha256)
        throw new Error('CMS source response is not bound to the capture step');
}

export async function verifyCmsCapture(
    store: Pick<Store, 'project' | 'dataRoot' | 'clock'>, policy: CmsSourceHandoffPolicy,
    selection: CmsCaptureSelection, execute: typeof command,
): Promise<CmsCaptureWitness> {
    const { project, dataRoot, clock } = store;
    const now = clock.now().getTime();
    if (!cmsSourceCoverageProject(project) || !Number.isFinite(now) || !positiveId.safeParse(selection.run).success ||
        !positiveId.safeParse(selection.attempt).success) throw new CmsCaptureRefusal('producer-unverified');

    const reader = await proofStage('producer-unverified', () => cmsGitHubReader(project, execute));
    const producer = await proofStage('producer-unverified', () => readCmsProducer(project, policy, selection, reader, now));
    const archive = await proofStage('artifact-unavailable', () => readCmsArchive(dataRoot, project.target, producer, reader, execute, now));
    const { registered, comparison } = await proofStage('capture-invalid', () => {
        const recipient = cmsCaptureRecipient(dataRoot);
        if (!recipient) throw new Error('No configured CMS capture recipient');
        const context = cmsCaptureContext(producer.origin);
        const bytes = openCaptureEnvelope(archive.sealed, recipient, context, {
            sealedLimit, plainLimit: payloadLimit, requireRecipient: true, label: 'CMS source capture',
        });
        const capture = payloadShape.parse(JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)));
        if (JSON.stringify(cmsCaptureContext(capture.origin)) !== JSON.stringify(context))
            throw new Error('CMS sealed capture identity does not match its verified producer');
        const upper = Math.min(now, archive.createdThrough);
        verifyResponse(capture.registered, CMS_COVERAGE_SOURCE.url, producer, upper);
        verifyResponse(capture.comparison, cmsComparisonUrl, producer, upper);
        return capture;
    });
    const { registryBlob, lockBlob } = await proofStage('comparison-unverified', async () => {
        const inputs = await readCmsReplayInputs(reader, producer.origin.scannerCheckout);
        verifyCmsReplay(registered.html, comparison.html, inputs.identities);
        return inputs;
    });
    return {
        run: producer.origin.run, attempt: producer.origin.attempt, checkRunId: producer.origin.checkRunId,
        producerCommit: producer.origin.scannerCheckout, artifactId: archive.artifactId, archiveSha256: archive.archiveSha256,
        registeredCapturedAt: registered.capturedAt, comparisonCapturedAt: comparison.capturedAt,
        registeredSha256: registered.sha256, comparisonSha256: comparison.sha256, registryBlob, lockBlob, expiresAt: archive.expiresAt,
    };
}
