/**
 * The bot pull request's body, last editor and native closing issue links, as the Pin Courier relink reads them before
 * and after its body write (`relink-pin-courier.ts`). Shared with the description trial's App-scoped read check.
 */
export const PIN_COURIER_PR_QUERY = 'query($owner:String!,$name:String!,$number:Int!){repository(owner:$owner,name:$name){pullRequest(number:$number){id url state headRefOid body lastEditedAt editor{__typename login ... on Bot{databaseId}} closingIssuesReferences(first:100){nodes{number url} pageInfo{hasNextPage}}}}}';
