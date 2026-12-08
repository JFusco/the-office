import type { Execute } from '../../publication/original-git';

/** The inspection uses buffered output. Bound it before parsing, and stop the child on overflow. */
export async function boundedOutput(
    execute: Execute, program: string, args: string[], options: NonNullable<Parameters<Execute>[2]>, limit: number,
) {
    const controller = new AbortController();
    let bytes = 0;
    const value = await execute(program, args, {
        ...options, signal: controller.signal,
        onOutput(stream, chunk) {
            if (stream !== 'stdout') return;
            bytes += Buffer.byteLength(chunk);
            if (bytes > limit) controller.abort();
        },
    });
    if (controller.signal.aborted || Buffer.byteLength(value) > limit) throw new Error('Inspection output unavailable');
    return value;
}
