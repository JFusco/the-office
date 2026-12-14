import type { WriteOperation } from './write-operations';

/**
 * The fixed adapter of the pull request description trial (`app-trial/trial-pr-edit.ts`): one body-only PATCH, the
 * `rest-update-pull` mutation. No other publisher sends it.
 */
export const PR_EDIT_TRIAL_OPERATION = 'github-pr-edit-trial';

/** Routes whose pending trial may designate only the trial command's own adapter, never an ordinary harness write. */
const TRIAL_ONLY: Partial<Record<WriteOperation, string>> = { 'pr-edit': PR_EDIT_TRIAL_OPERATION };

/**
 * Why a pending trial on this route may not designate this adapter, or undefined. A `pr-edit` trial is qualified
 * only from the trial command's own observed edit, so an entry naming a delivery, CI or dependency-bot PATCH would
 * grant an App write that can never qualify. Other routes keep sharing their adapters with harness writes.
 */
export function trialAdapterRefusal(operation: WriteOperation, adapter: string): string | undefined {
    const only = TRIAL_ONLY[operation];
    return only && adapter !== only ? `a ${operation} trial may designate only the trial command's own adapter (${only})` : undefined;
}
