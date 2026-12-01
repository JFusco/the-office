import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { z } from 'zod';
import type { OfficeProject } from '../../src/shared';
import type { command } from '../workers/process';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { maximumSealedCapture, openSourceCapture, type CaptureRecipient } from './sealed-source-capture';
import { archiveBinding, canonical, sourceManifest, sourceScan, type ArchiveBinding, type ScanOrigin } from './source-observation';

const workflow = 'standards-freshness.yml';
const manifestLimit = 4 * 1024 * 1024;
const archiveLimit = maximumSealedCapture + 2 * manifestLimit + 1024 * 1024;
const events = z.enum(['schedule', 'workflow_dispatch']);
const run = z.object({
    databaseId: z.number().int().positive(), attempt: z.number().int().positive(),
    headSha: z.string().regex(/^[a-f0-9]{40}$/), event: z.string(), status: z.string(), conclusion: z.string(), createdAt: z.iso.datetime(), updatedAt: z.iso.datetime(),
});
type WorkflowRun = z.infer<typeof run>;
const artifact = z.object({
    id: z.number().int().positive(), name: z.string(), expired: z.boolean(), digest: z.string(), size_in_bytes: z.number().int().positive(),
    workflow_run: z.object({ id: z.number().int().positive(), head_sha: z.string(), head_branch: z.string() }),
});
const attemptResponse = z.object({
    id: z.number(), path: z.literal('.github/workflows/standards-freshness.yml'), event: events,
    status: z.string(), conclusion: z.string().nullable(), head_branch: z.string(),
    head_sha: z.string(), run_attempt: z.number(), run_started_at: z.iso.datetime().optional(), head_repository: z.object({ full_name: z.string() }),
});
const historyLimit = 1000;
const ageLimit = 36 * 3600000;

export class ExpiredSourceArchive extends Error {}

export class SourceScanArchive {
    private readonly options;
    private readonly archives = new Map<string, ReturnType<SourceScanArchive['download']>>();
    private readonly captures = new Map<string, Promise<ReturnType<typeof openSourceCapture> | null>>();
    private readonly directories: string[] = [];
    private readonly attempts = new Map<string, ReturnType<SourceScanArchive['readAttempt']>>();
    private readonly metadata = new Map<string, Promise<ArchiveBinding | undefined>>();

    constructor(private project: OfficeProject, private root: string, private execute: typeof command) {
        this.options = { cwd: project.repo, timeout: 60000, readOnly: true };
    }

    private async api(path: string) {
        return JSON.parse(await this.execute('gh', ['api', `repos/${this.project.repository}/${path}`], this.options));
    }

    private async list(limit: number) {
        return run.array().parse(JSON.parse(await this.execute('gh', ['run', 'list', '--repo', this.project.repository,
            '--workflow', workflow, '--branch', this.project.target, '--limit', String(limit),
            '--json', 'databaseId,attempt,headSha,status,conclusion,createdAt,updatedAt,event'], this.options)));
    }

    async latest(now = Date.now()) {
        const [latest] = await this.list(1);
        const age = latest ? now - Date.parse(latest.createdAt) : NaN;
        if (!latest || !this.successful(latest) || !Number.isFinite(age) || age < 0 || age > ageLimit)
            throw new Error('A successful current Accessibility Standards scan is required. Inspect the latest freshness workflow run.');
        return latest;
    }

    private successful(record: WorkflowRun) {
        return record.status === 'completed' && record.conclusion === 'success' && events.safeParse(record.event).success;
    }

    toOrigin(record: WorkflowRun): ScanOrigin {
        return { run: record.databaseId, attempt: record.attempt, revision: record.headSha };
    }

    private directory(prefix: string) {
        const directory = mkdtempSync(join(this.root, prefix));
        this.directories.push(directory);
        return directory;
    }

    dispose() {
        for (const directory of this.directories.splice(0)) rmSync(directory, { recursive: true, force: true });
    }

