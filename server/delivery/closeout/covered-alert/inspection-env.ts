const inheritedOverrides = [
    'GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_NAMESPACE', 'GIT_INDEX_FILE',
    'GIT_SHALLOW_FILE', 'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES',
    'GIT_CONFIG', 'GIT_REPLACE_REF_BASE', 'GIT_QUARANTINE_PATH',
];

export const inspectionEnv = { GIT_OPTIONAL_LOCKS: '0' };

export function inspectionOverrides() {
    return [...inheritedOverrides, ...Object.keys(process.env).filter(key =>
        key.startsWith('GIT_CONFIG_') || key.startsWith('GIT_TRACE'))];
}
