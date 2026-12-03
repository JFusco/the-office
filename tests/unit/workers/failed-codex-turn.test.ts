import { createHash, randomUUID } from 'node:crypto';
import { expect, test } from 'vitest';
import { cms, access23, access } from './bound-writer/fixtures';
import { failedCodexTurn, publishedTargetFailureRecorder } from '../../../server/workers/failed-codex-turn';

test('only a complete stream with one failed bound turn and no result can attest the failure', () => {
    const session = randomUUID();
    const thread = { type: 'thread.started', thread_id: session }, start = { type: 'turn.started' };
    const failed = { type: 'turn.failed', error: { message: 'model unavailable' } };
    const command = { type: 'command_execution', id: 'shell-1' };
    const jsonl = (...events: unknown[]) => events.map(e => JSON.stringify(e)).join('\n') + '\n';
    const valid = jsonl(thread, start, {type:'item.started', item: command}, {type:'item.completed', item: command}, failed);
    const collect = (raw: string) => {
        const run = failedCodexTurn();
        run.output('stderr', 'process diagnostics');
        run.output('stdout', raw.slice(0, 17));
        run.output('stdout', raw.slice(17));
        return run.rejected(session, 1);
    };
    expect(collect(valid)).toEqual({ kind: 'failed-native-turn', session, nativeExitCode: 1, stdoutSha256: createHash('sha256').update(valid).digest('hex') });
    for (const raw of [
        jsonl(thread, start), valid.trimEnd(), valid + '{', valid + jsonl(failed),
        jsonl(thread, start, thread, failed), jsonl({...thread, thread_id:randomUUID()}, start, failed),
        jsonl(thread, start, {...failed, thread_id:randomUUID()}),
        jsonl(thread, {...start, turn_id:'one'}, {...failed, turn_id:'two'}),
        jsonl(thread, start, {type:'turn.completed'}, failed),
        jsonl(thread, start, {type:'item.started', item: command}, failed),
        jsonl(thread, start, {type:'item.completed', item:{type:'agent_message', text:'completed work'}}, failed),
        jsonl(thread, start, {type:'unknown'}, failed), jsonl(thread, start, {type:'turn.failed'}),
        jsonl(thread, start, {type:'error', message:'x'.repeat(1024 * 1024)}, failed),
    ]) expect(collect(raw)).toBeUndefined();
});

test('tool updates and completions must match the kind and ID of the started item', () => {
    const session = randomUUID();
    function read(updated: string, completed: string) {
        const run = failedCodexTurn();
        for (const event of [
            {type:'thread.started', thread_id:session}, {type:'turn.started'},
            {type:'item.started', item:{type:'command_execution', id:'one'}},
            {type:'item.updated', item:{type:updated, id:'one'}},
            {type:'item.completed', item:{type:completed, id:'one'}},
            {type:'turn.failed', error:{message:'synthetic failure'}},
        ]) run.output('stdout', JSON.stringify(event) + '\n');
        return run.rejected(session, 1);
    }
    expect(read('command_execution', 'command_execution')).toMatchObject({session, nativeExitCode:1});
    expect(read('web_search', 'command_execution')).toBeUndefined();
    expect(read('command_execution', 'mcp_tool_call')).toBeUndefined();
});

test('only the approved original published-target route records failed turns even when another writer owns an episode', () => {
    const episode = '1'.repeat(64);
    expect(publishedTargetFailureRecorder({episode, route:cms})).toBeDefined();
    expect(publishedTargetFailureRecorder({episode, route:access23})).toBeUndefined();
    expect(publishedTargetFailureRecorder({episode, route:access})).toBeUndefined();
    expect(publishedTargetFailureRecorder({episode, route:{...cms, kind:'quota', role:'developer', observation:{
        worker:'fixture', project:cms.project, account:'fixture', at:'2026-12-01T00:00:00Z', until:'2026-12-01T01:00:00Z',
        replaySafe:true, window:'five_hour', basis:'provider',
    }}})).toBeUndefined();
    expect(publishedTargetFailureRecorder({episode:null, route:cms})).toBeUndefined();
    expect(publishedTargetFailureRecorder(undefined)).toBeUndefined();
});