    async legacy(record: WorkflowRun) {
        const directory = this.directory('scan-');
        await this.execute('gh', ['run', 'download', String(record.databaseId), '--repo', this.project.repository,
            '--name', 'standards-observations', '--dir', directory], this.options);
        const file = join(directory, 'standards-scan.json');
        if (statSync(file).size > manifestLimit) throw new Error('Accessibility Standards scan exceeds the report limit');
        return sourceScan.parse(JSON.parse(readFileSync(file, 'utf8')));
    }

    lookup(origin: ScanOrigin) {
        const key = canonical(origin);
        const existing = this.metadata.get(key);
        if (existing) return existing;
        const work = this.findArtifact(origin);
        this.metadata.set(key, work);
        return work;
    }

    private async findArtifact(origin: ScanOrigin) {
        const name = `standards-evidence-${origin.attempt}`;
        const data = z.object({ total_count: z.number(), artifacts: artifact.array() }).parse(
            await this.api(`actions/runs/${origin.run}/artifacts?name=${name}&per_page=100`));
        if (!data.total_count) return undefined;
        if (data.total_count !== 1 || data.artifacts.length !== 1)
            throw new Error('Accessibility source evidence archive identity is ambiguous');
        const [selected] = data.artifacts;
        const binding = archiveBinding.parse({ ...origin, artifact: selected.id, sha256: selected.digest.replace(/^sha256:/, '') });
        this.assertArtifact(selected, binding);
        return binding;
    }

    async read(binding: ArchiveBinding) {
        const { manifest } = await this.archived(binding);
        return manifest;
    }

    private async archived(binding: ArchiveBinding) {
        const key = canonical(binding);
        const work = this.archives.get(key) ?? this.download(binding);
        this.archives.set(key, work);
        const result = await work;
        const expected = { run: binding.run, attempt: binding.attempt, revision: binding.revision };
        if (canonical(result.manifest.origin) !== canonical(expected))
            throw new Error('Accessibility source evidence belongs to a different scan attempt');
        return result;
    }

    private assertArtifact(selected: z.infer<typeof artifact>, binding: ArchiveBinding) {
        if (selected.id !== binding.artifact || selected.name !== `standards-evidence-${binding.attempt}`
            || selected.workflow_run.id !== binding.run || selected.workflow_run.head_sha !== binding.revision
            || selected.workflow_run.head_branch !== this.project.target || selected.digest !== `sha256:${binding.sha256}`
            || selected.size_in_bytes > archiveLimit)
            throw new Error('Accessibility source evidence archive metadata does not match the recorded binding');
        if (selected.expired) throw new ExpiredSourceArchive('The bound Accessibility source evidence archive expired');
    }

    captured(binding: ArchiveBinding, recipient: CaptureRecipient) {
        const key = canonical(binding);
        const existing = this.captures.get(key);
        if (existing) return existing;
        const work = this.readCapture(binding, recipient);
        this.captures.set(key, work);
        return work;
    }

    private async readCapture(binding: ArchiveBinding, recipient: CaptureRecipient) {
        const { manifest, zip } = await this.archived(binding);
        if (!manifest.sealedCapture) return null;
        const file = join(dirname(zip), 'standards-capture.sealed');
        await this.execute('unzip', ['-p', zip, 'standards-capture.sealed'], { ...this.options, stdoutPath: file, stdoutLimit: maximumSealedCapture });
        const captured = readBoundedNoFollowSync(file, maximumSealedCapture, { singleLink: true });
        if ('reason' in captured) throw new Error('The sealed Accessibility source capture could not be read');
        return openSourceCapture(captured.text, recipient, manifest.origin);
    }

    private attemptDetails(origin: ScanOrigin) {
        const key = canonical(origin);
        const work = this.attempts.get(key) ?? this.readAttempt(origin);
        this.attempts.set(key, work);
        return work;
    }

    private async readAttempt(origin: ScanOrigin) {
        const attempt = attemptResponse.parse(await this.api(`actions/runs/${origin.run}/attempts/${origin.attempt}`));
        if (attempt.id !== origin.run || attempt.run_attempt !== origin.attempt || attempt.head_sha !== origin.revision
            || attempt.head_branch !== this.project.target || attempt.head_repository.full_name !== this.project.repository)
            throw new Error('The source evidence did not come from the expected workflow attempt');
        return attempt;
    }

