export function classifyCommitProbe(output: string, sha: string): 'present' | 'missing' | 'unavailable' {
    const line = output.endsWith('\n') ? output.slice(0, -1) : output;
    if (line === sha + ' commit') return 'present';
    if (line === sha + ' missing') return 'missing';
    return 'unavailable';
}
