import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import type { command } from '../../workers/process';
import { gitSha, positiveId, providerTime, type CmsGitHubReader } from './provider';
import { lastMillisecond, type CmsProducer } from './producer';

export const cmsCaptureEntry = 'cms-source-capture-v1.sealed';
export const sealedLimit = 8 * 1024 * 1024;
const zipLimit = sealedLimit + 64 * 1024;
const artifactMetadata = z.object({
    id: positiveId, name: z.string(), expired: z.literal(false), digest: z.string().regex(/^sha256:[a-f0-9]{64}(?![\s\S])/),
    size_in_bytes: positiveId.max(zipLimit), created_at: providerTime, expires_at: providerTime,
    workflow_run: z.object({
        id: positiveId, repository_id: positiveId, head_repository_id: positiveId, head_branch: z.string(), head_sha: gitSha,
    }),
});
const metadataListing = z.object({ total_count: z.literal(1), artifacts: z.tuple([artifactMetadata]) });
type ArtifactMetadata = z.infer<typeof artifactMetadata>;

export function cmsCaptureArtifactName(origin: CmsProducer['origin']) {
    return 'cms-source-capture-v1-' + origin.run + '-' + origin.attempt + '-' + origin.checkRunId;
}

export async function readCmsArchive(
    dataRoot: string, target: string, producer: CmsProducer, reader: CmsGitHubReader, execute: typeof command, now: number,
) {
    const { origin } = producer;
    const name = cmsCaptureArtifactName(origin);
    const record = metadataListing.parse(await reader.json('actions/runs/' + origin.run + '/artifacts?name=' + name + '&per_page=100')).artifacts[0];
    assertMetadata(record, name, target, producer, now);

    const current = artifactMetadata.parse(await reader.json('actions/artifacts/' + record.id));
    assertMetadata(current, name, target, producer, now);
    if (JSON.stringify(record) !== JSON.stringify(current)) throw new Error('CMS archive metadata changed');

    const directory = mkdtempSync(join(dataRoot, 'cms-source-capture-'));
    try {
        const zip = join(directory, 'capture.zip');
        await reader.download('actions/artifacts/' + record.id + '/zip', zip, zipLimit);
        const archive = readBoundedBytesNoFollowSync(zip, zipLimit, process.getuid?.());
        if ('reason' in archive || archive.bytes.length !== record.size_in_bytes || 'sha256:' + archive.sha256 !== record.digest)
            throw new Error('Unverified CMS capture archive');

        // Extract only the fixed member to stdout, never paths named by the archive.
        const index = join(directory, 'members.txt');
        const indexLimit = 1024;
        await execute('unzip', ['-Z', '-1', zip], { ...reader.options, stdoutPath: index, stdoutLimit: indexLimit });
        const listing = readBoundedBytesNoFollowSync(index, indexLimit, process.getuid?.());
        if ('reason' in listing || ![cmsCaptureEntry, cmsCaptureEntry + '\n', cmsCaptureEntry + '\r\n']
            .includes(new TextDecoder('utf-8', { fatal: true }).decode(listing.bytes)))
            throw new Error('CMS capture archive does not have a unique sealed member');

        const member = join(directory, cmsCaptureEntry);
        await execute('unzip', ['-p', zip, cmsCaptureEntry], { ...reader.options, stdoutPath: member, stdoutLimit: sealedLimit });
        const sealed = readBoundedBytesNoFollowSync(member, sealedLimit, process.getuid?.());
        const after = readBoundedBytesNoFollowSync(zip, zipLimit, process.getuid?.());
        if ('reason' in sealed || 'reason' in after || after.sha256 !== archive.sha256)
            throw new Error('CMS capture member could not be read from the verified archive');
        return { artifactId: record.id, archiveSha256: archive.sha256, sealed: new TextDecoder('utf-8', { fatal: true }).decode(sealed.bytes),
            createdThrough: lastMillisecond(record.created_at), expiresAt: new Date(record.expires_at).toISOString() };
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}

function assertMetadata(record: ArtifactMetadata, name: string, target: string, producer: CmsProducer, now: number) {
    const { origin, jobStarted, jobCompleted } = producer;
    const created = Date.parse(record.created_at);
    const expires = Date.parse(record.expires_at);
    const run = record.workflow_run;
    if (record.name !== name || run.id !== origin.run || run.repository_id !== origin.repositoryId ||
        run.head_repository_id !== origin.repositoryId || run.head_branch !== target || run.head_sha !== origin.workflowSha ||
        created < jobStarted || created > jobCompleted || created > now || expires <= now)
        throw new Error('Unverified or expired CMS capture archive metadata');
}
