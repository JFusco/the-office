import { expect, it } from 'vitest';
import { fixture, nativeLimit } from './fixture';

it.each(['client exit', 'event stream', 'reservation release', 'Codex events', 'Codex receipt', 'Codex request count', 'exercise answer',
    'account confirmation', 'executable identity', 'Claude activity', 'Claude response'])(
    'reports only a fixed check name after a hold at %s', async check => {
        const { state, run, claim } = fixture(check.startsWith('Claude') ? 'claude' : 'codex');
        const secret = 'private synthetic output';
        const fail = () => { throw Error(secret); };
        if (check === 'client exit') state.onRun = fail;
        if (check === 'Codex events') state.rows[0].type = secret;
        if (check === 'Codex receipt') state.log[0].payload.cwd = secret;
        if (check === 'Codex request count') state.log.splice(3, 1);
        if (check === 'event stream') state.rows[1] = undefined;
        if (check === 'reservation release') state.failRelease = true;
        if (check === 'exercise answer') {
            state.rows[2].item.text = secret;
            state.log.at(-1).payload.last_agent_message = secret;
        }
        if (check === 'account confirmation') state.onRun = () => { state.status = secret; };
        if (check === 'executable identity') state.onRun = () => { state.client.verify = fail; };
        if (check === 'Claude activity') state.rows[0].tools = [secret];
        if (check === 'Claude response') state.rows[1].message.content[0].text = secret;
        expect(await run()).toBe('held');
        expect(state.holds).toEqual([check]);
        expect(state.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    },
);

it('reports a Codex receipt hold when a named refusal has a native tool call', async () => {
    const { state, run, claim } = fixture('codex');
    state.rows.splice(2, state.rows.length - 2, { type: 'turn.failed', error: { message: "You've hit your usage limit." } });
    state.log.splice(3, state.log.length - 3, { type: 'response_item', payload: { type: 'function_call' } });
    state.onRun = nativeLimit;
    expect(await run()).toBe('held');
    expect(state.holds).toEqual(['Codex receipt']);
    expect(state.launches).toHaveLength(1);
    expect(claim).toThrow('Outstanding launch');
});

it.each([true, false])('does not report a hold for an ordinary approval decision %s', async approved => {
    const { state, run, claim } = fixture('codex');
    state.approved = approved;
    expect(await run()).toBe(approved ? 'completed' : 'declined');
    expect(state.holds).toEqual([]);
    claim().close();
});

it('labels a consistent but incorrect Claude reply', async () => {
    const { state, run, claim } = fixture('claude');
    state.rows[1].message.content[0].text = state.rows[2].result = 'incorrect';
    expect(await run()).toBe('held');
    expect(state.holds).toEqual(['exercise answer']);
    expect(claim).toThrow('Outstanding launch');
});

it('identifies a failed exit with no event stream', async () => {
    const { state, run, claim } = fixture('codex');
    state.rows.length = 0;
    state.onRun = nativeLimit;
    expect(await run()).toBe('held');
    expect(state.holds).toEqual(['client exit']);
    expect(claim).toThrow('Outstanding launch');
});
