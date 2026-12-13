import { expect, test } from 'vitest';
import { launchAgent } from '../../../server/overlord/launch-agent';

test('a single login agent pins its paths without shells, model clients or desktop apps', () => {
    const paths = { data: '/private/A & B', entry: '/stable/main.ts', gh: '/tools/gh', node: '/tools/node', loader: '/tools/tsx.mjs', port: 4318 };
    const xml = launchAgent(paths);
    expect(xml).toContain('<string>check</string>');
    expect(launchAgent(paths, true)).toBe(xml.replace('<string>check</string>', '<string>drive</string>'));
    expect(xml).toContain('<key>StartInterval</key><integer>300</integer>');
    expect(xml).toContain('<key>RunAtLoad</key><true/>');
    expect(xml).toContain('A &amp; B');
    const forbidden = /Codex|Claude|\.app\b|sh -c|KeepAlive/;
    expect(xml).not.toMatch(forbidden);
    expect(launchAgent({ ...paths, node: '/Applications/Example.app/Contents/MacOS/node' })).toMatch(forbidden);
    for (const gh of ['gh', '/tools/gh\n']) expect(() => launchAgent({ ...paths, gh })).toThrow();
});
