import type { Execute } from '../../../delivery/board/project-graphql';
import type { Store } from '../../../store/store';
import { appTrialComment } from './trial-comment';
import { appTrialPrEdit } from './trial-pr-edit';

/**
 * The trial command's one route (`app-trial-comment` on `/api/commands`): a packet keyed by `edit` is the pull request
 * description trial; anything else is a comment trial, parsed and refused there exactly as before.
 */
export function runAppTrial(store: Store, execute: Execute, input: unknown) {
    const packet = (input as { packet?: unknown } | null | undefined)?.packet;
    return packet && typeof packet === 'object' && 'edit' in packet ? appTrialPrEdit(store, execute, input) : appTrialComment(store, execute, input);
}
