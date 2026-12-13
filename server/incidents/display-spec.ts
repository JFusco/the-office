export const DISPLAY_PROJECT = 'office-overlord';

/** One fixed observation, one reviewed edit and one literal regression. Never populated from configuration. */
export type DisplaySpec = Readonly<{
    probe: string; stage: string; subject: string;
    file: string; before: string; after: string; test: string;
    selector: string; title: string; args: readonly unknown[];
    expected: unknown; observed: unknown;
    /** Fixed baseline or server comparison that must agree on every reading. */
    control?: { expected: unknown; read: () => unknown };
    evidence: string; instruction: string; render: () => unknown;
}>;

export function defineDisplay(spec: Omit<DisplaySpec, 'subject'>): DisplaySpec {
    return Object.freeze({ ...spec, subject: `${DISPLAY_PROJECT}/display-check/${spec.probe}` });
}
