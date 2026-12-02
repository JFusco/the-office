import type { DependabotAlertIssue } from '../../../../src/shared';
import { savedAuthor } from '../../../github/identity/office-authors';
import { activeEffectId } from '../../harness/effect';
import { readRepo } from '../../intake/dependabot/qualify';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

export function coveredIssueReadback(
    delivery: { store: Pick<GitHubDelivery['store'], 'project' | 'getEffect'>; execute: GitHubDelivery['execute'] },
    record: DependabotAlertIssue,
    node: string
) {
    const { store, execute } = delivery,
        path = 'issues/' + record.issue,
        url = 'https://github.com/' + store.project.repository + '/' + path;
    const intent = (key: string) => store.getEffect(activeEffectId(store, 'harness:' + record.id + ':' + key));
    const afterDispatch = (date: string, dispatched: string) =>
        Number.isFinite(Date.parse(date)) && Date.parse(date) >= Math.floor(Date.parse(dispatched) / 1000) * 1000;
    async function comment(body: string) {
        const marker = '<!-- office-dependabot-alert-closed:' + record.alert + ' -->';
        const comments = (await readRepo(store, execute, path + '/comments?per_page=100', true)).filter((c: any) =>
            String(c.body || '').includes(marker)
        );
        if (!comments.length) return null;
        const c = comments[0], effect = intent('close-comment');
        if (
            comments.length !== 1 ||
            !effect?.dispatchedAt ||
            c.user?.login !== savedAuthor(effect) ||
            c.body !== body ||
            !Number.isSafeInteger(c.id) ||
            c.id <= 0 ||
            c.html_url !== url + '#issuecomment-' + c.id ||
            !afterDispatch(c.created_at, effect.dispatchedAt)
        )
            throw new Error('Closing comment lacks attributable fixed-state evidence.');
        const saved = effect.receipt as { id?: number } | null;
        if ((saved?.id !== undefined || effect.status === 'verified') && saved?.id !== c.id)
            throw new Error('The saved closing comment was replaced.');
        return { commented: true as const, id: Number(c.id) };
    }
    async function closure() {
        const source = await readRepo(store, execute, path);
        if (source.number !== record.issue || source.node_id !== node || source.html_url !== url || source.pull_request)
            throw new Error('Tracking issue identity changed.');
        const lifecycle = (await readRepo(store, execute, path + '/events?per_page=100', true)).filter((e: any) =>
            ['reopened', 'closed'].includes(e.event)
        );
        const event = lifecycle.at(-1),
            effect = intent('close');
        if (source.state === 'open' && !event) return null;
        if (
            source.state !== 'closed' ||
            source.state_reason !== 'completed' ||
            event?.event !== 'closed' ||
            !effect?.dispatchedAt ||
            event.actor?.login !== savedAuthor(effect) ||
            !Number.isSafeInteger(event.id) ||
            event.id <= 0 ||
            !afterDispatch(event.created_at, effect.dispatchedAt) ||
            lifecycle.some((e: any) => e.event === 'reopened')
        )
            throw new Error('Tracking issue closure or reopening requires reconciliation.');
        const saved = effect.receipt as { event?: number } | null;
        if (lifecycle.length !== 1 || ((saved?.event !== undefined || effect.status === 'verified') && saved?.event !== event.id))
            throw new Error('The saved issue closure was replaced.');
        return { closed: true, event: Number(event.id) };
    }
    return { comment, closure };
}
