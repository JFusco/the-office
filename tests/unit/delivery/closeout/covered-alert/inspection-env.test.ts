import { afterEach, expect, test } from 'vitest';
import { inspectionEnv, inspectionOverrides } from '../../../../../server/delivery/closeout/covered-alert/inspection-env';

const fixed = [
    'GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_NAMESPACE', 'GIT_INDEX_FILE',
    'GIT_SHALLOW_FILE', 'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES',
    'GIT_CONFIG', 'GIT_REPLACE_REF_BASE', 'GIT_QUARANTINE_PATH',
];
const added = ['GIT_CONFIG_COUNT', 'GIT_CONFIG_KEY_0', 'GIT_TRACE', 'GIT_TRACE_PACKET', 'GIT_AUTHOR_NAME', 'OFFICE_UNRELATED'];
const saved = Object.fromEntries(added.map(key => [key, process.env[key]]));

afterEach(() => {
    for (const [key, value] of Object.entries(saved)) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
    }
});

test('inspection runs without optional locks', () => {
    expect(inspectionEnv).toEqual({ GIT_OPTIONAL_LOCKS: '0' });
});

test('removes the fixed repository overrides first, then inherited Git config and trace variables', () => {
    for (const key of added) process.env[key] = 'fixture';
    const overrides = inspectionOverrides();
    expect(overrides.slice(0, fixed.length)).toEqual(fixed);
    expect(overrides).toEqual(expect.arrayContaining(['GIT_CONFIG_COUNT', 'GIT_CONFIG_KEY_0', 'GIT_TRACE', 'GIT_TRACE_PACKET']));
    expect(overrides).not.toContain('GIT_AUTHOR_NAME');
    expect(overrides).not.toContain('OFFICE_UNRELATED');
    expect(process.env.GIT_TRACE).toBe('fixture');
});

test('lists no dynamic name that is not in the environment', () => {
    for (const key of added) delete process.env[key];
    const overrides = inspectionOverrides();
    expect(overrides).not.toContain('GIT_CONFIG_COUNT');
    expect(overrides).not.toContain('GIT_TRACE_PACKET');
    expect(overrides).toEqual(expect.arrayContaining(fixed));
});
