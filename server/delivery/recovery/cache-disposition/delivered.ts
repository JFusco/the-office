import { cardStatus, projectCards, statusField, type Execute } from '../../board/project-graphql';
import { resolveLane } from '../../board/move-lane';
import { auditGhOptions } from '../workflow-audit/transport';
import type { Store } from '../../../store/store';
import { subject } from './decision';

export function deliveryReads(store: Store, execute: Execute, now = () => performance.now()) {
    const deadline = now() + 90_000, { project } = store;
    const read: Execute = async (program, args, options) => {
        const remaining = deadline - now();
        if (remaining <= 0) throw new Error('Delivery read deadline expired');
        const result = await execute(program, args, { ...options, ...auditGhOptions, timeout: Math.min(15_000, options?.timeout ?? 15_000, remaining) });
        if (now() >= deadline) throw new Error('Delivery read deadline expired');
        return result;
    };
    const api = async (path: string) => JSON.parse(await read('gh', ['api','--hostname','github.com','--method','GET','repos/' + subject.repository + '/' + path], { cwd: project.repo }));
    return async (merge: string) => {
        const [owner] = subject.repository.split('/');
        if (project.githubProject?.owner !== owner || project.githubProject.number !== 11 ||
            project.githubProject.url !== 'https://github.com/users/' + owner + '/projects/11' || project.target !== 'main')
            throw new Error('The approved Accessibility project board and target are required');
        const issue = await api('issues/39'), pull = await api('pulls/37');
        const root = 'https://github.com/' + subject.repository;
        if (issue.number !== 39 || issue.html_url !== root + '/issues/39' || issue.pull_request || issue.state !== 'closed' || issue.state_reason !== 'completed' ||
            pull.number !== 37 || pull.html_url !== root + '/pull/37' || pull.state !== 'closed' || pull.merged !== true ||
            !Number.isFinite(Date.parse(pull.merged_at)) || pull.merge_commit_sha !== merge || pull.base?.ref !== project.target ||
            pull.base?.repo?.full_name !== subject.repository) throw new Error('Current completed issue and merged PR evidence is required');
        const field = await statusField(store, read), done = resolveLane(field, 'Done');
        const cards = await projectCards(store, read, field.projectId, [{ kind: 'Issue', number: 39 }]);
        if (cards.length !== 1 || !cards[0].id || !done.id || !field.fieldId || await cardStatus(store, read, cards[0].id, field.fieldId) !== done.id)
            throw new Error('The unique current Accessibility issue card must be Done');
        return { issue: String(issue.html_url), pull: String(pull.html_url), merge, project: field.projectId, item: cards[0].id, field: field.fieldId, done: done.id };
    };
}
