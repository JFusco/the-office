/**
 * The pull request's number, head and native closing issue links, as delivery metadata read-back checks them
 * (`publish-metadata.ts`). Shared with the description trial's App-scoped read check, so it exercises this exact query.
 */
export const CLOSING_LINK_QUERY = 'query($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){pullRequest(number:$number){number headRefOid closingIssuesReferences(first:100){nodes{url}pageInfo{hasNextPage}}}}}';
