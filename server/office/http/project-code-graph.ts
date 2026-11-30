import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import type { OfficeProject } from '../../../src/shared';
import { json } from './responses';

const exec = promisify(execFile);
const artifact = 'graphify-out/graph.html';
type Project = Pick<OfficeProject, 'repo' | 'provider' | 'target'>;
type Git = (repo: string, args: string[]) => Promise<string>;

const git: Git = async (cwd, args) => (await exec('git', args, {
    cwd, timeout: 5000, maxBuffer: 16 * 1024 * 1024, encoding: 'utf8',
})).stdout;

/** Resolve the regular file on the configured upstream branch, including in a dirty checkout. */
export async function codeGraphBlob(project: Project, run: Git = git): Promise<string | undefined> {
    if (project.provider !== 'github') return;
    try {
        const entry = await run(project.repo, ['ls-tree', 'refs/remotes/origin/' + project.target, '--', artifact]);
        return /^100(?:644|755) blob ([a-f0-9]{40,64})\tgraphify-out\/graph\.html\n$/.exec(entry)?.[1];
    } catch { return; }
}

/** The viewer uses an inline graph and Graphify's pinned vis-network script. */
export async function projectCodeGraph(method: string, project: Project, run: Git = git): Promise<Response> {
    if (method !== 'GET') return json({ error: 'GET required' }, 405);
    const blob = await codeGraphBlob(project, run);
    if (blob) {
        try {
            const html = await run(project.repo, ['cat-file', 'blob', blob]);
            return new Response(html, { headers: {
                'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
                'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff',
                'Content-Security-Policy': "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' https://unpkg.com/vis-network@9.1.6/standalone/umd/vis-network.min.js; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
            } });
        } catch { /* The blob may have become unavailable since the project list was read. */ }
    }
    return json({ error: 'Code graph unavailable' }, 404);
}
