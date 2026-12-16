import type { EffectIntent } from '../../../../src/shared';
import type { Store } from '../../../../server/store/store';
import { azureBinding } from '../../../../server/office/project-bindings';
import { followProduction } from '../../../../server/jira-azure/production/follow-production';
import { jiraStore, ticket, decision } from '../parking/fixtures';

export function promotionEffects(store: Store): EffectIntent[] {
    const rows = store.db.prepare("SELECT body FROM effects WHERE id GLOB 'promotion-pr:*' ORDER BY rowid").all() as { body: string }[];
    return rows.map(row => JSON.parse(row.body));
}

export function promotions() {
    const { store, clock } = jiraStore(), azure = azureBinding(store.project);
    const add = (key: string, head: string) => {
        const t = ticket('Ready for Staging');
        Object.assign(t, { key, runId: `run-${key}`, stage: 'complete', activity: 'idle', commit: head.repeat(40) });
        t.results['staging-qa'] = decision('', { outcome: 'passed', commit: t.commit });
        store.state.tickets.push(t);
        return t;
    };
    const first = add('QA-11', 'a'), second = add('QA-12', 'b');
    const writes: string[][] = [], reads: string[][] = [];
    const row = (id: number, args: string[] = []) => ({
        pullRequestId: id, repository: { id: azure.repositoryId }, status: 'active',
        sourceRefName: 'refs/heads/staging', targetRefName: 'refs/heads/production',
        description: args.slice(args.indexOf('--description') + 1).join('\n'),
    });
    const rows: ReturnType<typeof row>[] = [];
    const io = {
        read: async <T>(args: string[]) => {
            reads.push(args);
            if (args.includes('commitDiffs')) return { aheadCount: args.includes('baseVersion=staging') ? 0 : 1 } as T;
            if (args[2] === 'show') return rows.find(pr => String(pr.pullRequestId) === args[args.indexOf('--id') + 1]) as T;
            if (args[2] === 'list') {
                const matching = rows.filter(pr => args.includes('all') || pr.status === 'active');
                const skip = args.includes('--skip') ? Number(args[args.indexOf('--skip') + 1]) : 0;
                const top = args.includes('--top') ? Number(args[args.indexOf('--top') + 1]) : matching.length;
                return matching.slice(skip, skip + top) as T;
            }
            throw new Error('Unexpected Azure operation');
        },
        write: async <T>(args: string[]) => {
            writes.push(args);
            return await provider.send(args) as T;
        },
    };
    const provider = {
        send: async (args: string[]): Promise<{ pullRequestId: number }> => {
            const created = row(300 + writes.length, args);
            rows.push(created);
            return created;
        },
    };
    const poll = () => followProduction(store, azure, io);
    return { store, clock, azure, first, second, add, writes, reads, rows, row, provider, poll, io };
}
