import { describe, expect, it } from 'vitest';
import { prompt, cases } from '../../../../../server/workers/subscription/review/cases';
import { selection } from '../../../../../server/workers/subscription/review/selection';
import { choice } from '../../../../../server/workers/subscription/review/reply';
import { fixture, nativeLimit } from '../fixture';

const tag = '123456781234567812345678';

it('offers only named cases and the two fixed approaches', () => {
    expect(cases).toEqual(['01','02','03','04','05','06','07','08','09','10']);
    expect(selection(['--enable-review','claude','04','native'])).toEqual({ id:'04', approach:'native' });
    for (const args of [
        ['--enable','claude','04','native'], ['--enable-review','claude','11','native'],
        ['--enable-review','codex','01','native','arbitrary'], ['--enable-review','codex','01','read /tmp'],
        ['--enable-review','claude','__proto__','checklist'], ['--enable-review','claude','01'],
    ]) expect(selection(args)).toBeUndefined();
    expect(() => prompt('claude', 'invalid', 'native', tag)).toThrow();
    expect(() => prompt('codex', '01', 'native', tag + ' extra')).toThrow();
});

it('rejects stale, duplicate, extra and noncanonical answers', () => {
    expect(choice('codex', tag, ' { "answer": "' + tag + '-OK" }\n')).toBe('OK');
    for (const reply of [
        '{"answer":"aaaaaaaaaaaaaaaaaaaaaaaa-A"}', '{"answer":"' + tag + '-C"}',
        '{"answer":"' + tag + '-A","extra":1}', '{"answer":"' + tag + '-A","answer":"' + tag + '-B"}',
        '[{"answer":"' + tag + '-OK"}]', '{"answer":"' + tag + '-HELP"} trailing',
    ]) expect(() => choice('codex', tag, reply)).toThrow();
});

describe.each(['codex', 'claude'] as const)('%s manual review', provider => {
    it.each(['native', 'checklist'] as const)('reports one bounded %s selection without consulting the key', async approach => {
        const { state, run, claim } = fixture(provider);
        const review = { id:'01', approach };
        Object.assign(state.ctx, { review });
        // B is valid but incorrect for this case.
        const answer = state.ctx.tag + '-B';
        const result = provider === 'claude' ? answer : JSON.stringify({ answer });
        if (provider === 'codex') {
            state.rows[2].item.text = result;
            state.log.at(-1).payload.last_agent_message = result;
        } else {
            state.rows[1].message.content[0].text = state.rows[2].result = result;
        }
        let sent;
        state.before = (_, options) => { sent = options.input; };
        expect(await run()).toBe('B');
        expect(sent).toBe(prompt(provider, '01', approach, state.ctx.tag));
        expect(state.launches).toHaveLength(1);
        expect(state.probes).toHaveLength(3);
        claim().close();
    });

    it.each(provider === 'claude' ? [
        ['review reply format', '{"answer":"CODE-A"}'],
        ['review reply format', 'CODE-A\nCODE-B'],
        ['review reply format', ' CODE-OK'],
        ['review reply format', 'Pick A.\n\nCODE-B'],
        ['review request code', 'The sum differs.\n0123-B'],
        ['review choice', 'The sum differs.\n\nCODE-OTHER'],
        ['review reply format', 'CODE-HELP\n'],
        ['review reply format', 'CODE-B trailing'],
        ['review request code', 'aaaaaaaaaaaaaaaaaaaaaaaa-OK'],
        ['review request code', '1234-OK'],
        ['review choice', 'CODE-CHOICE'],
        ['review choice', 'CODE-ok'],
    ] : [
        ['review reply format', 'CODE-OK'],
        ['review reply format', 'prefix {"answer":"CODE-A"}'],
        ['review reply format', '{"answer":"CODE-A","answer":"CODE-B"}'],
        ['review reply format', '{"answer":"CODE-OK","extra":0}'],
        ['review request code', '{"answer":"aaaaaaaaaaaaaaaaaaaaaaaa-OK"}'],
        ['review request code', '{"answer":"1234-OK"}'],
        ['review choice', '{"answer":"CODE-CHOICE"}'],
        ['review choice', '{"answer":"CODE-ok"}'],
    ])('holds on %s without reporting provider content (%#)', async (reason, template) => {
        const { state, run, claim } = fixture(provider);
        Object.assign(state.ctx, { review: { id:'07', approach:'checklist' } });
        const reply = template.replaceAll('CODE', state.ctx.tag);
        if (provider === 'codex') {
            state.rows[2].item.text = state.log.at(-1).payload.last_agent_message = reply;
        } else {
            state.rows[1].message.content[0].text = state.rows[2].result = reply;
        }
        expect(await run()).toBe('held');
        expect(state.holds).toEqual([reason]);
        expect(state.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    });

    it.each(['decline','invalid case','limit','other exercise','account change'])('stops on %s', async fault => {
        const { state, run, claim } = fixture(provider);
        Object.assign(state.ctx, { review: { id:fault === 'invalid case' ? 'arbitrary' : '02', approach:'native' } });
        if (fault === 'decline') state.approved = false;
        if (fault === 'limit') {
            if (provider === 'codex') {
                state.rows.splice(2, 2, { type:'turn.failed', error:{ message:"You've hit your usage limit." } });
                state.log.splice(3);
            } else {
                state.rows.splice(1, 2, { type:'result', session_id:state.ctx.session, is_error:true,
                    terminal_reason:'api_error', api_error_status:429, api_error_origin:'first_party',
                    api_error_type:'rate_limit_error', api_error:'usage_limit_reached' });
            }
            state.onRun = nativeLimit;
        }
        if (fault === 'account change') {
            const answer = state.ctx.tag + '-HELP';
            const result = provider === 'claude' ? answer : JSON.stringify({ answer });
            if (provider === 'codex') {
                state.rows[2].item.text = state.log.at(-1).payload.last_agent_message = result;
            } else state.rows[1].message.content[0].text = state.rows[2].result = result;
            state.onRun = () => { state.status = 'invalid'; state.login.email = 'changed@example.invalid'; };
        }
        const denied = fault === 'decline' || fault === 'invalid case';
        const decision = denied ? 'declined' : fault === 'limit' ? 'limit' : 'held';
        expect(await run()).toBe(decision);
        expect(state.launches).toHaveLength(denied ? 0 : 1);
        if (decision === 'held') {
            const otherExercise = provider === 'claude' ? 'review reply format' : 'review choice';
            expect(state.holds).toEqual([fault === 'account change' ? 'account confirmation' : otherExercise]);
            expect(claim).toThrow('Outstanding launch');
        } else claim().close();
    });
});
