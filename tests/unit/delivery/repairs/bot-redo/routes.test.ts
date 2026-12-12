import { expect, test } from 'vitest';
import { renovateControl } from '../../../../../server/delivery/repairs/bot-redo/pin-courier-rebase';

test.each([
    ['one unchecked box', 'a\n- [ ] <!-- rebase-check -->Rebase\nCloses #5', { route: 'renovate-checkbox', body: 'a\n- [x] <!-- rebase-check -->Rebase\nCloses #5' }],
    ['one checked box', 'a\n- [x] <!-- rebase-check -->Rebase', { route: 'renovate-requested' }],
    ['no box', 'a\n- [ ] Rebase', { route: 'renovate-unavailable' }],
    ['two boxes', '- [ ] <!-- rebase-check -->a\n- [ ] <!-- rebase-check -->b', { route: 'renovate-unavailable' }],
])('Renovate’s control with %s', (_kind, body, expected) => {
    expect(renovateControl(body)).toEqual(expected);
});
