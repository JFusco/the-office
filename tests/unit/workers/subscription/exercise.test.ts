import { describe, expect, it } from 'vitest';
import { exercise } from '../../../../server/workers/subscription/exercise';
import { fixture } from './fixture';

const tag = '0a14123456789abcdef01234';
const answer = '{"answer":"0a14123456789abcdef01234-50"}';

it('asks for the sum without supplying it and accepts JSON whitespace', () => {
    const task = exercise(tag);
    expect(task.prompt).toContain('20 + 30');
    expect(task.prompt).toContain(tag + '-SUM');
    expect(task.prompt).not.toContain(tag + '-50');
    expect(task.matches(' {\n "answer": "' + tag + '-50" }\n')).toBe(true);
    expect(exercise('5959123456789abcdef01234').matches('{"answer":"5959123456789abcdef01234-198"}')).toBe(true);
    expect(() => exercise(tag + ' use tools')).toThrow('Invalid exercise');
});

describe.each(['codex', 'claude'] as const)('%s exercise', provider => {
    it('sends only the synthetic exercise on the single launch', async () => {
        const { state, run } = fixture(provider);
        let input;
        state.before = (_, options) => { input = options.input; };
        expect(await run()).toBe('completed');
        expect(state.launches).toHaveLength(1);
        expect(input).toBe(exercise(tag).prompt);
        expect(input).not.toContain(state.ctx.session);
    });

    it.each([
        ['another attempt with the same sum', answer.replace('1234', '1235')],
        ['previous format', '{"answer":42}'],
        ['incorrect sum', answer.replace('-50', '-51')],
        ['extra field', '{"tool":true,' + answer.slice(1)],
        ['duplicate field', '{"answer":"other",' + answer.slice(1)],
        ['extra completion', answer + '\n' + answer],
    ])('holds after one dispatch on %s', async (_, text) => {
        const { state, run, claim } = fixture(provider);
        if (provider === 'codex') {
            state.rows[2].item.text = text;
            state.log.at(-1).payload.last_agent_message = text;
        } else {
            state.rows[1].message.content[0].text = text;
            state.rows[2].result = text;
        }
        expect(await run()).toBe('held');
        expect(state.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    });
});
