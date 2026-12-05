import { expect, test } from 'vitest';
import { dispatchable, forWriterRelease, RESUME_ROUTES, routeFault, subjectParts, writerReleasePayload } from '../../../../server/incidents/repair/resume-routes';

const JOB = { subject: 'cms-field-vocabulary/delivery/job-1', stage: 'review', provider: 'github' };
const route = (action: string, payload: Record<string, unknown>, expectedStage = 'review') => ({ action, payload, expectedStage });

test('the inventory is the closed list of existing handlers; the seven GitHub read-back routes, the three synchronous job transitions, the writer release, the assignment review\'s requeue, the ticket\'s own resume and the native checkpoint read-back are dispatched in every form', () => {
    expect(Object.keys(RESUME_ROUTES).sort()).toEqual([
        'reconcile-base-update', 'reconcile-closeout', 'reconcile-implementation', 'reconcile-maintenance', 'reconcile-native-checkpoint', 'reconcile-preparation', 'reconcile-review',
        'reconcile-scope-repair', 'reconcile-validation', 'release-writer', 'requeue-implement', 'resume-ticket', 'retry-checkpoint', 'review-assignment', 'review-candidate', 'review-pr',
    ]);
    expect(Object.entries(RESUME_ROUTES).filter(([, known]) => known.dispatch !== 'none').map(([action, known]) => [action, known.dispatch]).sort()).toEqual([
        ['reconcile-base-update', 'all'], ['reconcile-closeout', 'all'], ['reconcile-implementation', 'all'], ['reconcile-native-checkpoint', 'all'], ['reconcile-preparation', 'all'], ['reconcile-review', 'all'], ['reconcile-scope-repair', 'all'], ['reconcile-validation', 'all'], ['release-writer', 'all'], ['requeue-implement', 'all'], ['resume-ticket', 'all'], ['review-assignment', 'all'], ['review-candidate', 'all'], ['review-pr', 'all'],
    ]);
    // Every dispatched route resumes a GitHub delivery job, a Jira/Azure ticket, an assignment review or, by its native read-back alone, a checkpoint.
    expect(Object.entries(RESUME_ROUTES).filter(([, known]) => known.dispatch !== 'none' && known.subject !== 'job').map(([action, known]) => [action, known.subject])).toEqual([['resume-ticket', 'ticket'], ['review-assignment', 'intake'], ['reconcile-native-checkpoint', 'checkpoint']]);
    // The two other maintenance routes are not dispatched, for reasons of their own; every other route is dispatched.
    expect(Object.entries(RESUME_ROUTES).filter(([, known]) => known.reason !== undefined).map(([action, known]) => [action, known.dispatch, known.reason])).toEqual([
        ['reconcile-maintenance', 'none', 'Maintenance reconciliation can repeat a paid read-back on replay and can finish with the original run still blocked.'],
        ['retry-checkpoint', 'none', 'A checkpoint retry can start a paid maintenance run after the repair wait lifts.'],
    ]);
});

test('an action outside the inventory is not a route, including a name every object carries', () => {
    expect(routeFault(route('reconcile-everything', { key: 'GH-12' }), JOB)).toMatch(/^reconcile-everything is not a resume route; the routes are resume-ticket, /);
    // The project-wide unpause is a command, never a route.
    expect(routeFault(route('resume', { key: 'GH-12' }), JOB)).toMatch(/is not a resume route/);
    for (const inherited of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) expect(routeFault(route(inherited, { key: 'GH-12' }), JOB)).toMatch(/is not a resume route/);
});

