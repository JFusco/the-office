import { digest } from '../../../store/readback-evidence';
import type { offlineNativeEvidence } from '../../../workers/worker-completion';

type Native = ReturnType<typeof offlineNativeEvidence>;
export type NativeRead = { command: string; callId: string; inputSha256: string; outputSha256: string; output: string };
const settledBatch = /^const cmds=(\[[\s\S]*?\]);\s*const r=await Promise\.allSettled\(cmds\.map\(cmd=>tools\.exec_command\(\{cmd,[^{}]*\}\)\)\);r\.forEach\(text\);\s*$/;

function decode(text: string) {
    try { return JSON.parse(text); } catch { return undefined; }
}

/** Recognize retained runner results by their supported envelope and command position. Never run the input. */
export function nativeReads(native: Native, command: string | ((command: string) => boolean)): NativeRead[] {
    const accepts = typeof command === 'string' ? (candidate: string) => candidate === command : command;
    const matches: NativeRead[] = [];
    for (const call of native.calls) {
        const paired = native.outputs?.get(call.id) as { output?: unknown } | undefined;
        if (typeof call.input !== 'string' || !paired) continue;
        const read = (cmd: string, result: unknown) => {
            if (typeof result !== 'object' || !result) return;
            const value = result as { exit_code?: number; output?: unknown };
            if (value.exit_code === 0 && typeof value.output === 'string')
                matches.push({ command: cmd, callId: call.id, inputSha256: digest(call.input), outputSha256: digest(paired), output: value.output });
        };
        if (call.name === 'exec_command' && typeof paired.output === 'string') {
            const cmd = decode(call.input)?.cmd;
            if (typeof cmd === 'string' && accepts(cmd)) read(cmd, decode(paired.output));
        }
        const batch = call.name === 'exec' && settledBatch.exec(call.input);
        if (!batch || !Array.isArray(paired.output)) continue;
        const commands = decode(batch[1].replace(/,\s*\]$/, ']'));
        const header = paired.output[0]?.text;
        if (!Array.isArray(commands) || commands.some(item => typeof item !== 'string') ||
            paired.output.length !== commands.length + 1 || typeof header !== 'string' || !header.startsWith('Script completed\n')) continue;
        for (const [index, cmd] of commands.entries()) {
            const text = paired.output[index + 1]?.text;
            if (!accepts(cmd) || typeof text !== 'string') continue;
            const result = decode(text);
            if (result?.status === 'fulfilled') read(cmd, result.value);
        }
    }
    return matches;
}
