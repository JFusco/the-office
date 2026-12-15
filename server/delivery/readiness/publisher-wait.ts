import { z } from 'zod';
import type { OfficeProject } from '../../../src/shared';
import { projectPolicy } from '../../office/project-policy';

const sha = z.string().regex(/^[0-9a-f]{40}$/);
const run = z.object({
    id: z.int().positive(), head_branch: z.string(), head_sha: sha,
    repository: z.object({ full_name: z.string() }), head_repository: z.object({ full_name: z.string() }),
    path: z.literal('.github/workflows/release.yml'), status: z.string(), conclusion: z.string().nullable(),
    event: z.string(), created_at: z.iso.datetime(), display_title: z.string().optional(),
});
const page = z.object({ total_count: z.int().nonnegative(), workflow_runs: z.array(run).max(100) });
const target = z.object({ sha, commit: z.object({ message: z.string(), committer: z.object({ date: z.iso.datetime() }) }),
    parents: z.array(z.object({ sha })) });
type Read = (path: string) => Promise<unknown>;
type Mode = 'push' | 'quality';
type Publisher = Pick<OfficeProject, 'id' | 'provider' | 'target' | 'repository'>;

/** A semantic-release commit suppresses its own CI. Verify the published tag before using the parent's workflow. */
async function releaseTarget(read: Read, head: z.infer<typeof target>) {
    const version = /^chore\(release\): (\d+\.\d+\.\d+)(?: \[skip ci\])?$/.exec(head.commit.message.split('\n')[0])?.[1];
    if (!version || head.parents.length !== 1) return head.sha;
    const tag = 'v' + version;
    const release = z.object({ tag_name: z.literal(tag), draft: z.literal(false), prerelease: z.literal(false),
        published_at: z.iso.datetime() }).safeParse(await read('releases/tags/' + tag));
    if (!release.success) return;
    const object = z.object({ type: z.enum(['tag', 'commit']), sha });
    const ref = z.object({ ref: z.literal('refs/tags/' + tag), object }).parse(await read('git/ref/tags/' + tag));
    const value = ref.object.type === 'tag' ? z.object({ tag: z.literal(tag), object }).parse(
        await read('git/tags/' + ref.object.sha)).object : ref.object;
    return value.type === 'commit' && value.sha === head.sha ? head.parents[0].sha : undefined;
}

/** Read every branch page. A drifting, truncated or overlapping inventory is not an idle queue. */
async function inventory(project: Publisher, read: Read) {
    const path = 'actions/workflows/release.yml/runs?branch=' + encodeURIComponent(project.target) + '&per_page=100';
    const all: z.infer<typeof run>[] = [];
    let expected: number | undefined;
    for (let n = 1; n <= 10; n++) {
        const result = page.parse(await read(path + (n === 1 ? '' : '&page=' + n)));
        expected ??= result.total_count;
        if (expected !== result.total_count || result.workflow_runs.length !== Math.min(100, expected - all.length))
            throw Error('Incomplete release inventory');
        all.push(...result.workflow_runs);
        if (all.length === expected) break;
    }
    if (all.length !== expected || new Set(all.map(r => r.id)).size !== expected || all.some(r =>
        r.repository.full_name !== project.repository || r.head_repository.full_name !== project.repository ||
        r.head_branch !== project.target)) throw Error('Ambiguous release inventory');
    return all.sort((a,b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id);
}

async function covered(project: Publisher, mode: Mode, source: string, runs: z.infer<typeof run>[], read: Read) {
    const pattern = new RegExp('^Release Quality ([1-9][0-9]*)[.]([1-9][0-9]*) ' + source + '$');
    const latest = runs.find(r => mode === 'push' ? r.event === 'push' && r.head_sha === source :
        r.event === 'workflow_run' && pattern.test(r.display_title || ''));
    if (!latest || latest.conclusion !== 'success') return false;
    if (mode === 'push') return true;
    const [,id,attempt] = pattern.exec(latest.display_title!)!;
    const quality = await read('actions/runs/' + id + '/attempts/' + attempt);
    return run.extend({ id: z.literal(Number(id)), run_attempt: z.literal(Number(attempt)),
        path: z.literal('.github/workflows/quality.yml'), event: z.literal('push'), head_sha: z.literal(source),
        head_branch: z.literal(project.target), repository: z.object({ full_name: z.literal(project.repository) }),
        head_repository: z.object({ full_name: z.literal(project.repository) }),
        status: z.literal('completed'), conclusion: z.literal('success') }).safeParse(quality).success;
}

/** This guard only defers a new Office merge. A green workflow is never used as a publication or closeout receipt. */
export async function publisherWait(project: Publisher, base: string, read: Read, clock: () => Date,
    mode: Mode | undefined = projectPolicy(project).npmPublisher): Promise<string | undefined> {
    if (!mode) return;
    const now = clock();
    const recheck = new Date(now.getTime() + 5 * 60000).toISOString();
    const wait = (why: string) => why + '. Office will check release activity on its next poll. Next review by ' + recheck;
    const branch = encodeURIComponent(project.target);
    let changedAt: number | undefined;
    let reason = 'Release workflow evidence is unavailable';
    try {
        const head = target.parse(await read('commits/' + branch));
        changedAt = Date.parse(head.commit.committer.date);
        if (base !== head.sha) reason = 'The PR target moved during release verification';
        else {
            const runs = await inventory(project, read);
            const active = runs.filter(r => r.status !== 'completed').at(-1);
            if (active) {
                reason = 'Release run ' + active.id + ' is ' + active.status;
                changedAt = Date.parse(active.created_at);
            } else {
                const source = await releaseTarget(read, head);
                if (!source) reason = 'The release tag or GitHub Release has not been verified';
                else if (!await covered(project, mode, source, runs, read)) reason = 'No successful release trigger was verified for the current target';
                else if (target.parse(await read('commits/' + branch)).sha === head.sha) return;
                else reason = 'The PR target moved during release verification';
            }
        }
    } catch { /* A provider failure cannot authorize a merge. */ }
    if (changedAt === undefined || changedAt > now.getTime() || now.getTime() - changedAt > 15 * 60000)
        throw Error(reason + '. Morgan must reconcile release coverage before the Office merges.');
    return wait(reason);
}
