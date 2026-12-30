import { createHash } from 'node:crypto';
import { z } from 'zod';
import { shaPattern } from '../recovery/workflow-audit/provider-evidence';
import { qualityInputs } from './quality-script';

const sha = z.string().regex(shaPattern);
const quality = '.github/workflows/quality.yml';
const entry = z.object({ path: z.string().min(1), mode: z.string(), type: z.string(), sha });
const inventory = z.object({ sha, truncated: z.literal(false), tree: z.array(entry).min(1).max(10000) });
type Read = (path: string) => Promise<any>;
type Binding = { repository: string; target: string; merge: string; workflow: number };

export function assertQualitySourceBound(content: string, path: string) {
    if (content.length > 65536)
        throw Error('Quality source ' + path + ' exceeds the 65,536-character base64 limit');
}

export function qualityBytes(file: any, path: string) {
    const kind = path === quality ? 'workflow' : 'script';
    if (file?.type !== 'file' || file.path !== path || file.encoding !== 'base64' ||
        !sha.safeParse(file.sha).success || typeof file.content !== 'string')
        throw Error('Quality ' + kind + ' source unavailable');
    if (kind === 'script') assertQualitySourceBound(file.content, path);
    const bytes = Buffer.from(file.content, 'base64');
    if (file.size !== bytes.length || file.content.replace(/[\r\n]/g, '') !== bytes.toString('base64') ||
        createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex') !== file.sha)
        throw Error('Quality ' + kind + ' blob changed');
    return bytes.toString();
}

// Only a sole workflow at the original, still-current default branch qualifies.
// A changed default, an additional listener or incomplete provider inventory needs separate review.
export async function verifyQualityListeners(read: Read, binding: Binding) {
    const { repository, target, merge, workflow } = binding;
    const project = await read('');
    const workflows = await read('actions/workflows?per_page=100');
    const first = workflows?.workflows?.[0];
    const branch = await read('branches/' + encodeURIComponent(target));
    if (project?.full_name !== repository || project.default_branch !== target ||
        workflows?.total_count !== 1 || !Array.isArray(workflows.workflows) || workflows.workflows.length !== 1 ||
        first?.id !== workflow || first.path !== quality || first.state !== 'active' ||
        branch?.name !== target || branch.commit?.sha !== merge)
        throw Error('Verify default branch and possible downstream Quality workflows before closeout');
}

export async function qualityScriptEvidence(read: Read, binding: Binding, readOnlyBlob: string, script: string) {
    const { merge } = binding;
    const commit = await read('git/commits/' + merge);
    if (commit?.sha !== merge || !sha.safeParse(commit.tree?.sha).success)
        throw Error('Missing Quality merge tree');
    const listing = inventory.safeParse(await read('git/trees/' + commit.tree.sha + '?recursive=1'));
    if (!listing.success || listing.data.sha !== commit.tree.sha)
        throw Error('Quality needs a complete file inventory at the merge');
    const files = new Map<string, string>();
    const seen = new Set<string>(), directories = new Set<string>();
    for (const row of listing.data.tree) {
        const key = row.path.toLowerCase();
        if (seen.has(key) || key.split('/').some(part => ['', '.git', '.gitattributes', '.gitmodules', '.', '..'].includes(part)) ||
            key.startsWith('.github/workflows/') && row.path !== quality)
            throw Error('Verify checkout inputs and additional workflows before closeout');
        seen.add(key);
        if (row.type === 'tree' && row.mode === '040000') { directories.add(row.path); continue; }
        if (row.type !== 'blob' || !['100644', '100755'].includes(row.mode))
            throw Error('Quality requires regular files only');
        files.set(row.path, row.sha);
    }
    for (const row of listing.data.tree) {
        const parent = row.path.slice(0, row.path.lastIndexOf('/'));
        if (row.path.includes('/') && !directories.has(parent))
            throw Error('Quality needs an unambiguous directory tree');
    }
    const file = await read('contents/' + script + '?ref=' + merge);
    const source = qualityBytes(file, script);
    if (files.get(quality) !== readOnlyBlob || files.get(script) !== file.sha)
        throw Error('Quality workflow or script differs from the merge tree');
    const inputs = qualityInputs(source).map(path => {
        const blob = files.get(path);
        if (!blob) throw Error('Missing Quality file input at merge');
        return { path, blob };
    });
    await verifyQualityListeners(read, binding);
    return { readOnlyBlob, tree: listing.data.sha, script, scriptBlob: file.sha as string, inputs, binding };
}