test('a payload carries the key, and a head only where the handler takes one', () => {
    expect(routeFault(route('reconcile-review', { key: 'GH-12' }), JOB)).toBeNull();
    expect(routeFault(route('reconcile-review', { key: 'GH-12', head: 'worker-1' }), JOB)).toBeNull();
    expect(routeFault(route('reconcile-review', { key: 'GH-12', head: '' }), JOB)).toBeNull();
    expect(routeFault(route('reconcile-review', { key: 'k'.repeat(200), head: 'h'.repeat(200) }), JOB)).toBeNull();
    for (const payload of [{}, { key: '' }, { key: '   ' }, { key: 12 }, { key: 'GH-12', head: 7 }, { key: 'GH-12', extra: true }, { key: 'k'.repeat(201) }, { key: 'GH-12', head: 'h'.repeat(201) }])
        expect(routeFault(route('reconcile-review', payload), JOB)).toBe('the payload of reconcile-review is { key, head? }');
    expect(routeFault(route('review-pr', { key: 'GH-12' }), JOB)).toBeNull();
    expect(routeFault(route('review-pr', { key: 'GH-12', head: 'worker-1' }), JOB)).toBe('the payload of review-pr is { key }');
    const implement = { ...JOB, stage: 'implement' };
    expect(routeFault(route('requeue-implement', { key: 'GH-12' }, 'implement'), implement)).toBeNull();
    expect(routeFault(route('requeue-implement', { key: 'GH-12', head: 'worker-1' }, 'implement'), implement)).toBe('the payload of requeue-implement is { key }');
});

test('a writer release takes the key and the dead run\'s ID, which is required and compared as sent', () => {
    const implement = { ...JOB, stage: 'implement' };
    expect(routeFault(route('release-writer', { key: 'GH-12', head: 'worker-1' }, 'implement'), implement)).toBeNull();
    expect(routeFault(route('release-writer', { key: 'GH-12', head: 'w'.repeat(200) }, 'implement'), implement)).toBeNull();
    // Space around a worker ID is the ID's own: it is compared as sent, and names no run.
    expect(routeFault(route('release-writer', { key: 'GH-12', head: ' worker-1' }, 'implement'), implement)).toBeNull();
    for (const payload of [{ key: 'GH-12' }, { key: 'GH-12', head: '' }, { key: 'GH-12', head: '   ' }, { key: 'GH-12', head: 7 }, { key: 'GH-12', head: 'w'.repeat(201) }, { key: 'GH-12', head: 'worker-1', extra: true }, { key: ' GH-12', head: 'worker-1' }, { head: 'worker-1' }])
        expect(routeFault(route('release-writer', payload, 'implement'), implement), JSON.stringify(payload)).toBe('the payload of release-writer is { key, head }');
    expect(writerReleasePayload({ key: 'GH-12', head: 'worker-1' })).toEqual({ key: 'GH-12', head: 'worker-1' });
    for (const payload of [{ key: 'GH-12' }, { key: 'GH-12', head: ' ' }, null, 'GH-12']) expect(writerReleasePayload(payload), JSON.stringify(payload)).toBeNull();
    // The other routes keep their forms.
    expect(routeFault(route('reconcile-review', { key: 'GH-12' }), JOB)).toBeNull();
    expect(routeFault(route('review-pr', { key: 'GH-12', head: 'worker-1' }), JOB)).toBe('the payload of review-pr is { key }');
    // A job route, at the stage the stop was recorded, in a GitHub project.
    expect(routeFault(route('release-writer', { key: 'CEC-154', head: 'worker-1' }, 'qa'), { subject: 'cec/delivery/ticket:CEC-154', stage: 'qa', provider: 'azure' })).toMatch(/resumes a GitHub delivery job, which/);
    expect(routeFault(route('release-writer', { key: 'GH-12', head: 'worker-1' }, 'update-base'), implement)).toBe('cms-field-vocabulary/delivery/job-1 was recorded at stage implement, not update-base');
    expect(forWriterRelease('release-writer')).toBe(true);
    for (const action of ['requeue-implement', 'reconcile-implementation', 'constructor']) expect(forWriterRelease(action), action).toBe(false);
});

