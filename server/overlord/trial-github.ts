import type { command } from '../workers/process';
import type { Store } from '../store/store';
import { readDescriptionHistory } from '../delivery/publication/description-history';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { restLogin } from '../github/pr-observation-shape';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { currentWriteCredential, withWriteCredential } from '../github/identity/write-credential-scope';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { Bot } from './repair-activation';

export const repo = OFFICE_REPOSITORY;
export const web = 'https://github.com/' + repo;
export const positive = (id: unknown): id is number => Number.isSafeInteger(id) && Number(id) > 0;
export const sha = (s: unknown): s is string => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);

export function requireProof(condition: unknown): asserts condition {
    if (!condition) throw Error('Inconsistent Office provider evidence');
}

const closing = `query($owner:String!, $name:String!, $number:Int!) {
    repository(owner:$owner, name:$name) {
        databaseId issue(number:$number) {
            number state closedByPullRequestsReferences(first:1, includeClosedPrs:true) {
                totalCount pageInfo { hasNextPage }
                nodes { number state headRefName headRefOid repository { databaseId } }
            }
        }
    }
}`;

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
        requireProof(Array.isArray(pages) && pages.length > 0 && pages.every((page, index) => Array.isArray(page) && (index === pages.length - 1 || page.length === 100)));
        return pages.flat();
    }

    async checkRepository() {
        const repository = await this.read('repos/' + repo);
        requireProof(this.store.project.provider === 'github' && this.store.project.repository === repo &&
            repository.full_name === repo && repository.id === this.bot.repositoryId && positive(repository.id));
    }

    /** Only zero links or the one verified repair can pass. A second page already proves a conflict. */
    async ownsClosingPull(number: number, expected?: { pr: number; branch: string; head: string; merged: boolean }) {
        requireProof(positive(number));
        const [owner, name] = repo.split('/');
        const result = await this.read('graphql', ['-f', 'query=' + closing, '-f', 'owner=' + owner, '-f', 'name=' + name,
            '-F', 'number=' + number]);
        const repository = result?.data?.repository, issue = repository?.issue, links = issue?.closedByPullRequestsReferences;
        if (result?.errors !== undefined && (!Array.isArray(result.errors) || result.errors.length) ||
            repository?.databaseId !== this.bot.repositoryId || issue?.number !== number ||
            issue.state !== (expected?.merged ? 'CLOSED' : 'OPEN') || links?.pageInfo?.hasNextPage !== false ||
            !Array.isArray(links.nodes) || links.totalCount !== links.nodes.length) return false;
        if (!expected) return links.nodes.length === 0;
        const [pull] = links.nodes;
        return links.nodes.length === 1 && pull?.repository?.databaseId === this.bot.repositoryId &&
            pull.number === expected.pr && pull.state === (expected.merged ? 'MERGED' : 'OPEN') &&
            pull.headRefName === expected.branch && pull.headRefOid === expected.head;
    }

    /** Attribute the current body. An unrelated final edit cannot certify a checkbox set by another writer. */
    async operatorConfirmedBody(number: number, branch: string, head: string, body: string) {
        try {
            const history = await withWriteCredential(operatorRollbackCredential(), () =>
                readDescriptionHistory(this.store, (program, args, options) => this.execute(program, args, {
                    ...options, cwd: this.cwd, readOnly: true, env: { GH_HOST: 'github.com' },
                }), number, true));
            if (history.state !== 'OPEN' || history.base !== 'main' || history.branch !== branch || history.head !== head ||
                history.body !== body || !history.revision.lastEditId || history.edits.some(edit => edit.deletedAt !== null)) return false;
            const created = Date.parse(history.createdAt);
            const creation = history.edits.filter(edit => Date.parse(edit.editedAt) === created);
            const edits = history.edits.filter(edit => Date.parse(edit.editedAt) > created);
            const operatorId = edits[0]?.editor?.id;
            // GitHub reports the App without its REST suffix in GraphQL. Match its numeric identity as well.
            return creation.length === Number(history.includesCreatedEdit) &&
                creation.every(({ editor }) => editor?.type === 'Bot' && !!editor.id?.trim() && editor.id !== operatorId &&
                    editor.databaseId === this.bot.botId &&
                    restLogin({ __typename: editor.type, login: editor.login }, 'PR creator') === this.bot.botLogin) &&
                !!operatorId?.trim() && edits.length + creation.length === history.edits.length &&
                edits.some(edit => edit.id === history.revision.lastEditId) &&
                edits.every(({ editor }) => editor?.type === 'User' && editor.login === OPERATOR_LOGIN && editor.id === operatorId);
        } catch { return false; }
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
