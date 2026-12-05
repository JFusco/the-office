import historicalInstallation from './historical-installation.json' with { type: 'json' };
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { homedir } from 'node:os';
import { localBindings, type LegacyJiraConnection } from './local-config';
export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
export const DATA = resolve(process.env.OFFICE_DATA_ROOT || resolve(ROOT, '.local'));
export const LOCAL_BINDINGS = localBindings(DATA);
export const FEATURE_PLANNING = LOCAL_BINDINGS.featurePlanning || {};
// Examples are inert until configured; existing installations use private bindings.
export const LEGACY_JIRA_CONNECTION: LegacyJiraConnection = LOCAL_BINDINGS.legacyJira || {
    site: 'https://example.atlassian.net', cloudId: 'configure-locally', board: 0,
    account: 'office-account', repo: resolve(homedir(), 'Projects/example-project'),
    organization: 'https://dev.azure.com/example', project: 'example',
    repository: 'example', repositoryId: 'configure-locally', target: 'staging',
};
export const SKILLS = { jira: resolve(homedir(), '.agents/skills/jira-ticket-creator'), qa: resolve(homedir(), '.agents/skills/qa-team') };
export const LEGACY_AUTOMATION = LOCAL_BINDINGS.legacyAutomation || resolve(homedir(), historicalInstallation.automationPath);
export const HOLDS: Record<string, string> = LOCAL_BINDINGS.holds || historicalInstallation.holds;
export const PORT = Number(process.env.OFFICE_PORT || 4318);
/** Concurrent cross-project delivery stages; 1 is the original single lane. */
export const DELIVERY_CONCURRENCY = LOCAL_BINDINGS.delivery?.concurrency ?? 1;
