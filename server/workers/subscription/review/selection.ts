import { cases, type Approach } from './cases';
import { recoveryAttempt, type RecoveryEntry } from './recovery-order';

export const studyId = /^r6-[a-f0-9]{32}$/;
export interface Review {
    id: string;
    approach: Approach;
    run?: string;
    recovery?: { study: string; attempt: RecoveryEntry['attempt']; isolatedCodex?: true };
}

// No free-form task, prompt, directory, settings or file arguments.
export function selection(args: string[]): Review | undefined {
    const [flag, provider, id, approach, option, run] = args;
    if (flag !== '--enable-review' || !cases.includes(id) ||
        (approach !== 'native' && approach !== 'checklist')) return;
    if (args.length === 4) return { id, approach };
    const isolated = provider === 'codex' && option === '--isolated-recovery';
    if (args.length === 7 && (provider === 'codex' || provider === 'claude') &&
        (option === '--recovery' || isolated) && studyId.test(run)) {
        const attempt = recoveryAttempt.safeParse(args[6]);
        if (attempt.success) {
            const recovery = { study: run, attempt: attempt.data };
            return { id, approach, recovery: isolated ? { ...recovery, isolatedCodex: true } : recovery };
        }
    }
    if (args.length === 6 && provider === 'claude' && option === '--run' && /^[a-f0-9]{32}$/.test(run))
        return { id, approach, run };
}
