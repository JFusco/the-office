import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { coordination } from '../../../../server/scheduling/coordination';
import { Outbox } from '../../../../src/conversations/Outbox';
import type { HumanAction, OfficeSnapshot, TicketJob } from '../../../../src/shared';

const item = (id: string, detail: string, nextAction?: string): HumanAction => ({ id, title: 'GH-1 needs team follow-up', detail, role: 'pm',
    ticket: 'GH-1', url: '', status: 'open', createdAt: '', updatedAt: '', ...(nextAction ? { nextAction } : {}) });
function views(action: HumanAction, jobs: TicketJob[] = [], teamQueue: OfficeSnapshot['teamQueue'] = [], pickup?: { enabled: boolean; status: string }) {
    const snapshot = { ...initialSnapshot(), outbox: [action], project: { id: 'brain', name: 'Brain', provider: 'github' } } as unknown as OfficeSnapshot;
    snapshot.coordination = { ...coordination(), jobs, ...(pickup && { pickup }) };
    snapshot.teamQueue = teamQueue;
    const render = (initialId?: string) => renderToStaticMarkup(createElement(Outbox, { snapshot, initialId, sendMessage: async () => { throw Error('No chat expected'); } }));
    const card = Array.from(render().matchAll(/<button\b[^>]*\bdata-outbox-item\b[^>]*>[\s\S]*?<\/button>/g), match => match[0])[0];
    // The reply composer below may quote the item; the follow-up itself ends where it starts.
    return { card, detail: render(action.id).split('Your reply to')[0] };
}
const count = (text: string, part: string) => text.split(part).length - 1;

test('a readiness item shows its saved Next needed step once on the card and in the opened detail', () => {
    const { card, detail } = views(item('ticket-job:a', 'PR #272 has conflicts.\nNext needed: Alex resolves the branch conflicts.'));
    for (const view of [card, detail]) {
        expect(count(view, 'Alex resolves the branch conflicts')).toBe(1);
        expect(count(view, 'PR #272 has conflicts.')).toBe(1);
    }
});

test.each(['In progress', 'Ready'])('a model park names the %s pickup lane once on the Next line, with Joe moving the card', lane => {
    const instruction = `Move the card back to ${lane} to resume review.`;
    const { card, detail } = views(item('ticket-job:a', `choose\n${instruction}`));
    for (const view of [card, detail]) {
        expect(view).toContain(`Next: Joe · ${instruction}`);
        expect(view).not.toContain('Morgan · Move the card');
        expect(count(view, instruction)).toBe(1);
    }
});

test('a question about a pickup lane leaves only the next owner', () => {
    const question = 'Move the card back to which lane?';
    const { card, detail } = views(item('ticket-job:a', `Decision needed.\n${question}`));
    for (const view of [card, detail]) {
        expect(view).toContain('Next owner: Morgan');
        expect(view).toContain(question);
    }
});

test('an explicit next action repeated in the detail is said once, and other evidence stays available', () => {
    const { card, detail } = views(item('ticket-job:b', 'Original stop. Morgan reads back the original job.\nRun log: exit 1 in step publish.', 'Morgan reads back the original job.'));
    for (const view of [card, detail]) {
        expect(count(view, 'Morgan reads back the original job.')).toBe(1);
        expect(count(view, 'Original stop.')).toBe(1);
    }
    expect(detail).toContain('Run log: exit 1 in step publish.');
});

test('a delivery stop with no saved action names only its next owner, never a generic recheck instruction', () => {
    const { card, detail } = views(item('ticket-job:c', 'A [skip release] commit could not be shown to leave the package unchanged.'));
    for (const view of [card, detail]) {
        expect(view).toContain('Next owner: Morgan');
        expect(view).not.toContain('Ask Morgan to recheck');
    }
});

