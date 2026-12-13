import { expect, it } from 'vitest';
import { assignmentQuery } from '../../../../server/knowledge/brain/assignment-query';
it('leaves transport and generic diagnosis alone and extracts bounded technical terms only',()=>{
    for (const stage of ['slack-verify','slack-recipient','slack-send','conversation-readback','github-merge'])
        expect(assignmentQuery(stage,'Sitecore GraphQL',{topic:'Sitecore'})).toBeUndefined();
    expect(assignmentQuery('it-investigation','Read only browser diagnosis',{})).toBeUndefined();
    expect(assignmentQuery('github-review','Private customer details',{topic:'Fix Contentful GraphQL for private-account'}))
        .toEqual({query:'contentful graphql review',specific:['contentful','graphql']});
});
