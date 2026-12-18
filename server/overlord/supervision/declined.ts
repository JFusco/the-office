import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import { digest } from '../../store/readback-evidence';
import { decision } from './contract';

type Binding = { id: string; instance: string; commit: string; policy: string };
const exclusive = { flag: 'wx', mode: 0o600, flush: true };

function read(dir: string, name: string) {
    const saved = readBoundedBytesNoFollowSync(join(dir, name), 16384, process.getuid?.());
    if ('bytes' in saved) return JSON.parse(saved.bytes.toString('utf8'));
}

/** Only an explicit refusal before intervention can create this record. Keep the original result for receipt comparison. */
export function saveDeclined(dir: string, binding: Binding, result: unknown) {
    writeFileSync(join(dir, binding.id + '.declined.json'),
        JSON.stringify({ binding, result, at: Date.now() }), exclusive);
}

/** One later checked drive may use the same model decision. Losing the reply or crashing after the claim consumes it. */
export function claimDeclined(dir: string, binding: Binding) {
    const { id, commit } = binding;
    try {
        const saved = read(dir, id + '.declined.json');
        if (!saved || digest(saved.binding) !== digest(binding) || !Number.isSafeInteger(saved.at) ||
            saved.at > Date.now() || Date.now() - saved.at > 30 * 60000) return;
        const proof = read(dir, id + '.receipt.json');
        if (proof?.head !== commit || proof.started?.decisionId !== id || proof.result !== digest(saved.result)) return;
        const selected = decision.parse(saved.result);
        writeFileSync(join(dir, id + '.revisited'), proof.result, exclusive);
        return selected;
    } catch { return; }
}
