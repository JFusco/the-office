import historicalInstallation from './historical-installation.json' with { type: 'json' };
import type { LegacyJiraConnection } from './local-config';
import type { PromptBinding } from './project-bindings-config';

/** Prompt authority captured for the original installation. */
export function legacyProjectPrompt(connection: LegacyJiraConnection): PromptBinding {
    return {
        authority: historicalInstallation.authority,
        preview: historicalInstallation.preview,
        htmlFallback: true,
        preflightStatuses: ['In Progress', 'Code Review', 'Ready for QA', 'QA', 'In Review'],
        // A copy of the whole legacy block, so the REPOSITORY line serializes exactly as before.
        repository: structuredClone(connection),
    };
}
