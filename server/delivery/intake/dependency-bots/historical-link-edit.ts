import { digest as sha } from '../../../store/readback-evidence';
import { changeDigest } from '../../../github/identity/write-boundary';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { projectGraphql, type Execute } from '../../board/project-graphql';
import { activeEffectId } from '../../harness/effect';
import type { Store } from '../../../store/store';
import type { EffectIntent } from '../../../../src/shared';
import { OPERATOR_LOGIN } from '../../../github/identity/office-authors';

const query = `query($owner:String!,$name:String!,$number:Int!){
    viewer{login databaseId}
    repository(owner:$owner,name:$name){nameWithOwner pullRequest(number:$number){
        id number url state headRefOid headRefName baseRefName body lastEditedAt includesCreatedEdit
        userContentEdits(first:100){totalCount pageInfo{hasNextPage} nodes{
            id editedAt deletedAt diff editor{__typename login ... on Bot{databaseId} ... on User{databaseId}}
        }}
        timelineItems(first:100){totalCount pageInfo{hasNextPage} nodes{
            __typename ... on HeadRefForcePushedEvent{id createdAt beforeCommit{oid} afterCommit{oid}}
        }}
    }}
}`;
const oid = z.string().regex(/^[a-f0-9]{40}$/), id = z.string().min(1);
const account = z.object({ login: id, databaseId: z.int().positive() });
const edit = z.object({ id, editedAt: z.iso.datetime(), deletedAt: z.null(), diff: z.string(),
    editor: account.extend({ __typename: z.enum(['Bot', 'User']) }) });
const push = z.object({ __typename: z.literal('HeadRefForcePushedEvent'), id, createdAt: z.iso.datetime(),
    beforeCommit: z.object({ oid }), afterCommit: z.object({ oid }) });
const event = z.union([push, z.object({ __typename: id.refine(type => type !== 'HeadRefForcePushedEvent') })]);
const page = <T extends z.ZodType>(item: T) => z.object({
    totalCount: z.int(), pageInfo: z.object({ hasNextPage: z.literal(false) }), nodes: z.array(item).max(100),
}).refine(p => p.totalCount === p.nodes.length);
const answer = z.object({ viewer: account, repository: z.object({ nameWithOwner: id, pullRequest: z.object({
    id, number: z.int().positive(), url: id, state: z.literal('OPEN'), headRefOid: oid, headRefName: id, baseRefName: id,
    body: z.string(), lastEditedAt: z.iso.datetime(), includesCreatedEdit: z.literal(true),
    userContentEdits: page(edit), timelineItems: page(event),
}) }) });

interface Binding { adoption: string; number: number; issue: number; node: string; current: string; branch: string }

/** Proves only a past operator PATCH. Deliberately has no native link receipt fields. */
export async function historicalLinkEdit(store: Store, execute: Execute, effect: Readonly<EffectIntent>, binding: Binding) {
    const { adoption, number, issue, node, current, branch } = binding;
    const { repository, id: projectId, target } = store.project, writer = effect.writer;
    const key = (effect.expectedState as { key?: string })?.key;
    const match = typeof key === 'string' && /^pr-body:([1-9]\d*):([a-f0-9]{40}):body-([a-f0-9]{64})$/.exec(key);
    const dispatched = Date.parse(effect.dispatchedAt);
    if (!match || Number(match[1]) !== number || match[2] === current ||
        effect.attemptId !== adoption || effect.authorization !== 'office-harness' || effect.operation !== 'github-pr-body' ||
        !isDeepStrictEqual(effect.work, { projectId, kind: 'delivery', id: adoption }) ||
        !isDeepStrictEqual(effect.payload, { issue }) || effect.target !== `https://github.com/${repository}/pull/${number}` ||
        !['uncertain', 'dispatching'].includes(effect.status) || !Number.isFinite(dispatched) || effect.receipt != null ||
        !writer || writer.principal !== 'operator' || writer.login !== OPERATOR_LOGIN || writer.repository !== repository ||
        writer.projectId !== projectId || writer.grant?.kind !== 'operator' || writer.operation !== 'pr-edit' ||
        writer.binding?.target !== effect.target || writer.binding.adapter !== effect.operation || writer.binding.expectedDigest !== changeDigest(effect) ||
        effect.id !== activeEffectId(store, `harness:${adoption}:${key}`)) return;
    const [owner, name] = repository.split('/');
    const parsed = answer.safeParse(await projectGraphql(store, execute, query, { owner, name, number }));
    if (!parsed.success) return;
    const { viewer, repository: repo } = parsed.data, pr = repo.pullRequest;
    if (viewer.login !== writer.login || repo.nameWithOwner !== repository || pr.id !== node || pr.number !== number ||
        pr.url !== effect.target || pr.headRefOid !== current || pr.headRefName !== branch || pr.baseRefName !== target) return;
    const edits = pr.userContentEdits.nodes, pushes = pr.timelineItems.nodes.filter((e): e is z.infer<typeof push> => 'createdAt' in e);
    if (edits[0]?.editedAt !== pr.lastEditedAt || edits[0].diff !== pr.body ||
        new Set(edits.map(e => e.id)).size !== edits.length || new Set(pushes.map(e => e.id)).size !== pushes.length ||
        edits.some((e, i) => i && Date.parse(edits[i - 1].editedAt) <= Date.parse(e.editedAt)) ||
        pushes.some((e, i) => i && Date.parse(pushes[i - 1].createdAt) >= Date.parse(e.createdAt))) return;
    const bot = (e: z.infer<typeof edit>) => e.editor.__typename === 'Bot' && e.editor.login === 'pin-courier' && e.editor.databaseId === 351979519;
    const position = edits.findIndex(e => bot(e) && sha({ id: node, body: e.diff, editedAt: e.editedAt,
        editor: { __typename: 'Bot', login: e.editor.login, databaseId: e.editor.databaseId } }) === match[3]);
    if (position < 2) return;
    const original = edits[position], saved = edits[position - 1], overwritten = edits[position - 2];
    const when = Date.parse(saved.editedAt), old = match[2];
    if (saved.editor.__typename !== 'User' || saved.editor.login !== viewer.login || saved.editor.databaseId !== viewer.databaseId ||
        !bot(overwritten) || overwritten.diff === saved.diff || saved.diff !== `Closes #${issue}\n\n${original.diff}` ||
        Date.parse(original.editedAt) >= dispatched || when < Math.floor(dispatched / 1000) * 1000 || when > dispatched + 60_000) return;
    const start = pushes.filter(p => Date.parse(p.createdAt) <= when).length - 1;
    const first = pushes[start], last = pushes[start + 1];
    if (!first || !last || first.afterCommit.oid !== old || last.beforeCommit.oid !== old ||
        first.beforeCommit.oid === old || last.afterCommit.oid === old || Date.parse(first.createdAt) >= Date.parse(original.editedAt)) return;
    // The bot can rewrite first and force-push later, or vice versa. Require a unique departure
    // after the edit, no return to that head and no same-second ambiguity at the rewrite.
    if (pushes.slice(start + 2).some(p => p.beforeCommit.oid === old || p.afterCommit.oid === old) ||
        pushes.some(p => Date.parse(p.createdAt) === Date.parse(overwritten.editedAt))) return;
    return { kind: 'historical-body-edit' as const, historicalHead: old, editId: saved.id, originalId: original.id,
        replacementId: overwritten.id, startId: first.id, endId: last.id, digest: sha(saved.diff), priorErrorDigest: sha(effect.error) };
}
