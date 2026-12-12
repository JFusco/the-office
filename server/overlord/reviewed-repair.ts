import { z } from 'zod';
import { digest } from './repair-case';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const id = z.string().min(1).refine(s => s === s.trim() && !/[\x00-\x1f]/.test(s));
const hash = z.string().regex(/^[a-f0-9]{64}$/);
const display = /^src\/(health|timing|people)\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(tsx?|css)$/;
const test = /^tests\/unit\/ui\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.test\.tsx?$/;
const file = z.object({ path: id.max(256), mode: z.literal('100644'), change: z.enum(['add', 'modify']) }).strict();
const candidate = z.object({
    claim: hash, base: sha, head: sha, tree: sha, branch: id, isolated: z.literal(true),
    writer: id, files: z.array(file).min(2).max(12), test: id.regex(test), testDigest: hash,
    red: z.object({ commit: sha, testDigest: hash, failure: z.literal('assertion'), cause: hash, isolated: z.literal(true) }).strict(),
    green: z.object({ commit: sha, testDigest: hash, passed: z.literal(true), isolated: z.literal(true) }).strict(),
}).strict();
const approval = z.object({
    fingerprint: hash, reviewer: id, fresh: z.literal(true), readOnly: z.literal(true),
    verdict: z.literal('approved'), impact: z.literal('display-only'), receipt: hash,
}).strict();

export type Candidate = z.input<typeof candidate>;
export type Approval = z.input<typeof approval>;

/** Only the harness supplies a complete Git tree comparison, test receipts and independent review.
 * No worker declaration, path list or PR description alone establishes impact. */
export function reviewedRepair(input: Candidate, review: Approval, claim: string, source: string, branch: string) {
    const c = candidate.safeParse(input).data, r = approval.safeParse(review).data;
    if (!c || !r || c.claim !== claim || c.branch !== branch || c.base !== source || c.head === source ||
        c.red.cause !== claim || c.red.commit !== source || c.green.commit !== c.head ||
        c.testDigest !== c.red.testDigest || c.testDigest !== c.green.testDigest ||
        c.writer === r.reviewer || digest(c) !== r.fingerprint) return null;
    const paths = c.files.map(f => f.path);
    if (!paths.includes(c.test) || !paths.some(p => display.test(p)) ||
        paths.some((p, i) => (!display.test(p) && !test.test(p)) || i > 0 && p <= paths[i - 1])) return null;
    return { source, head: c.head, tree: c.tree, paths, review: r.receipt };
}
