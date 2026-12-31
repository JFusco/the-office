// macOS /usr/bin/git is an xcrun shim. Use the local command line tools directly inside the offline test.
const git = '/Library/Developer/CommandLineTools/usr';
export const gitReads = [git + '/bin/git', git + '/libexec/git-core', git + '/share/git-core'];
export function offlineGit(path: string) {
    return { PATH: git + '/bin:' + path, GIT_CONFIG_NOSYSTEM: '1', GIT_EXEC_PATH: git + '/libexec/git-core',
        GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0' };
}
