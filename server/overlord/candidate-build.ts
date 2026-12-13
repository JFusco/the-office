import { createHash } from 'node:crypto';
import { command } from '../workers/process';
import { reviewedRepair, type Approval, type Candidate } from './reviewed-repair';
import { checkedFiles, proposedFiles, stageFiles, type ProposedFile } from './candidate-files';
import { candidateWorkspace, type Author } from './candidate-workspace';
import { regression, verifyCandidate } from './candidate-check';
import { RepairStop } from './repair-stop';
import { assertionTitle } from './candidate-assertion';

export interface CandidateInput {
    repo: string; dir: string; source: string; branch: string; claim: string; author: Author;
    writer: string; files: ProposedFile[]; test: string;
    current: () => Promise<boolean>;
    preReview: (files: ProposedFile[], source: string) => Promise<boolean>;
    review: (candidate: Candidate, cwd: string) => Promise<Approval>;
}

/** Local only. The independent reviewer reads a staged tree with a predicted Git commit ID.
 * Nothing is committed before approval, a repeat focused pass and the isolated type check, build and UI suite. */
export async function buildCandidate(input: CandidateInput, execute = command): Promise<{ candidate: Candidate; review: Approval; cwd: string }> {
    const { repo, dir: cwd, source, branch, claim, writer, test, preReview, review, current } = input;
    const author = structuredClone(input.author), files = proposedFiles(input.files, test);
    const testFile = files.find(f => f.path === test)!;
    if (!/^[0-9a-f]{40}$/.test(source) || !/^[0-9a-f]{64}$/.test(claim) || !/^codex\/[1-9]\d{0,15}-repair-[a-f0-9]{12}$/.test(branch) ||
        !branch.endsWith('-' + claim.slice(0, 12)) || !writer || writer.trim() !== writer || /[\x00-\x1f]/.test(writer))
        throw Error('Invalid Office repair candidate identity');
    const own = async () => { if (await current() !== true) throw Error('Repair source or ownership changed'); };
    const declared = await assertionTitle(testFile, files);
    await own();
    if (await preReview(structuredClone(files), source) !== true) throw Error('Independent execution approval required');
    await own();
    const { git, verify, identity } = await candidateWorkspace({ repo, dir: cwd, source, branch, author }, execute)
        .catch(() => { throw new RepairStop('workspace'); });
    const testDigest = createHash('sha256').update(testFile.text).digest('hex');
    await own();
    await stageFiles(cwd, git, [testFile], test);
    const baseTest = async () => {
        await verify(source);
        const proof = await checkedFiles(cwd, git, source, [testFile]);
        if (proof[0].change !== 'add') throw Error('The regression must be new on the source commit');
    };
    await baseTest();
    const title = await regression(execute, cwd, test);
    if (title !== declared) throw Error('The failing assertion did not match the reviewed regression');
    await own();
    await baseTest();
    await stageFiles(cwd, git, files.filter(f => f.path !== test), test);
    const delta = await checkedFiles(cwd, git, source, files);
    const tree = (await git(['write-tree'])).trim();
    if (!/^[a-f0-9]{40}$/.test(tree)) throw Error('Missing candidate tree');
    const head = identity.head(tree, source);
    const unchanged = async () => {
        await own();
        await verify(source);
        await checkedFiles(cwd, git, source, files);
        if ((await git(['write-tree'])).trim() !== tree) throw Error('Reviewed index changed');
    };
    await unchanged();
    await regression(execute, cwd, test, title);
    await unchanged();
    const candidate: Candidate = { claim, base: source, branch, writer, head, tree, files: delta, isolated: true, test, testDigest,
        red: { commit: source, testDigest, cause: claim, failure: 'assertion', isolated: true },
        green: { commit: head, testDigest, passed: true, isolated: true } };
    const approval = structuredClone(await review(structuredClone(candidate), cwd));
    if (!reviewedRepair(candidate, approval, claim, source, branch)) throw Error('Independent approval of this exact display change is required');
    await unchanged();
    await regression(execute, cwd, test, title);
    await unchanged();
    await verifyCandidate(execute, cwd);
    await unchanged();
    await git(['commit', '--cleanup=verbatim', '-m', identity.message]);
    await verify(head);
    await checkedFiles(cwd, git, source, files, head);
    if ((await git(['rev-parse', 'HEAD^{tree}'])).trim() !== tree || (await git(['rev-parse', 'HEAD^'])).trim() !== source)
        throw Error('The resulting commit differs from the reviewed candidate');
    await own();
    return { candidate, review: approval, cwd };
}
