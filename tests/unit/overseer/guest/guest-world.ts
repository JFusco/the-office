import { claudeReader, codexReader } from '../../../../server/overseer/reader-profiles';

/** Synthetic guest facts for the guest identity suites; nothing here is measured from a real file. */

export const hex = (digit: string) => digit.repeat(64);

/** The three allowed devices, deliberately out of canonical order. */
export const deviceInput = () => [
    { role: 'verdict', kind: 'serial', hostInput: false },
    { role: 'packet', kind: 'block', readOnly: true },
    { role: 'scratch', kind: 'block', readOnly: false },
];

export const guestInput = (): Record<string, any> => ({
    host: { os: { build: '24D70', arch: 'arm64' } },
    launcher: { path: '/Users/runner/overseer/guest/launcher', sha256: hex('1') },
    kernel: { sha256: hex('2'), commandLine: 'console=hvc1 ro quiet' },
    initrd: { sha256: hex('3') },
    root: { sha256: hex('4'), readOnly: true },
    resources: { cpus: 2, memoryMiB: 2048 },
    devices: deviceInput(),
});

/** Provider identities take their provider, program, argv and tools from the real reader builders. */
export const claudeInput = (): Record<string, any> => {
    const selection = claudeReader({ path: '/opt/readers/claude/claude', version: '2.1.328', sha256: hex('5') }, 'claude-fixture', 'high');
    return { provider: selection.profile.provider, path: selection.program.path, version: selection.program.version, platform: 'linux-arm64', sha256: selection.program.sha256, argv: [...selection.argv], tools: [...selection.tools] };
};

export const codexInput = (): Record<string, any> => {
    const selection = codexReader({ path: '/opt/readers/codex/codex', version: '0.167.0-alpha.4.1', sha256: hex('6') }, 'gpt-fixture', 'medium');
    return {
        provider: selection.profile.provider, path: selection.program.path, version: selection.program.version, platform: 'linux-arm64', sha256: selection.program.sha256,
        argv: [...selection.argv], tools: [...selection.tools], bwrap: { path: '/usr/bin/bwrap', sha256: hex('7') },
    };
};
