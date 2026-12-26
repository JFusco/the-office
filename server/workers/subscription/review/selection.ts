import { cases, caseIds, type Approach, type CaseSet } from './cases';
import { recoveryAttempt, type RecoveryEntry } from './recovery-order';

export const studyId = /^r6[hm]?-[a-f0-9]{32}$/;

// Bind the set before looking at a single answer or replaying a stored row.
export function studySet(study: string): CaseSet {
    if (!studyId.test(study)) throw Error('Invalid study');
    if (study.startsWith('r6m-')) return 'multi-file';
    return study.startsWith('r6h-') ? 'harder' : 'original';
}

export interface Review {
    id: string;
    approach: Approach;
    run?: string;
    recovery?: { study: string; attempt: RecoveryEntry['attempt']; isolatedCodex?: true };
}

// No free-form task, prompt, directory, settings or file arguments.
export function selection(args: string[]): Review | undefined {
    const [flag, provider, id, approach, option, run] = args;
    if (flag !== '--enable-review' || (approach !== 'native' && approach !== 'checklist')) return;
    if (args.length === 4 && cases.includes(id)) return { id, approach };
    const isolated = provider === 'codex' && option === '--isolated-recovery';
    if (args.length === 7 && (provider === 'codex' || provider === 'claude') &&
        (option === '--recovery' || isolated) && studyId.test(run)) {
        if (!caseIds(studySet(run)).includes(id)) return;
        const attempt = recoveryAttempt.safeParse(args[6]);
        if (attempt.success) {
            const recovery = { study: run, attempt: attempt.data };
            return { id, approach, recovery: isolated ? { ...recovery, isolatedCodex: true } : recovery };
        }
    }
    if (args.length === 6 && cases.includes(id) && provider === 'claude' && option === '--run' && /^[a-f0-9]{32}$/.test(run))
        return { id, approach, run };
}
