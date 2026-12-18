import { useEffect, useState } from 'react';
import { filingGap, reviewWindow } from '../contracts/lesson-coverage';
import type { Lesson, OfficeProject } from '../shared';
import { TextLink, mutedCopy } from '../ui';

export function useFilingGap(lesson?: Lesson, project?: OfficeProject) {
    const [, tick] = useState(0);
    const review = lesson?.repositoryInstruction?.coverage;
    useEffect(() => {
        if (!review) return;
        const ms = Date.parse(review.checkedAt) + (review.verdict === 'checking' ? 1200000 : reviewWindow) - Date.now();
        if (!(ms > 0 && ms <= reviewWindow)) return;
        const timer = setTimeout(() => tick(n => n + 1), ms + 1);
        return () => clearTimeout(timer);
    }, [review]);
    return lesson && project && filingGap(lesson, project, Date.now());
}

export function LessonCoverageSummary({ lesson, eligible }: { lesson: Lesson; eligible: boolean }) {
    const review = lesson.repositoryInstruction?.coverage;
    if (!review || review.revision !== lesson.revision) return <p className={mutedCopy}>Waiting for Harper to compare this suggestion with existing guidance and work.</p>;
    const stale = review.verdict === 'gap' && !eligible;
    const cited = eligible && review.path && 'https://github.com/' + review.repository + '/blob/' + review.head + '/' +
        review.path.split('/').map(encodeURIComponent).join('/') + '#L' + review.line;
    return <section className="basis-full grid gap-1 text-12 leading-relaxed wrap-anywhere" aria-label="Coverage review">
        <strong>{eligible ? 'Confirmed gap' : stale ? 'Evidence needs a new check' : review.verdict === 'covered' ? 'Already covered' :
            review.verdict === 'checking' ? 'Checking coverage' : 'No gap confirmed'}</strong>
        {review.observed && <p><strong>What happened</strong> {review.observed}</p>}
        {review.existing && <p><strong>Already in place</strong> {review.existing}</p>}
        <p>{eligible && <strong>What’s missing </strong>}{stale ? 'Check current guidance and repository evidence again.' : review.conclusion}</p>
        {cited && <TextLink href={cited} target="_blank" rel="noreferrer">View source at {review.path}, line {review.line}</TextLink>}
    </section>;
}
