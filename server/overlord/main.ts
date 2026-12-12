import { fileURLToPath } from 'node:url';
import { command } from '../workers/process';
import { observerCommand } from './command';

try {
    const result = await observerCommand(process.argv.slice(2), {
        node: process.execPath, entry: fileURLToPath(import.meta.url), loader: fileURLToPath(import.meta.resolve('tsx')),
        now: () => new Date(), request: fetch,
        github: (gh, args) => command(gh, args, { readOnly: true, timeout: 30000 }),
    });
    console.log(typeof result === 'string' ? result.trimEnd() : JSON.stringify(result));
} catch {
    console.error('Overlord stopped. Inspect the local arguments, private lock and checkpoint before retrying.');
    process.exitCode = 1;
}
