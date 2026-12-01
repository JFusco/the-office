import { expect, test } from 'vitest';
import { POLICIES } from '../../../../server/workers/qualification/qualification-command';
import { REQUIRED_CONTROLS } from '../../../../server/workers/qualification/required-controls';

test('the command knows every policy, its provider and every stage it qualifies', () => {
    expect(Object.keys(POLICIES).sort()).toEqual(Object.keys(REQUIRED_CONTROLS).sort());
    expect(Object.values(POLICIES).flatMap(policy => policy.stages).sort()).toEqual(['browser-verification', 'draft-pr', 'maintenance-blocker', 'package-verification', 'proposal', 'proposal', 'proposal', 'proposal-issue', 'proposal-plan', 'proposal-plan-review', 'proposal-review', 'vendor-review']);
});

test('install names its policy: a held or unenforceable one is refused before the record file is opened, and the record must name the same policy', async () => {
    const { qualificationCommand } = await import('../../../../server/workers/qualification/qualification-command');
    const { vi } = await import('vitest');
    const errors: string[] = [];
    const spy = vi.spyOn(console, 'error').mockImplementation((message: string) => { errors.push(message); });
    try {
        // The record path does not exist: a read would fail with ENOENT, so the refusal must come first.
        for (const [policy, prefix] of [['claude-editor-isolated', 'held:'], ['claude-editor', 'unenforceable:'], ['codex-checks-browser', 'unenforceable:']] as const) {
            await expect(qualificationCommand(['install', '--project', 'cms-field-vocabulary', '--policy', policy, '--record', '/nonexistent/record.json'])).resolves.toBe(1);
            expect(errors.at(-1)).toMatch(new RegExp(`^Not installed: ${prefix}`));
        }
        await expect(qualificationCommand(['install', '--project', 'cms-field-vocabulary', '--record', '/nonexistent/record.json'])).resolves.toBe(1);
        expect(errors.at(-1)).toBe('install needs --policy ID');
        const { mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
        const { tmpdir } = await import('node:os');
        const { resolve } = await import('node:path');
        const dir = mkdtempSync(resolve(tmpdir(), 'office-install-')), file = resolve(dir, 'record.json');
        writeFileSync(file, JSON.stringify({ policy: 'codex-checks' }));
        try {
            await expect(qualificationCommand(['install', '--project', 'cms-field-vocabulary', '--policy', 'codex-reader', '--record', file])).resolves.toBe(1);
            expect(errors.at(-1)).toBe('Not installed: the record names codex-checks, not codex-reader');
        } finally { rmSync(dir, { recursive: true, force: true }); }
    } finally { spy.mockRestore(); }
});