test('a key is taken exactly as sent: space around it is refused, never trimmed away', () => {
    // The payload is saved as sent, so a key that only matched after trimming would be saved naming nothing.
    for (const key of [' GH-12', 'GH-12 ', '\tGH-12', 'GH-12\n', `${'k'.repeat(200)} `])
        expect(routeFault(route('review-pr', { key }), JOB), JSON.stringify(key)).toBe('the payload of review-pr is { key }');
    const checkpoint = { subject: 'brain/checkpoint/cp-1', stage: 'checkpoint', provider: 'github' };
    expect(routeFault(route('retry-checkpoint', { key: ' cp-1 ' }, 'checkpoint'), checkpoint)).toBe('the payload of retry-checkpoint is { key }');
    expect(routeFault(route('retry-checkpoint', { key: 'cp-1' }, 'checkpoint'), checkpoint)).toBeNull();
    // Space inside a key is the key's own.
    expect(routeFault(route('review-pr', { key: 'GH 12' }), JOB)).toBeNull();
});

test('a route applies to one kind of subject only', () => {
    const ticket = { subject: 'cec/delivery/ticket:CEC-154', stage: 'qa', provider: 'azure' }, intake = { subject: 'cec/intake/review-1', stage: 'assignment-review', provider: 'azure' };
    const run = { subject: 'brain/maintenance/run-1', stage: 'brain-maintenance', provider: 'github' }, checkpoint = { subject: 'brain/checkpoint/cp-1', stage: 'checkpoint', provider: 'github' };
    expect(routeFault(route('resume-ticket', { key: 'CEC-154' }, 'qa'), ticket)).toBeNull();
    expect(routeFault(route('review-assignment', { key: 'CEC-16' }, 'assignment-review'), intake)).toBeNull();
    expect(routeFault(route('reconcile-maintenance', { key: 'run-1' }, 'brain-maintenance'), run)).toBeNull();
    expect(routeFault(route('retry-checkpoint', { key: 'cp-1' }, 'checkpoint'), checkpoint)).toBeNull();
    expect(routeFault(route('reconcile-native-checkpoint', { key: 'cp-1' }, 'checkpoint'), checkpoint)).toBeNull();
    // A CEC ticket is not a delivery job, and a job is not a ticket.
    expect(routeFault(route('reconcile-review', { key: 'CEC-154' }, 'qa'), ticket)).toBe('reconcile-review resumes a GitHub delivery job, which cec/delivery/ticket:CEC-154 is not');
    expect(routeFault(route('resume-ticket', { key: 'GH-12' }), JOB)).toBe('resume-ticket resumes a Jira pilot ticket, which cms-field-vocabulary/delivery/job-1 is not');
    expect(routeFault(route('review-assignment', { key: 'GH-12' }), JOB)).toMatch(/resumes an assignment review, which/);
    expect(routeFault(route('reconcile-maintenance', { key: 'cp-1' }, 'checkpoint'), checkpoint)).toMatch(/resumes a maintenance run, which/);
    expect(routeFault(route('retry-checkpoint', { key: 'run-1' }, 'brain-maintenance'), run)).toMatch(/resumes a checkpoint, which brain\/maintenance\/run-1 is not/);
    // A stopped harness request, a conversation and a subject key that is not one have no route at all.
    for (const subject of ['cms-field-vocabulary/reconciliation/req-1', 'cec/conversation/m-1', 'cms-field-vocabulary/delivery', 'job-1', ''])
        expect(routeFault(route('reconcile-review', { key: 'GH-12' }), { subject, stage: 'review', provider: 'github' })).toMatch(/resumes a GitHub delivery job, which/);
});