test('an intake stop without a saved action shows its cause and next owner', () => {
    const cause = 'Ownership visibility is unavailable. No source work started.';
    const { card, detail } = views(item('assignment:intake', 'Blocked: ' + cause));
    for (const view of [card, detail]) {
        expect(count(view, cause)).toBe(1);
        expect(count(view, 'Next owner: Morgan')).toBe(1);
        expect(view.indexOf('Next owner: Morgan')).toBeGreaterThan(view.indexOf(cause));
        expect(view).not.toContain('read the saved intake result');
    }
});

test('a current writer wait uses the owner of the matching project and job', () => {
    const recheck = 'Office rechecks the writer route at noon.';
    const action = { ...item('ticket-job:a', 'No qualified writer route.', recheck), status: 'watching' as const };
    const job: TicketJob = { id: 'a', key: 'GH-1', stage: 'implement', status: 'queued',
        pr: 0, prUrl: '', head: '', worktree: '', branch: '', steps: [], detail: 'Implementation queued.', requestedAt: '' };
    const writerRecovery = { phase: 'Waiting for an eligible writer', detail: action.detail, next: recheck, owner: 'Alex' as const, queuedWait: true as const };
    const { card, detail } = views(action, [job], [
        { project: 'other', projectName: 'Other', job, writerRecovery: { ...writerRecovery, owner: 'Office' } },
        { project: 'brain', projectName: 'Brain', job, writerRecovery },
    ]);
    for (const view of [card, detail]) {
        expect(count(view, 'Next: Alex · ' + recheck)).toBe(1);
        expect(count(view, recheck)).toBe(1);
    }
    expect(card).toContain('From Morgan');
});

test('a resolved conflict keeps its saved instruction after the job reaches approval', () => {
    const instruction = 'Alex resolves the branch conflicts.';
    const action = { ...item('ticket-job:a', 'PR #272 has conflicts.\nNext needed: ' + instruction), status: 'resolved' as const };
    const job: TicketJob = { id: 'a', key: 'GH-1', stage: 'lead-pr', status: 'watching', mergeApprovalRequired: true,
        pr: 272, prUrl: '', head: '', worktree: '', branch: '', steps: [], detail: 'Review passed.', requestedAt: '' };
    const { card, detail } = views(action, [job]);
    for (const view of [card, detail]) {
        expect(count(view, instruction)).toBe(1);
        expect(view).not.toContain('approve this exact reviewed head');
    }
});

test('a saved card-move instruction is Joe’s; a provider-wait recheck stays Morgan’s and names the effective pickup lane', () => {
    const parked = (extra: object, steps: unknown[] = []) => ({ id: 'p', key: 'GH-1', status: 'blocked', stage: 'review', steps, detail: 'Decision needed: choose',
        parked: { stage: 'review', reason: 'choose', at: '2026-12-01T00:00:00Z', published: true, ...extra } }) as unknown as TicketJob;
    const saved = 'After resolving the decision, move this issue card to Ready to resume review.';
    for (const view of Object.values(views(item('ticket-job:p', 'choose'), [parked({ instruction: saved })])))
        expect(view).toContain(`Next: Joe · ${saved}`);
    const wait = parked({}, [{ stage: 'review', result: { outcome: 'blocked', resolution: { kind: 'provider-wait' } } }]);
    const recheck = 'Morgan rechecks current upstream evidence. The card stays in Block';
    for (const [pickup, lane] of [[undefined, ' until deliberately moved to Ready;'], [{ enabled: true, status: 'In progress' }, ' until deliberately moved to In progress;'], [{ enabled: false, status: 'Ready' }, '; no approval']] as const)
        for (const view of Object.values(views(item('ticket-job:p', 'choose'), [wait], [], pickup))) {
            expect(view).toContain(`Next: ${recheck}${lane}`);
            expect(view).not.toContain('Joe ·');
            if (pickup?.status === 'In progress' || pickup?.enabled === false) expect(view).not.toContain('moved to Ready');
        }
});
