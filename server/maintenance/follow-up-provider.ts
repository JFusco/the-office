import { z } from 'zod';
import type { OfficeProject } from '../../src/shared';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { digest, sha } from '../store/readback-evidence';
import type { command } from '../workers/process';

const cardFields = 'id project{id url} content{__typename ... on Issue{number repository{nameWithOwner}}} fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue{id name optionId updatedAt field{... on ProjectV2SingleSelectField{id name}}}}';
const cardQuery = `query($item:ID!){node(id:$item){... on ProjectV2Item{${cardFields}}}}`;
// This is the shape of the existing native worker's command. The reader never runs it.
const cardWrite = `mutation($project:ID!,$item:ID!,$field:ID!,$option:String!,$issue:String!){updateProjectV2ItemFieldValue(input:{projectId:$project,itemId:$item,fieldId:$field,value:{singleSelectOptionId:$option},clientMutationId:$issue}){clientMutationId projectV2Item{${cardFields}}}}`;
const boardPrefix = `gh api --hostname github.com graphql -f 'query=${cardWrite}'`;
export const followUpCommandFormat = (repository: string) => `Keep the normal provider approvals. For each authorized change run a separate, literal gh command from the project checkout. Use text(await tools.exec_command({cmd: "...", ...})) once per call and retain the full JSON output. No batching, redirection, wrappers, retries or extra permissions. Use these forms, substituting the real IDs and text:
gh api --hostname github.com --method POST repos/${repository}/issues/NUMBER/comments -f 'body=TEXT'
${boardPrefix} -f project=PROJECT_ID -f item=ITEM_ID -f field=STATUS_FIELD_ID -f option=OPTION_ID -f issue=NUMBER
Use the decimal issue number, including for the board change. If approval or verification fails, stop and report the uncertainty. Never substitute another write path.`;

const providerId = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
const id = z.string().regex(/^[\w-]{1,128}$/);
const commentSchema = z.object({
    id: providerId, url: z.string(), issue_url: z.string(), html_url: z.string(),
    user: z.object({ id: providerId, login: z.literal(OPERATOR_LOGIN) }), body: z.string().min(1).max(65536),
    created_at: z.string().datetime(), updated_at: z.string().datetime(),
});
const cardSchema = z.object({
    id, project: z.object({ id, url: z.string() }),
    content: z.object({ __typename: z.literal('Issue'), number: providerId, repository: z.object({ nameWithOwner: z.string() }) }),
    fieldValueByName: z.object({
        id, optionId: id, name: z.enum(['Backlog', 'Ready', 'In progress', 'In review', 'Done']),
        field: z.object({ id, name: z.literal('Status') }), updatedAt: z.string().datetime(),
    }),
});

export function followUpWrite(project: OfficeProject, command: string) {
    if (!/^[\w-]+\/[\w.-]+$/.test(project.repository) || /\/\.{1,2}$/.test(project.repository) || command.includes('\0')) return;
    const comment = /^gh api --hostname github\.com --method POST repos\/([\w-]+\/[\w.-]+)\/issues\/([1-9]\d*)\/comments -f 'body=((?:[^']|'\\'')+)'$/.exec(command);
    if (comment?.[1] === project.repository && Number.isSafeInteger(Number(comment[2]))) {
        const body = comment[3].replaceAll("'\\''", "'");
        if (body.trim() && body.length <= 65536) return { action: 'issue-comment' as const, issue: Number(comment[2]), payloadSha256: sha(body) };
    }
    if (!project.githubProject || !command.startsWith(boardPrefix)) return;
    const match = /^ -f project=([\w-]{1,128}) -f item=([\w-]{1,128}) -f field=([\w-]{1,128}) -f option=([\w-]{1,128}) -f issue=([1-9]\d*)$/.exec(command.slice(boardPrefix.length));
    if (!match || !Number.isSafeInteger(Number(match[5]))) return;
    const [, board, item, field, option] = match;
    return { action: 'board-status' as const, issue: Number(match[5]), board, item, field, option, payloadSha256: digest({ board, item, field, option }) };
}
export type FollowUpWrite = NonNullable<ReturnType<typeof followUpWrite>>;

type Time = { started: number; ended: number };
/** Project the same immutable identity and payload from the original receipt and the independent read. */
export function followUpReceipt(project: OfficeProject, write: FollowUpWrite, time: Time, raw: string, read = false) {
    if (!raw || Buffer.byteLength(raw) > 128 * 1024) return;
    const within = (at: string) => Date.parse(at) >= Math.floor(time.started / 1000) * 1000 && Date.parse(at) <= time.ended;
    const json = JSON.parse(raw);
    const issueURL = `https://github.com/${project.repository}/issues/${write.issue}`;
    if (write.action === 'issue-comment') {
        const row = commentSchema.parse(json);
        if (row.issue_url !== `https://api.github.com/repos/${project.repository}/issues/${write.issue}` ||
            row.html_url !== `${issueURL}#issuecomment-${row.id}` ||
            row.url !== `https://api.github.com/repos/${project.repository}/issues/comments/${row.id}` ||
            sha(row.body) !== write.payloadSha256 || !within(row.created_at) || row.updated_at !== row.created_at) return;
        return { objectId: String(row.id), receiptSha256: digest(row), url: row.html_url };
    }
    if (json.errors !== undefined || !json.data) return;
    const posted = json.data.updateProjectV2ItemFieldValue;
    if (!read && posted?.clientMutationId !== String(write.issue)) return;
    const row = cardSchema.parse(read ? json.data.node : posted.projectV2Item);
    const status = row.fieldValueByName;
    if (row.id !== write.item || row.project.id !== write.board || row.project.url !== project.githubProject?.url ||
        row.content.number !== write.issue || row.content.repository.nameWithOwner !== project.repository ||
        status.field.id !== write.field || status.optionId !== write.option || !within(status.updatedAt)) return;
    return { objectId: row.id, receiptSha256: digest(row), url: issueURL, lane: status.name };
}

export type FollowUpReceipt = NonNullable<ReturnType<typeof followUpReceipt>>;
export async function readFollowUpObject(project: OfficeProject, execute: typeof command, write: FollowUpWrite, time: Time, original: FollowUpReceipt) {
    const common = { cwd: project.repo, readOnly: true, probeGitHubQuota: false, timeout: 30000, stdoutLimit: 128 * 1024 };
    const gh = ['api', '--hostname', 'github.com'];
    const raw = write.action === 'issue-comment'
        ? await execute('gh', [...gh, '--method', 'GET', `repos/${project.repository}/issues/comments/${original.objectId}`], common)
        : await execute('gh', [...gh, 'graphql', '--input', '-'], { ...common, input: JSON.stringify({ query: cardQuery, variables: { item: write.item } }) });
    return followUpReceipt(project, write, time, raw, true)?.receiptSha256 === original.receiptSha256;
}
