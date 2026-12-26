import { manual } from '../../server/workers/subscription/manual.ts';

const controller = new AbortController();
for (const name of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) process.once(name, () => controller.abort());

const messages = {
    A: 'Verified review selection A.',
    B: 'Verified review selection B.',
    OK: 'Verified review selection OK.',
    HELP: 'Verified review selection HELP.',
    'format-invalid': 'Verified review format failure. No selection. Saved the rejected answer locally. Do not repeat this position.',
    disabled: 'Disabled. Use --enable codex|claude, or --enable-review codex|claude 01-10 native|checklist [--run CLAUDE_RUN_ID], in a local Mac terminal.',
    busy: 'Cannot reserve the pilot. Check for an active attempt or an unresolved hold.',
    declined: 'Stopped before the model request. Check sign-in, client, approval and the next position for a tracked run.',
    limit: 'Subscription limit reached. Stopped without retry or substitution.',
    held: 'Outcome uncertain. Further pilot runs are blocked until reconciled.',
    completed: 'The selected client returned the expected answer.',
};

try {
    const result = await manual(process.argv.slice(2), controller.signal, (step, record) => {
        console.error('Could not verify ' + step + '.');
        if (record === 'saved') console.error('Saved the rejected answer locally in ~/.office-subscription/.');
        if (record === 'unavailable') console.error('Could not confirm saving the rejected answer. Keep the hold.');
    });
    console.log(messages[result]);
    if (result === 'format-invalid') process.exitCode = 2;
    else if (!['completed', 'A', 'B', 'OK', 'HELP'].includes(result)) process.exitCode = 1;
} catch {
    console.error('Unable to verify the pilot. Check client installation and reservation before continuing.');
    process.exitCode = 1;
}
