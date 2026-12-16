import { useState } from 'react';
import type { Feature, FeatureRound } from '../contracts/features';
import { Button, fieldLabel, inputField, mutedCopy, SectionTitle } from '../ui';
import { QuestionRound } from './QuestionRound';
import type { SendFeatureAction } from './FeatureWorkspace';

const authors = { human: 'You', analyst: 'Casey', developer: 'Alex', review: 'Independent review', pm: 'Morgan', harness: 'Office harness' } as const;

export function FeatureConversation({ feature, round, disabled, send }: {
    feature: Feature;
    round?: FeatureRound;
    disabled: boolean;
    send: SendFeatureAction;
}) {
    const [revision, setRevision] = useState('');
    return <div className="space-y-section-gap text-13 leading-body">
        {round && <QuestionRound key={round.id} project={feature.projectId} feature={feature.id} round={round}
            busy={disabled || feature.paused}
            submit={answers => send('answer', { roundId: round.id, answers,
                ...(round.reviewRun ? { reviewRun: round.reviewRun, reviewRevision: round.reviewRevision } : {}),
            })}
            act={input => send('harness-action', { roundId: round.id, ...input })}/>}
        <section aria-label="Conversation history">
            <SectionTitle>Conversation history</SectionTitle>
            {feature.conversation.length ? feature.conversation.map(message => (
                <article className="border-b border-drawer-line py-3" key={message.id}>
                    <strong>{authors[message.role]}</strong>
                    <p className="whitespace-pre-wrap">{message.text}</p>
                </article>
            )) : <p className={mutedCopy}>No messages yet.</p>}
        </section>
        {(!round || feature.progression !== 'private-draft') && <form className="grid gap-3" onSubmit={async event => {
            event.preventDefault();
            if (await send('revise', { instruction: revision })) setRevision('');
        }}>
            <label className={fieldLabel}>Correct or add a decision
                <textarea className={inputField} required value={revision} maxLength={20000} rows={3}
                    onChange={event => setRevision(event.target.value)} disabled={disabled}/>
            </label>
            <div><Button type="submit" disabled={disabled || !revision.trim()}>Save decision &amp; revise</Button></div>
        </form>}
    </div>;
}
