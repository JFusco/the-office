/**
 * The complete environment a qualified #612 maintenance worker starts with, in place of the service's. D1 at
 * `0ff32fc0` observed a configured Git credential helper answering inside the sandbox (`credential-helper-read`), and
 * every maintenance launch inherited the whole service environment: the operator's agent socket, token variables
 * and Git's configured helpers.
 *
 * This keeps only what the providers need to start and sign in (home, user, path, shell, temporary directory,
 * locale, their own configuration directories, proxies and certificates). It also clears Git's credential helper
 * and askpass program at the highest precedence, so no system, global or repository helper is configured, and turns
 * off Git's terminal prompt. It removes configured routes only: a worker can still name a readable helper or program
 * itself, so this is defense in depth, never a verified denial.
 */
export const KEPT_VARIABLES: readonly string[] = Object.freeze([
    'HOME', 'USER', 'LOGNAME', 'PATH', 'SHELL', 'TMPDIR', 'LANG', 'LC_ALL', 'LC_CTYPE', 'TZ', 'TERM',
    'CLAUDE_CONFIG_DIR', 'CODEX_HOME',
    'HTTP_PROXY', 'HTTPS_PROXY', 'NO_PROXY', 'ALL_PROXY', 'http_proxy', 'https_proxy', 'no_proxy', 'all_proxy',
    'SSL_CERT_FILE', 'SSL_CERT_DIR', 'NODE_EXTRA_CA_CERTS',
]);

/** Git settings applied last: no system configuration, no credential helper, no askpass program, no prompt. */
export const GIT_HARDENING: Readonly<Record<string, string>> = Object.freeze({
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_TERMINAL_PROMPT: '0',
    GIT_CONFIG_COUNT: '2',
    GIT_CONFIG_KEY_0: 'credential.helper', GIT_CONFIG_VALUE_0: '',
    GIT_CONFIG_KEY_1: 'core.askPass', GIT_CONFIG_VALUE_1: '',
});

/**
 * The replacement environment: the kept variables present in `source`, the harness's candidate workspace directory
 * when it has one (the only addition it may make), then the Git settings. An editor in its private clone also reads
 * no global Git configuration (`GIT_CONFIG_GLOBAL=/dev/null`): its identity and hooks path come from the clone's own
 * harness-written configuration (`editor-clone.ts`).
 */
export function maintenanceEnvironment(source: NodeJS.ProcessEnv, extra: { readonly NPM_CONFIG_WORKSPACE_DIR?: string } = {}, options: { privateGit?: boolean } = {}): Record<string, string> {
    const environment: Record<string, string> = {};
    for (const name of KEPT_VARIABLES) {
        const value = source[name];
        if (typeof value === 'string') environment[name] = value;
    }
    if (typeof extra.NPM_CONFIG_WORKSPACE_DIR === 'string') environment.NPM_CONFIG_WORKSPACE_DIR = extra.NPM_CONFIG_WORKSPACE_DIR;
    return { ...environment, ...GIT_HARDENING, ...(options.privateGit ? { GIT_CONFIG_GLOBAL: '/dev/null' } : {}) };
}
