import { describe, expect, it, vi } from 'vitest';
import { codeGraphBlob, projectCodeGraph } from '../../../server/office/http/project-code-graph';

const project = { provider: 'github' as const, repo: '/configured/repo', target: 'main' };
const blob = 'd'.repeat(40);
const entry = '100644 blob ' + blob + '\tgraphify-out/graph.html\n';
describe('the project code graph', () => {
    it('serves the exact committed artifact with an isolated script-enabled origin', async () => {
        const run = vi.fn().mockResolvedValueOnce(entry).mockResolvedValueOnce('<html>graph</html>');
        const response = await projectCodeGraph('GET', project, run);
        expect(run.mock.calls).toEqual([
            [project.repo, ['ls-tree', 'refs/remotes/origin/main', '--', 'graphify-out/graph.html']],
            [project.repo, ['cat-file', 'blob', blob]],
        ]);
        expect(await response.text()).toBe('<html>graph</html>');
        expect(response.headers.get('Content-Security-Policy')?.split(';')[0]).toBe('sandbox allow-scripts');
    });
    it('omits missing files and symlinks and declines non-GitHub projects and writes', async () => {
        const run = vi.fn().mockResolvedValueOnce('').mockResolvedValueOnce(entry.replace('100644', '120000'));
        expect(await codeGraphBlob(project, run)).toBeUndefined();
        expect((await projectCodeGraph('GET', project, run)).status).toBe(404);
        expect(await codeGraphBlob({ ...project, provider: 'azure' }, run)).toBeUndefined();
        expect((await projectCodeGraph('POST', project, run)).status).toBe(405);
        expect(run).toHaveBeenCalledTimes(2);
    });
});
