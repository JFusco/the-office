import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import { HEAD } from '../../support/fake-github';
import { nativeFixture } from './native-fixture';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { alertMarker } from '../../../../../server/delivery/intake/dependabot/alert-issue';
import { observeCoveredAlert } from '../../../../../server/delivery/closeout/covered-alert/observe';
import type { TicketJob } from '../../../../../src/shared';
import { candidateStatusSandbox } from '../../../../../server/delivery/closeout/covered-alert/checkout-status';
import { assertProtectedStatus, traceStatus } from './checkout-status-fixture';

export function providerFixture(accepted: Parameters<typeof nativeFixture>[2] = false, evidence?: Parameters<typeof nativeFixture>[4],
    dispatched?: Parameters<typeof nativeFixture>[5]) {
    const f = nativeFixture(dispatched?.record.issue ?? (accepted ? 114 : 115), undefined, accepted, false, evidence, dispatched);
    const { store, delivery, job, record } = f,
        { repository } = store.project;
    const root = 'https://github.com/' + repository,
        ownerNumber = accepted ? 112 : 111;
    const candidateHead = job.candidateBase!;
    const merge = 'c'.repeat(40),
        prev = 'd'.repeat(40),
        target = 'e'.repeat(40);
    const owner: TicketJob = {
        ...structuredClone(job),
        id: randomUUID(),
        key: 'GH-' + ownerNumber,
        stage: 'closeout',
        status: 'completed',
        pr: f.pr,
        prUrl: root + '/pull/' + f.pr,
        branch: 'renovate/dependencies',
        head: HEAD,
        mergeCommit: merge,
        worktree: '',
        steps: []
    };
    registerDeliveryFixture(store, owner);
    delivery.jobs.push(owner);
    const pr = {
        number: f.pr,
        html_url: owner.prUrl,
        head: { sha: HEAD, ref: owner.branch, repo: { full_name: repository } },
        base: { ref: 'main', repo: { full_name: repository } },
        state: 'closed',
        merged: true,
        merged_at: '2026-11-01T10:00:00Z',
        merged_by: { login: 'fixture-merge' },
        commits: 1,
        merge_commit_sha: merge
    };
    f.state.prs.push(pr);
    f.state.cards.push({ id: 'owner-card', kind: 'Issue', number: ownerNumber, status: 'done' });
    const assignees = [{ login: 'JFusco' }];
    const issue = {
        number: record.issue,
        html_url: root + '/issues/' + record.issue,
        node_id: 'I_original',
        state: 'open',
        state_reason: '',
        body: alertMarker(record.alert),
        user: { login: 'JFusco' },
        assignees
    };
    const ownerIssue = {
        node_id: 'I_owner',
        number: ownerNumber,
        html_url: root + '/issues/' + ownerNumber,
        state: 'closed',
        assignees
    };
    const alert = {
        number: record.alert,
        html_url: root + '/security/dependabot/' + record.alert,
        state: 'fixed',
        fixed_at: '2026-11-01T10:01:00Z',
        dependency: { package: { ecosystem: 'npm', name: 'pkg' }, manifest_path: 'pnpm-lock.yaml', version_requirement: '1.0.0' },
        security_vulnerability: { package: { ecosystem: 'npm', name: 'pkg' }, vulnerable_version_range: '< 2.0.0' },
        security_advisory: { ghsa_id: 'GHSA-fixture' }
    };
    alert.dependency.package.name = alert.security_vulnerability.package.name = record.package;
    const blob = (v: string) => `lockfileVersion: '9.0'\npackages:\n  ${record.package}@${v}: {}\nsnapshots:\n  ${record.package}@${v}: {}\n`;
    const common = resolve(f.repo, '.git'),
        admin = resolve(common, 'worktrees', 'candidate');
    const pack = resolve(common, 'objects', 'pack');
    mkdirSync(pack, { recursive: true });
    mkdirSync(admin, { recursive: true });
    writeFileSync(resolve(job.worktree, '.git'), 'gitdir: ' + admin + '\n');
    writeFileSync(resolve(admin, 'gitdir'), resolve(job.worktree, '.git') + '\n');
    f.state.local.head = candidateHead;
    f.state.targetTip = target;
    const history = { targetType: 'commit', targetRef: 'refs/heads/main', activities: [] as unknown[], commits: [] as unknown[] };
    const comments: any[] = [],
        events: any[] = [],
        writes: string[] = [];
    let lost = false,
        injected = '';
    const execute: typeof delivery.execute = async (program, args, opts) => {
        const path = args[1]?.replace('repos/' + repository + '/', ''),
            route = 'issues/' + record.issue;
        if (program === 'gh' && args[0] === 'issue' && args[1] === 'close' && args[2] === String(ownerNumber)) {
            ownerIssue.state = 'closed';
            return '';
        }
        if (program === candidateStatusSandbox) {
            const form = assertProtectedStatus(program, args);
            traceStatus(args, opts);
            program = 'git';
            args = form;
        }
        if (program === 'git') {
            if (args.includes('--show-toplevel')) return f.repo;
            if (args.includes('--git-path')) return pack;
            if (args[0] === 'config' && args[1] === '--null')
                return 'remote.origin.url\nhttps://github.com/' + repository + '.git\0';
            if (args.includes('--git-common-dir')) return common;
            if (args.includes('--absolute-git-dir')) return admin;
            if (args[0] === 'worktree' && args.includes('-z'))
                return ['worktree ' + job.worktree, 'HEAD ' + candidateHead, 'branch refs/heads/' + job.branch, '', ''].join('\0');
            if (args.includes('--porcelain=v2'))
                return [
                    '# branch.oid ' + candidateHead,
                    '# branch.head ' + job.branch,
                    ...(f.state.local.dirty ? ['? untracked'] : []),
                    ''
                ].join('\0');
            if (args[0] === 'show') return prev + ' ' + owner.head;
            if (args[0] === 'rev-list' && args.includes(merge + '..' + target)) return '1\n';
            if (args[0] === 'rev-parse' && args[1] === target + '~1') return merge;
            if (args[0] === 'log' && args.includes(merge + '..' + target)) return '';
            if (args[0] === 'log' && args.includes('-n')) return merge + '\n';
            if (args[0] === 'cat-file') {
                if (args[1]?.startsWith('--batch-check=')) return opts?.input!.trim() + ' commit\n';
                const content = blob(args[2].startsWith(prev) ? '1.0.0' : '2.0.0');
                return args[1] === '-s' ? String(Buffer.byteLength(content)) : content;
            }
        }
        if (program === 'gh' && args[0] === 'pr' && args[1] === 'view')
            return JSON.stringify({ closingIssuesReferences: [{ url: ownerIssue.html_url }] });
        if (program === 'gh' && args[0] === 'api') {
            if (path === 'issues?state=all&per_page=100') return JSON.stringify([[issue]]);
            if (path === route + '/comments' && args.includes('POST')) {
                writes.push('note');
                const posted = {
                    id: 301,
                    html_url: issue.html_url + '#issuecomment-301',
                    user: { login: 'JFusco' },
                    created_at: store.clock.now().toISOString(),
                    body: args.at(-1)!.slice(5)
                };
                comments.push(posted);
                if (injected === 'note' && !lost) {
                    lost = true;
                    throw new Error('Response lost');
                }
                return JSON.stringify(posted);
            }
            if (path === route && args.includes('PATCH')) {
                writes.push('close');
                issue.state = 'closed';
                issue.state_reason = 'completed';
                events.push({ id: 302, actor: { login: 'JFusco' }, event: 'closed', created_at: store.clock.now().toISOString() });
                if (injected === 'close' && !lost) {
                    lost = true;
                    throw new Error('Response lost');
                }
                return '{}';
            }
            if (path === route + '/comments?per_page=100') return JSON.stringify([comments]);
            if (path === route + '/events?per_page=100') return JSON.stringify([events]);
            if (path === route) return JSON.stringify(issue);
            if (path === 'issues/' + ownerNumber) return JSON.stringify(ownerIssue);
            if (path === 'pulls/' + f.pr) return JSON.stringify(pr);
            if (path === 'git/ref/heads/main') return JSON.stringify({ ref: history.targetRef, object: { type: history.targetType, sha: f.state.targetTip } });
            if (path === 'pulls/' + f.pr + '/commits?per_page=100') return JSON.stringify([history.commits]);
            if (path?.startsWith('activity?')) return JSON.stringify(history.activities);
            if (path === 'dependabot/alerts?state=open&per_page=100') return '[[]]';
            if (path === 'dependabot/alerts/' + record.alert) return JSON.stringify(alert);
        }
        return f.execute(program, args, opts);
    };
    delivery.execute = execute;
    f.engine.implementationOwnership = async () => ({ complete: true, fresh: true, ownership: { status: 'clear' } }) as any;
    store.state.outbox = currentOutbox(store);
    const context = { delivery, stores: () => new Map([[store.project.id, store]]), roots: f.roots, assessors: [f.authority] };
    return {
        ...f,
        context,
        owner,
        pr,
        alert,
        issue,
        ownerIssue,
        writes,
        comments,
        events,
        execute,
        history,
        lose: (stage: string) => {
            injected = stage;
        },
        poll: () => observeCoveredAlert(context, record)
    };
}

export function prewriterFixture(known = false) {
    const f = providerFixture();
    const { job, record, store } = f;
    store.state.workLog = [];
    store.db.prepare('DELETE FROM work_claims WHERE id=?').run(f.work.claimId!);
    const hint = {
        state: 'fixed' as const,
        projectId: store.project.id,
        repository: store.project.repository,
        jobId: job.id,
        issue: record.issue,
        trackingId: record.id,
        alert: record.alert,
        observedAt: '2026-11-02T00:00:00Z',
        fixedAt: known ? f.alert.fixed_at : null
    };
    Object.assign(job, {
        status: 'queued', worktree: '', branch: '', head: '', candidateBase: '', stop: undefined,
        dependabotWriterObservation: hint, dependabotWriterWait: { fixedHandoff: true }
    });
    store.state.outbox = currentOutbox(store).filter((row) => row.id !== 'ticket-job:' + job.id);
    return { ...f, hint };
}
