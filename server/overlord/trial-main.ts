import { command } from '../workers/process';
import { trialCommand } from './trial-command';

// Separate from the observer entry point. Provider diagnostics and file contents never reach stdout.
try {
    console.log(JSON.stringify(await trialCommand(process.argv.slice(2), process.cwd(), command)));
} catch {
    console.error('Office App operation stopped. Inspect the original checkpoint receipt before another action.');
    process.exitCode = 1;
}