    private async download(binding: ArchiveBinding) {
        const attempt = await this.attemptDetails(binding);
        if (attempt.status !== 'completed' || attempt.conclusion !== 'success')
            throw new Error('The source evidence did not come from a successful workflow attempt');
        const selected = artifact.parse(await this.api(`actions/artifacts/${binding.artifact}`).catch(error => {
            if (/HTTP (404|410)\b/.test(String(error)))
                throw new ExpiredSourceArchive('The bound Accessibility source evidence archive is no longer available');
            throw error;
        }));
        this.assertArtifact(selected, binding);
        const zip = join(this.directory('source-evidence-'), 'evidence.zip');
        await this.execute('gh', ['api', `repos/${this.project.repository}/actions/artifacts/${binding.artifact}/zip`], {
            ...this.options, stdoutPath: zip, stdoutLimit: archiveLimit,
        });
        if (statSync(zip).size > archiveLimit || createHash('sha256').update(readFileSync(zip)).digest('hex') !== binding.sha256)
            throw new Error('Accessibility source evidence ZIP digest did not match');
        const body = await this.execute('unzip', ['-p', zip, 'standards-evidence.json'], this.options);
        if (Buffer.byteLength(body) > manifestLimit) throw new Error('Accessibility source evidence manifest exceeds the report limit');
        const manifest = sourceManifest.parse(JSON.parse(body));
        if (new Set(manifest.documents.map(row => row.observation.url)).size !== manifest.documents.length)
            throw new Error('Accessibility source evidence contains duplicate document rows');
        if (manifest.reportIncluded || manifest.sealedCapture) {
            const report = await this.execute('unzip', ['-p', zip, 'standards-scan.json'], this.options);
            if (Buffer.byteLength(report) > manifestLimit) throw new Error('Accessibility source report exceeds its limit');
            this.assertCoverage(manifest, sourceScan.parse(JSON.parse(report)));
        }
        return { manifest, zip };
    }

    assertCoverage(manifest: z.infer<typeof sourceManifest>, report: z.infer<typeof sourceScan>) {
        const rows = (documents: z.infer<typeof sourceScan>['documents']) => documents.slice().sort((a, b) => a.url.localeCompare(b.url));
        if (manifest.mode !== report.mode || canonical(rows(manifest.documents.map(row => row.observation))) !== canonical(rows(report.documents)))
            throw new Error('Accessibility scan report and manifest disagree about source coverage');
    }

    /** Recheck every successful intervening attempt, including any first attempt hidden by a rerun. */
    async intervening(latest: WorkflowRun, older: ScanOrigin) {
        const records = await this.list(historyLimit);
        if (records.length >= historyLimit || canonical(this.toOrigin(records[0] ?? latest)) !== canonical(this.toOrigin(latest))
            || !records.some(record => record.databaseId === older.run && record.headSha === older.revision && record.attempt >= older.attempt))
            throw new Error('Intervening coverage for the historical observation is unavailable');
        const { run_started_at: started } = await this.attemptDetails(older);
        if (!started) throw new Error('The historical scan attempt has no verified execution time');
        const cutoff = Date.parse(started);
        const result = [];
        for (const candidate of records) {
            if (Date.parse(candidate.updatedAt) < cutoff || !events.safeParse(candidate.event).success) continue;
            const lower = candidate.databaseId === older.run ? older.attempt : 0;
            if (candidate.attempt - lower > 12)
                throw new Error('Intervening scan attempts could not be enumerated');
            for (let attempt = candidate.attempt; attempt > lower; attempt--) {
                const expected = { ...this.toOrigin(candidate), attempt };
                const details = await this.attemptDetails(expected);
                if (!details.run_started_at) throw new Error('An intervening scan has no verified execution time');
                if (Date.parse(details.run_started_at) < cutoff) break;
                if (details.status !== 'completed' || details.conclusion !== 'success') continue;
                const binding = await this.lookup(expected);
                if (!binding) throw new Error('An intervening scan has no verified evidence archive');
                result.push(await this.read(binding));
            }
        }
        return result;
    }
}