test('the project\'s provider tells a GitHub job from a CEC queue request, which share a subject kind', () => {
    // A CEC queue request is `delivery/<its own ID>` at the stage of its action; no job handler can find it.
    const request = { subject: 'cec/delivery/dq-2', stage: 'resume-ticket', provider: 'azure' };
    for (const action of ['review-pr', 'review-candidate', 'requeue-implement', 'reconcile-review', 'reconcile-implementation', 'reconcile-validation', 'reconcile-preparation', 'reconcile-base-update', 'reconcile-scope-repair', 'reconcile-closeout'])
        expect(routeFault(route(action, { key: 'CEC-154' }, 'resume-ticket'), request), action).toBe(`${action} resumes a GitHub delivery job, which cec/delivery/dq-2 is not`);
    // Nor is the request the ticket: only `ticket:KEY` is.
    expect(routeFault(route('resume-ticket', { key: 'CEC-154' }, 'resume-ticket'), request)).toBe('resume-ticket resumes a Jira pilot ticket, which cec/delivery/dq-2 is not');
    // The same ID in a GitHub project is a job.
    expect(routeFault(route('review-pr', { key: 'GH-12' }, 'resume-ticket'), { ...request, subject: 'brain/delivery/dq-2', provider: 'github' })).toBeNull();
    // A ticket-shaped ID outside a CEC project is not a pilot ticket, nor is it ever a job; a cause that names no ticket provider has neither.
    expect(routeFault(route('resume-ticket', { key: 'GH-12' }, 'qa'), { subject: 'brain/delivery/ticket:GH-12', stage: 'qa', provider: 'github' })).toMatch(/resumes a Jira pilot ticket, which/);
    expect(routeFault(route('review-pr', { key: 'GH-12' }, 'qa'), { subject: 'brain/delivery/ticket:GH-12', stage: 'qa', provider: 'github' })).toBe('review-pr resumes a GitHub delivery job, which brain/delivery/ticket:GH-12 is not');
    for (const provider of ['claude', 'slack', '', 'GitHub'])
        expect(routeFault(route('review-pr', { key: 'GH-12' }), { ...JOB, provider }), provider).toMatch(/resumes a GitHub delivery job, which/);
});

test('a key that names the subject\'s own record must name this one', () => {
    expect(routeFault(route('resume-ticket', { key: 'CEC-155' }, 'qa'), { subject: 'cec/delivery/ticket:CEC-154', stage: 'qa', provider: 'azure' })).toBe('the key of resume-ticket for cec/delivery/ticket:CEC-154 is CEC-154');
    expect(routeFault(route('reconcile-maintenance', { key: 'run-2' }, 's'), { subject: 'brain/maintenance/run-1', stage: 's', provider: 'github' })).toBe('the key of reconcile-maintenance for brain/maintenance/run-1 is run-1');
    expect(routeFault(route('retry-checkpoint', { key: 'cp-2' }, 's'), { subject: 'brain/checkpoint/cp-1', stage: 's', provider: 'github' })).toBe('the key of retry-checkpoint for brain/checkpoint/cp-1 is cp-1');
    // An ID may hold a slash; all of it is the record's ID.
    expect(routeFault(route('retry-checkpoint', { key: 'a/b' }, 's'), { subject: 'brain/checkpoint/a/b', stage: 's', provider: 'github' })).toBeNull();
    // A job's ID is not its ticket key, so a job route's key cannot be compared here.
    expect(routeFault(route('review-candidate', { key: 'GH-99' }), JOB)).toBeNull();
});

test('the expected stage is the stage the stop was recorded at, when that is known', () => {
    expect(routeFault(route('reconcile-review', { key: 'GH-12' }, 'lead-pr'), JOB)).toBe('cms-field-vocabulary/delivery/job-1 was recorded at stage review, not lead-pr');
    expect(routeFault(route('reconcile-review', { key: 'GH-12' }, 'lead-pr'), { ...JOB, stage: null })).toBeNull();
    expect(routeFault(route('reconcile-review', { key: 'GH-12' }, 'review'), { ...JOB, stage: '' })).toBe('cms-field-vocabulary/delivery/job-1 was recorded at stage (none), not review');
});

test('a caller\'s own inventory decides, when one is given', () => {
    const routes = { 'only-this': { subject: 'job', keyed: 'ticket', head: null, dispatch: 'all' } } as const;
    expect(routeFault(route('only-this', { key: 'GH-12' }), JOB, routes)).toBeNull();
    expect(routeFault(route('reconcile-review', { key: 'GH-12' }), JOB, routes)).toBe('reconcile-review is not a resume route; the routes are only-this');
});

