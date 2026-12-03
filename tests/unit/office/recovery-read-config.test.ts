import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { localBindings, recoveryReadProject } from '../../../server/office/local-config';

const projects = [{ id: 'selected', provider: 'github' }, { id: 'azure', provider: 'azure' }] as const;

const disabled: unknown[] = [undefined, false, null, true, '', {}, { project: '' }, { project: 1 }, { project: ' selected' },
    { project: 'unknown' }, { project: 'azure' }, { project: 'selected', enabled: true }, [{ project: 'selected' }]];
test.each(disabled.map(input => ({ input })))(
    'recovery attribution is disabled for $input', ({ input }) => expect(recoveryReadProject(input, projects)).toBeUndefined(),
);

test('only an exact configured GitHub project is selected', () => {
    expect(recoveryReadProject({ project: 'selected' }, projects)).toBe('selected');
});

test('the optional setting preserves unrelated startup validation', () => {
    const root = mkdtempSync(join(tmpdir(), 'office-recovery-config-'));
    try {
        vi.stubEnv('VITEST', '');
        vi.stubEnv('NODE_ENV', 'development');
        writeFileSync(join(root, 'office-config.json'), JSON.stringify({ recoveryReadAttribution: { project: 4 }, projects: [] }));
        expect(recoveryReadProject(localBindings(root).recoveryReadAttribution, projects)).toBeUndefined();
        writeFileSync(join(root, 'office-config.json'), JSON.stringify({ recoveryReadAttribution: { project: 4 }, projects: [{}] }));
        expect(() => localBindings(root)).toThrow('Local project bindings are incomplete or duplicated');
    } finally {
        vi.unstubAllEnvs();
        rmSync(root, { force: true, recursive: true });
    }
});
