import { expect, it } from 'vitest';
import { assignmentQuery, relevantNote } from '../../../../server/knowledge/brain/assignment-query';
it('leaves transport and generic diagnosis alone and extracts bounded technical terms only',()=>{
    for (const stage of ['slack-verify','slack-recipient','slack-send','conversation-readback','github-merge'])
        expect(assignmentQuery(stage,'Sitecore GraphQL',{topic:'Sitecore'})).toBeUndefined();
    expect(assignmentQuery('it-investigation','Read only browser diagnosis',{})).toBeUndefined();
    expect(assignmentQuery('conversation','Sitecore discussion',{administrative:true})).toBeUndefined();
    expect(assignmentQuery('it-investigation','Reject private log',{topic:'authentication',administrative:true})?.query)
        .toBe('authentication troubleshooting');
    expect(assignmentQuery('conversation','Next steps for our GitHub workflow',{})).toBeUndefined();
    expect(assignmentQuery('github-review','Sitecore admin boilerplate\nbody',{})).toBeUndefined();
    expect(assignmentQuery('github-review','Private customer details',{topic:'Fix Contentful GraphQL for private-account'}))
        .toEqual({query:'contentful graphql review',specific:['contentful','graphql']});
});

it('does not confuse products that share GraphQL or mention a CMS in passing', () => {
    const { specific } = assignmentQuery('github-implement','',{topic:'Contentful preview GraphQL'})!;
    const note = { id:'n', title:'Preview GraphQL', path:'knowledge/cms/sitecore-ai/preview.md', contentSha256:'a'.repeat(64) };
    expect(relevantNote(note,specific)).toBe(false);
    expect(relevantNote({...note, title:'Loading images',path:'knowledge/performance/images.md',summary:'Contentful'},specific)).toBe(false);
    expect(relevantNote({...note,title:'Contentful migration',path:'knowledge/cms/contentful/migration.md'},specific)).toBe(false);
    expect(relevantNote({...note,path:'knowledge/cms/contentful/preview.md'},specific)).toBe(true);
});
