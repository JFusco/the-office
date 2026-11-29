import { AS_COMMITTED } from '../../release/release-floor';
import { GIT_HARDENING, KEPT_VARIABLES } from '../../workers/maintenance-environment';

/**
 * The complete environment of one harness Git command on an editor clone or its candidate (#612), in place of the
 * service's: no inherited repository selector, object directory, helper, askpass, prompt or optional lock; commits as
 * made (no replacement refs or graft file) and no lazy fetch; no protocol at all, except `file` for the clone and the
 * handback fetch. Only the one read of the candidate's own author and hooks path keeps the operator's global
 * configuration.
 */
export function gitEnvironment(options: { protocol?: 'file'; globalConfig?: boolean } = {}, source: NodeJS.ProcessEnv = process.env): Record<string, string> {
    const environment: Record<string, string> = {};
    for (const name of KEPT_VARIABLES) { const value = source[name]; if (typeof value === 'string') environment[name] = value; }
    return { ...environment, ...GIT_HARDENING, ...AS_COMMITTED, GIT_ALLOW_PROTOCOL: options.protocol ?? '', GIT_OPTIONAL_LOCKS: '0',
        ...(options.globalConfig ? {} : { GIT_CONFIG_GLOBAL: '/dev/null' }) };
}