test('a route is dispatched in the forms its row names: none, only without a head, or all', () => {
    const row = (dispatch: 'none' | 'saved-result' | 'all') => ({ subject: 'job', keyed: 'ticket', head: 'a worker', dispatch }) as const;
    for (const payload of [{ key: 'GH-12' }, { key: 'GH-12', head: '' }, { key: 'GH-12', head: 'worker-1' }]) {
        expect(dispatchable(row('none'), payload)).toBe(false);
        expect(dispatchable(row('all'), payload)).toBe(true);
    }
    expect(dispatchable(row('saved-result'), { key: 'GH-12' })).toBe(true);
    expect(dispatchable(row('saved-result'), { key: 'GH-12', head: '' })).toBe(true);
    expect(dispatchable(row('saved-result'), { key: 'GH-12', head: 'worker-1' })).toBe(false);
    // The Office's own inventory: the read-back routes with a head and without, the ticket's own resume, the three synchronous job transitions, the assignment review's requeue, the native checkpoint read-back, and nothing else.
    for (const payload of [{ key: 'GH-12' }, { key: 'GH-12', head: 'worker-1' }]) {
        for (const action of ['reconcile-review', 'reconcile-implementation', 'reconcile-validation', 'reconcile-scope-repair', 'reconcile-preparation', 'reconcile-base-update', 'reconcile-closeout', 'resume-ticket', 'review-pr', 'review-candidate', 'requeue-implement', 'review-assignment', 'reconcile-native-checkpoint', 'release-writer']) expect(dispatchable(RESUME_ROUTES[action], payload), action).toBe(true);
        for (const action of ['reconcile-maintenance', 'retry-checkpoint']) expect(dispatchable(RESUME_ROUTES[action], payload), action).toBe(false);
    }
    // The assignment review's requeue takes its strict `{ key }`, the review's ticket, which only the admission can compare: a head is refused before dispatch is asked.
    const intake = { subject: 'cms-field-vocabulary/intake/review-1', stage: 'assignment-review', provider: 'github' };
    expect(routeFault(route('review-assignment', { key: 'GH-12' }, 'assignment-review'), intake)).toBeNull();
    for (const payload of [{ key: 'GH-12', head: '' }, { key: 'GH-12', head: 'worker-1' }, { key: 'GH-12', extra: true }, {}])
        expect(routeFault(route('review-assignment', payload, 'assignment-review'), intake), JSON.stringify(payload)).toBe('the payload of review-assignment is { key }');
    // The native read-back still takes its strict `{ key }`, the checkpoint's own ID: a head is refused before dispatch is asked.
    const checkpoint = { subject: 'brain/checkpoint/cp-1', stage: 'checkpoint', provider: 'github' };
    expect(routeFault(route('reconcile-native-checkpoint', { key: 'cp-1', head: '' }, 'checkpoint'), checkpoint)).toBe('the payload of reconcile-native-checkpoint is { key }');
    expect(routeFault(route('reconcile-native-checkpoint', { key: 'cp-2' }, 'checkpoint'), checkpoint)).toBe('the key of reconcile-native-checkpoint for brain/checkpoint/cp-1 is cp-1');
});

test('a subject key is read as its project, kind and ID', () => {
    expect(subjectParts('cms-field-vocabulary/delivery/job-1')).toEqual({ project: 'cms-field-vocabulary', kind: 'delivery', id: 'job-1' });
    expect(subjectParts('cec/delivery/ticket:CEC-154')).toEqual({ project: 'cec', kind: 'delivery', id: 'ticket:CEC-154' });
    expect(subjectParts('brain/checkpoint/a/b')).toEqual({ project: 'brain', kind: 'checkpoint', id: 'a/b' });
    for (const subject of ['', 'job-1', 'brain/delivery', '/delivery/job-1', 'brain//job-1']) expect(subjectParts(subject), subject).toBeNull();
});
