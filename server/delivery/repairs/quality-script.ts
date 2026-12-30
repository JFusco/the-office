import { z } from 'zod';

const script = /^bash --noprofile --norc -- (scripts\/[A-Za-z0-9_-]+\.sh)$/;
const step = z.strictObject({ name: z.string().optional(), run: z.string().regex(script) });
const profile = z.strictObject({
    name: z.literal('Quality'),
    on: z.literal('push').or(z.tuple([z.literal('push')])),
    permissions: z.strictObject({ contents: z.literal('read') }),
    jobs: z.strictObject({ quality: z.strictObject({
        name: z.string().optional(),
        'runs-on': z.literal('ubuntu-latest'),
        'timeout-minutes': z.number().int().positive().optional(),
        steps: z.tuple([
            z.strictObject({ name: z.string().optional(), uses: z.literal('actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1'),
                with: z.strictObject({ 'persist-credentials': z.literal(false) }) }),
            step,
        ]),
    }) }),
});

export function qualityEntry(workflow: unknown) {
    const parsed = profile.safeParse(workflow);
    if (!parsed.success || JSON.stringify(parsed.data).includes('$' + '{{'))
        throw Error('Quality retry requires a read-only workflow. Verify checkout credentials, triggers and script steps.');
    return script.exec(parsed.data.jobs.quality.steps[1].run)![1];
}

// A closed grammar, never a shell evaluator. No substitutions, option operands,
// env reads, implicit package hooks, dynamic paths or arbitrary interpreters.
export function qualityInputs(source: string) {
    const lines = source.split('\n');
    if (lines.at(-1) === '') lines.pop();
    if (lines.shift() !== 'set -eu' || !lines.length || lines.length > 32)
        throw Error('Quality script needs a bounded set of literal file tests');
    return lines.map(line => {
        const test = /^test -[frs] ([A-Za-z0-9_][A-Za-z0-9_.-]*(?:\/[A-Za-z0-9_][A-Za-z0-9_.-]*)*)$/.exec(line);
        if (!test || test[1].length > 240) throw Error('Verify unsupported Quality script commands and inputs before closeout');
        return test[1];
    });
}
