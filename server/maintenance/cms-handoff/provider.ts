import type { OfficeProject } from '../../../src/shared';
import type { command } from '../../workers/process';
import { z } from 'zod';

export const gitSha = z.string().regex(/^[a-f0-9]{40}(?![\s\S])/);
export const sha256 = z.string().regex(/^[a-f0-9]{64}(?![\s\S])/);
export const positiveId = z.number().int().positive();
export const providerTime = z.iso.datetime({ offset: true });

export function cmsGitHubReader(project: OfficeProject, execute: typeof command) {
    if (!/^[\w-]+\/[\w.-]+(?![\s\S])/.test(project.repository) || /\/\.{1,2}$/.test(project.repository))
        throw new Error('Invalid CMS repository');
    const options = { cwd: project.repo, readOnly: true, probeGitHubQuota: false, timeout: 30_000 };
    const api = (path: string, output: { stdoutLimit: number; stdoutPath?: string }) =>
        execute('gh', ['api', '--hostname', 'github.com', '--method', 'GET', 'repos/' + project.repository + '/' + path], { ...options, ...output });

    return {
        async json(path: string): Promise<unknown> {
            const stdoutLimit = 2 * 1024 * 1024;
            const response = await api(path, { stdoutLimit });
            if (Buffer.byteLength(response) > stdoutLimit) throw new Error('Oversized CMS provider response');
            return JSON.parse(response);
        },
        download(path: string, stdoutPath: string, stdoutLimit: number) {
            return api(path, { stdoutPath, stdoutLimit });
        },
        options,
    };
}

export type CmsGitHubReader = ReturnType<typeof cmsGitHubReader>;
