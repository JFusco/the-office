export function pushArguments(head: string, branch: string, expectedOld?: string) {
    const ref = 'refs/heads/' + branch;
    if (!expectedOld) return ['push','origin',head + ':' + ref];
    if (!/^[a-f0-9]{40}$/.test(expectedOld) || !/^[a-f0-9]{40}$/.test(head) || expectedOld === head)
        throw new Error('An explicit different expected-old SHA is required');
    return ['push','--porcelain',`--force-with-lease=${ref}:${expectedOld}`,'origin',head + ':' + ref];
}

/** Porcelain's blank flag is a real fast-forward. A successful no-op cannot authenticate a write. */
export function forwardUpdate(output: string, head: string, branch: string, expectedOld: string) {
    const updates = output.split(/\r?\n/).filter(s => /^[ =*+!\-]\t/.test(s));
    if (updates.length !== 1) return false;
    const [flag,refs,range] = updates[0].split('\t');
    const match = range?.match(/^([a-f0-9]{4,40})\.\.([a-f0-9]{4,40})$/);
    return flag === ' ' && refs === head + ':refs/heads/' + branch && !!match && expectedOld.startsWith(match[1]) && head.startsWith(match[2]);
}
