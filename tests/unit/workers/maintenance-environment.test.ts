import { expect, test } from 'vitest';
import { GIT_HARDENING, KEPT_VARIABLES, maintenanceEnvironment } from '../../../server/workers/maintenance-environment';

const service = {
    HOME: '/Users/office', USER: 'office', LOGNAME: 'office', PATH: '/usr/bin:/bin', SHELL: '/bin/zsh', TMPDIR: '/tmp/office', LANG: 'en_US.UTF-8',
    CODEX_HOME: '/Users/office/.codex', CLAUDE_CONFIG_DIR: '/Users/office/.claude', HTTPS_PROXY: 'http://proxy.test:8080', NODE_EXTRA_CA_CERTS: '/etc/ca.pem',
    // Everything below reaches a credential, a helper or the operator's session and must not.
    SSH_AUTH_SOCK: '/tmp/agent.sock', GH_TOKEN: 'gh-token', GITHUB_TOKEN: 'github-token', GH_ENTERPRISE_TOKEN: 'ghe-token', NPM_TOKEN: 'npm-token',
    GIT_ASKPASS: '/usr/local/bin/askpass', SSH_ASKPASS: '/usr/local/bin/ssh-askpass', GIT_CONFIG_GLOBAL: '/Users/office/.gitconfig', GIT_DIR: '/elsewhere/.git',
    GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'credential.helper', GIT_CONFIG_VALUE_0: '/usr/local/bin/gh auth git-credential', GIT_SSH_COMMAND: 'ssh -i key',
    OFFICE_DATA_ROOT: '/office/data', OFFICE_PORT: '4318', XDG_CONFIG_HOME: '/Users/office/.config', CODEX_SANDBOX: 'seatbelt',
} as NodeJS.ProcessEnv;

test('only the providers\' start and sign-in variables pass through, then Git loads no helper, askpass or system configuration', () => {
    const environment = maintenanceEnvironment(service);
    expect(environment).toEqual({
        HOME: '/Users/office', USER: 'office', LOGNAME: 'office', PATH: '/usr/bin:/bin', SHELL: '/bin/zsh', TMPDIR: '/tmp/office', LANG: 'en_US.UTF-8',
        CODEX_HOME: '/Users/office/.codex', CLAUDE_CONFIG_DIR: '/Users/office/.claude', HTTPS_PROXY: 'http://proxy.test:8080', NODE_EXTRA_CA_CERTS: '/etc/ca.pem',
        GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0', GIT_CONFIG_COUNT: '2',
        GIT_CONFIG_KEY_0: 'credential.helper', GIT_CONFIG_VALUE_0: '', GIT_CONFIG_KEY_1: 'core.askPass', GIT_CONFIG_VALUE_1: '',
    });
    for (const name of ['SSH_AUTH_SOCK', 'GH_TOKEN', 'GITHUB_TOKEN', 'GH_ENTERPRISE_TOKEN', 'NPM_TOKEN', 'GIT_ASKPASS', 'SSH_ASKPASS', 'GIT_CONFIG_GLOBAL', 'GIT_DIR', 'GIT_SSH_COMMAND', 'OFFICE_DATA_ROOT'])
        expect(environment).not.toHaveProperty(name);
    expect(Object.values(environment)).not.toContain('/usr/local/bin/gh auth git-credential');
});

test('an absent variable stays absent, only the candidate workspace directory is added, and nothing overrides the Git settings', () => {
    expect(maintenanceEnvironment({ PATH: '/bin' })).toEqual({ PATH: '/bin', ...GIT_HARDENING });
    const extra = { NPM_CONFIG_WORKSPACE_DIR: '/work/candidate', GIT_ASKPASS: '/bin/askpass', SSH_AUTH_SOCK: '/tmp/agent.sock', GIT_CONFIG_VALUE_0: '/bin/helper', GIT_CONFIG_COUNT: '0' };
    const environment = maintenanceEnvironment({ PATH: '/bin' }, extra as { NPM_CONFIG_WORKSPACE_DIR: string });
    expect(environment).toEqual({ PATH: '/bin', NPM_CONFIG_WORKSPACE_DIR: '/work/candidate', ...GIT_HARDENING });
    expect(Object.isFrozen(KEPT_VARIABLES) && Object.isFrozen(GIT_HARDENING)).toBe(true);
    expect(KEPT_VARIABLES.some(name => /TOKEN|SSH_AUTH|ASKPASS|^GH_|^GITHUB_|^GIT_/.test(name))).toBe(false);
});

test('an editor in its private clone also reads no global Git configuration; every other launch keeps it', () => {
    expect(maintenanceEnvironment({ PATH: '/bin', HOME: '/h' }, {}, { privateGit: true })).toEqual({ PATH: '/bin', HOME: '/h', ...GIT_HARDENING, GIT_CONFIG_GLOBAL: '/dev/null' });
    expect(maintenanceEnvironment({ PATH: '/bin' })).not.toHaveProperty('GIT_CONFIG_GLOBAL');
});
