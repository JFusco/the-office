import { digest } from '../../../store/readback-evidence';
import type { offlineNativeEvidence } from '../../../workers/worker-completion';

type Native = ReturnType<typeof offlineNativeEvidence>;
export type NativeRead = { callId: string; inputSha256: string; outputSha256: string; output: string };
const settledBatch = /^const cmds=(\[[\s\S]*?\]);\s*const r=await Promise\.allSettled\(cmds\.map\(cmd=>tools\.exec_command\(\{cmd,[^{}]*\}\)\)\);r\.forEach\(text\);\s*$/;

function decode(text: string) {
    try { return JSON.parse(text); } catch { return undefined; }
}

/** Recognize retained runner results by their supported envelope and command position. Never run the input. */
export function nativeReads(native: Native, command: string): NativeRead[] {
    const matches: NativeRead[] = [];
    for (const call of native.calls) {
        const paired = native.outputs?.get(call.id) as { output?: unknown } | undefined;
        if (typeof call.input !== 'string' || !paired) continue;
        const read = (result: unknown) => {
            if (typeof result !== 'object' || !result) return;
            const value = result as { exit_code?: number; output?: unknown };
            if (value.exit_code === 0 && typeof value.output === 'string')
                matches.push({ callId: call.id, inputSha256: digest(call.input), outputSha256: digest(paired), output: value.output });
        };
        if (call.name === 'exec_command' && decode(call.input)?.cmd === command && typeof paired.output === 'string') {
            read(decode(paired.output));
        }
        const batch = call.name === 'exec' && settledBatch.exec(call.input);
        if (!batch || !Array.isArray(paired.output)) continue;
        const commands = decode(batch[1].replace(/,\s*\]$/, ']'));
        if (!Array.isArray(commands) || commands.some(item => typeof item !== 'string') ||
            paired.output.length !== commands.length + 1 || !paired.output[0]?.text?.startsWith('Script completed\n')) continue;
        for (const [index, cmd] of commands.entries()) {
            const result = cmd === command && decode(paired.output[index + 1]?.text);
            if (result?.status === 'fulfilled') read(result.value);
        }
    }
    return matches;
}
