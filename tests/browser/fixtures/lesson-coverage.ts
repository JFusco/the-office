export function evidenceOfGap(revision: number, evidenceRef: string) {
  return { id: 'check', project: 'brain', repository: 'JFusco/brain', target: 'main', revision, evidenceRef, head: 'a'.repeat(40),
    path: 'scripts/check.mjs', line: 12, inputs: 'fixture', checkedAt: new Date().toISOString(), verdict: 'gap' as const,
    observed: 'A generated version drifted.', existing: 'The guide describes first installs.', conclusion: 'Updates still skip the version check.' };
}
