import { createHash } from 'node:crypto';
import { newHead, type ciFixture } from './ci-repair';
import { mergeRetry } from './merge-retry';

export function qualityScript(f: ReturnType<typeof ciFixture>) {
    const retry = mergeRetry(f);
    const { file, current } = retry;
    const tree = '7'.repeat(40);
    const script = { ...file, path: 'scripts/quality.sh' };
    const files = [file, script, { path: 'package.json', sha: '4'.repeat(40) }].map(row => ({
        mode: '100644', type: 'blob', path: row.path, sha: row.sha,
    }));
    for (const path of ['scripts', '.github', '.github/workflows'])
        files.push({ path, mode: '040000', type: 'tree', sha: '2'.repeat(40) });
    function update(blob: typeof file, source: string) {
        const data = Buffer.from(source);
        blob.sha = createHash('sha1').update('blob ' + data.length + '\0').update(data).digest('hex');
        blob.content = data.toString('base64');
        blob.size = data.length;
        files.find(row => row.path === blob.path)!.sha = blob.sha;
    }
    const workflow = `name: Quality
on: push
permissions: {contents: read}
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with: {persist-credentials: false}
      - run: bash --noprofile --norc -- scripts/quality.sh
`;
    update(file, workflow);
    update(script, 'set -eu\ntest -s package.json\n');
    const listing = { tree: files, sha: tree, truncated: false };
    const workflows = { total_count: 1, workflows: [{ path: file.path, id: current.workflow_id, state: 'active' }] };
    const project = { full_name: f.store.project.repository, default_branch: 'main' };
    const branch = { name: 'main', commit: { sha: newHead } };
    const commit = { sha: newHead, tree: { sha: tree } };
    const responses = new Map<string, unknown>([
        ['', project], ['actions/workflows?per_page=100', workflows], ['branches/main', branch],
        ['git/commits/' + newHead, commit], ['git/trees/' + tree + '?recursive=1', listing],
        ['contents/' + script.path + '?ref=' + newHead, script],
    ]);
    const api = f.delivery.api;
    f.delivery.api = async path => {
        if (!responses.has(path)) return api(path);
        retry.calls.push(path);
        return structuredClone(responses.get(path));
    };
    return { ...retry, workflow, script, files, listing, workflows, project, branch, commit, update };
}
