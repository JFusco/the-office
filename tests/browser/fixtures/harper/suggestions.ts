export const projects = ['Accessibility Standards', 'Brain', 'CMS Field Vocabulary', 'Module Catalog', 'Project Memory', 'UI Design Brain'] as const;
type Project = typeof projects[number];

type Source = { project: Project; review: string; revision: string; claim: string };
export type Example = Source & {
    date: string;
    source: 'engineering' | 'curation' | 'private';
    coverage: 'gap' | 'covered' | 'unavailable' | 'partial';
    when: string;
    practice: string;
    why: string;
    check: string;
    proof?: Source & { independent: boolean; expected: string; observed: string };
};

export const examples: Example[] = [
    {
        project: 'Accessibility Standards', review: 'Dialog focus', revision: 'a13', date: '2026-12-17',
        source: 'engineering', coverage: 'gap', claim: 'focus-after-delete',
        when: 'A dialog deletes the row that contained its trigger.',
        practice: 'When a dialog removes its opener, move focus to the next logical control.',
        why: 'After deleting a row, keyboard users can lose their place in the list.',
        check: 'Delete a row with the keyboard and check where focus lands when the dialog closes.',
        proof: { project: 'Accessibility Standards', review: 'Dialog focus', revision: 'a13', claim: 'focus-after-delete',
            independent: true, expected: 'Focus moved to the next row’s Edit button.', observed: 'Focus moved to the next row’s Edit button.' },
    },
    {
        project: 'Project Memory', review: 'Retry handling', revision: 'b24', date: '2026-12-16',
        source: 'engineering', coverage: 'gap', claim: 'retry-key',
        when: 'A form submission can time out after the service creates a lead.',
        practice: 'If the API supports idempotency keys, reuse the key when retrying the same form submission. Give a new submission its own key.',
        why: 'A contact form can create a lead even when the confirmation times out. Retrying with a new key can create a duplicate. An ordinary request or logging ID traces the call and only prevents duplicates when the service honors it as an idempotency key.',
        check: 'Simulate a lost confirmation and retry. Expect one lead. Send a new inquiry and expect a second lead.',
    },
    {
        project: 'Brain', review: 'Parser validation', revision: 'c35', date: '2026-12-15',
        source: 'engineering', coverage: 'gap', claim: 'duplicate-keys',
        when: 'A configuration parser accepts repeated keys without reporting an error.',
        practice: 'Reject duplicate keys before converting a configuration file into an object.',
        why: 'A parser may silently replace the first value and hide a configuration error.',
        check: 'Parse a sample with two values for the same key and confirm the error names the key.',
    },
    {
        project: 'UI Design Brain', review: 'Motion preferences', revision: 'd46', date: '2026-12-14',
        source: 'engineering', coverage: 'gap', claim: 'reduced-motion',
        when: 'A selected tab normally relies on an animated indicator.',
        practice: 'Keep the selected tab visible when reduced motion disables the sliding indicator.',
        why: 'If movement is the only cue, users can miss a change in selection.',
        check: 'Enable reduced motion, switch tabs with the keyboard and check the selected state.',
    },
    {
        project: 'CMS Field Vocabulary', review: 'Locale fallback', revision: 'e57', date: '2026-12-13',
        source: 'engineering', coverage: 'gap', claim: 'empty-field',
        when: 'An editor can leave a translation blank on purpose.',
        practice: 'Distinguish a missing translation from an intentionally blank field.',
        why: 'Falling back on every empty value can restore copy an editor deliberately removed.',
        check: 'Compare the same field when absent, empty and translated.',
    },
    {
        project: 'Module Catalog', review: 'Release metadata', revision: 'f68', date: '2026-12-12',
        source: 'engineering', coverage: 'covered', claim: 'release-tags',
        when: 'A release tag is generated separately from the package version.',
        practice: 'Check the tag against the package version.', why: 'Mismatched tags confuse consumers.', check: 'Compare both values.',
    },
    {
        project: 'Brain', review: 'Search paging', revision: 'a79', date: '2026-12-11',
        source: 'engineering', coverage: 'partial', claim: 'stable-sort',
        when: 'A paginated query can return tied results.',
        practice: 'Use a stable sort for pagination.', why: 'Tied results may jump between pages.', check: 'Compare tied results across pages.',
    },
];
