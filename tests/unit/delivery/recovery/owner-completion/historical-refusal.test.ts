import { readFileSync, renameSync, symlinkSync, unlinkSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { historicalRefusal } from '../../../../../server/delivery/recovery/owner-completion/historical-refusal';
import { cleanupFakes } from '../../support/fake-github';
import { historicalFixture } from './historical-fixture';

afterEach(cleanupFakes);

test.each(['original', 'conflicting owner', 'no account', 'side work', 'tool in history', 'no positive witness', 'missing file',
    'symlinked ancestor', 'missing time', 'invalid time', 'late time'])('reads one historical terminal and transcript: %s', fault => {
    const {f, job, entries, projects, nativeDir} = historicalFixture(1), entry = entries[0];
    if (fault === 'conflicting owner') entry.rows.push({...entry.rows[0], accountUuid:crypto.randomUUID()});
    if (fault === 'no account') delete entry.rows[0].accountUuid;
    if (fault === 'side work') entry.rows.push({type:'assistant',sessionId:entry.worker.id,isSidechain:true});
    if (fault === 'tool in history') entry.rows[2].message.content = [{type:'tool_use', id:'call', name:'Read', input:{}}];
    if (fault === 'no positive witness') entry.assistant.failedResponseHadNoToolCall = false;
    entry.save();
    if (fault === 'missing file') unlinkSync(entry.native);
    if (fault === 'symlinked ancestor') { renameSync(nativeDir,nativeDir + '-other'); symlinkSync(nativeDir + '-other',nativeDir); }
    const completion = JSON.parse(readFileSync(entry.path('provider-completion.json'),'utf8'));
    if (fault === 'missing time') delete completion.at;
    if (fault === 'invalid time') completion.at = 'unknown';
    if (fault === 'late time') completion.at = new Date(Date.parse(entry.worker.endedAt) + 1).toISOString();
    const read = () => historicalRefusal(f.store,job,entry.worker,{...completion, hashes:{}},projects);
    if (fault === 'original') expect(read()).toMatchObject({refusal:{source:'historical-native', at:entry.at, replaySafe:true},
        receipts:{native:expect.stringMatching(/^[a-f0-9]{64}$/)}});
    else expect(read).toThrow();
});
