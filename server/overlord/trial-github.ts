import type { command } from '../workers/process';
import type { Store } from '../store/store';
import { currentWriteCredential } from '../github/identity/write-credential-scope';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { Bot } from './repair-activation';

export const repo = OFFICE_REPOSITORY;
export const web = 'https://github.com/' + repo;
export const positive = (id: unknown): id is number => Number.isSafeInteger(id) && Number(id) > 0;
export const sha = (s: unknown): s is string => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);

export function requireProof(condition: unknown): asserts condition {
    if (!condition) throw Error('Inconsistent Office provider evidence');
}

/** Fixed host and repository. Neither subprocess diagnostics nor unparsed provider output are receipts. */
export class TrialGitHub {
    constructor(readonly store: Store, readonly bot: Bot, readonly cwd: string, readonly execute: typeof command) {}

    app() {
        const credential = currentWriteCredential();
        requireProof(credential?.principal === 'app' && credential.label === 'app:' + this.bot.installationId &&
            credential.gh.env.GH_TOKEN && credential.gh.env.GH_TOKEN === credential.git.env.GH_TOKEN);
        return credential;
    }

    async read(endpoint: string, flags: string[] = []) {
        const raw = await this.execute('gh', ['api', endpoint, ...flags], {
            cwd: this.cwd, readOnly: true, timeout: 60000, env: { GH_HOST: 'github.com' },
        });
        return JSON.parse(raw);
    }

    get(path: string) { return this.read('repos/' + repo + '/' + path); }

    async branchHead(branch: string): Promise<string> {
        const row = await this.get('git/ref/heads/' + branch);
        requireProof(row.ref === 'refs/heads/' + branch && row.object?.type === 'commit' && sha(row.object.sha));
        return row.object.sha;
    }

    async pages(path: string): Promise<any[]> {
        const pages = await this.read('repos/' + repo + '/' + path, ['--paginate', '--slurp']);
        requireProof(Array.isArray(pages) && pages.length > 0 && pages.every(Array.isArray));
        return pages.flat();
    }

    async checkRepository() {
        const repository = await this.read('repos/' + repo);
        requireProof(this.store.project.provider === 'github' && this.store.project.repository === repo &&
            repository.full_name === repo && repository.id === this.bot.repositoryId && positive(repository.id));
    }

    write(program: 'gh' | 'git', args: string[], input?: string) {
        this.app();
        return this.execute(program, args, {
            cwd: this.cwd, input, timeout: 120000, readOnly: false, env: { GH_HOST: 'github.com', HUSKY: '1' },
        });
    }

    /** GitHub timestamps may have only second precision. A pre-existing actor record never proves the trial. */
    observed(actor: any, at: unknown, dispatchedAt: string) {
        const time = typeof at === 'string' ? Date.parse(at) : NaN;
        requireProof(actor?.id === this.bot.botId && actor.login === this.bot.botLogin && positive(actor.id) &&
            time >= Math.floor(Date.parse(dispatchedAt) / 1000) * 1000 && time <= this.store.clock.now().getTime());
    }
}
