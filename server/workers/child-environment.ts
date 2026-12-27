const serviceOnly = ['OFFICE_HARPER_AUTHORITY_ROOT', 'OFFICE_HARPER_PREVIEW', 'OFFICE_HARPER_INBOX', 'OFFICE_HARPER_SEND'];

// Apply this last so neither a merged override nor a complete replacement
// can pass Harper's operator settings to a worker. Leave the Office tick alone.
function forWorker(environment: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
    if (!serviceOnly.some(name => environment[name] !== undefined)) return environment;
    const child: NodeJS.ProcessEnv = Object.assign(Object.create(null), environment);
    for (const name of serviceOnly) delete child[name];
    return child;
}

/**
 * The environment one child process starts with, less any names the caller removes (`envRemove`). It composes with
 * both environment forms without changing them: a merged environment (the service's own plus the caller's `env`)
 * has the names removed from what it inherits before `env` applies, and a replacement environment (`replaceEnv`,
 * already built as the child's whole map and passed here as `replaced`) has them removed from that map. When no
 * caller removals or service-only settings apply, preserve the original environment, merge or replacement.
 * The service's process.env is never changed.
 */
export function childEnvironment(options: { env?: Record<string, string>; envRemove?: readonly string[] }, replaced?: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
    const remove = options.envRemove ?? [];
    if (replaced) {
        for (const name of remove) delete replaced[name];
        return forWorker(replaced);
    }
    if (!remove.length) return forWorker(options.env ? { ...process.env, ...options.env } : process.env);
    const env: NodeJS.ProcessEnv = { ...process.env };
    for (const name of remove) delete env[name];
    return forWorker(Object.assign(env, options.env));
}
