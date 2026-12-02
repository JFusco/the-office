import type { RefObject } from 'react';
import type { KnowledgeNode } from '../../contracts/knowledge-views';

/** Decorative focus annotation; the searchable inspector exposes the complete record. */
export function FocusOverlay({ node, overlay }: { node?: KnowledgeNode; overlay: RefObject<HTMLDivElement | null> }) {
    return <div ref={overlay} hidden aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" data-map-focus-overlay>
        <div className="absolute size-map-reticle -translate-x-1/2 -translate-y-1/2 rounded-full border border-map-hairline/70 [left:var(--map-focus-x)] [top:var(--map-focus-y)]"/>
        <div data-map-focus-tag className="absolute min-w-map-label-min [left:var(--map-focus-x)] [top:var(--map-focus-y)] [transform:translate(var(--map-focus-label-shift,var(--spacing-card-padding)),-50%)] max-w-[min(var(--map-focus-label-width,var(--spacing-map-label-max)),var(--spacing-map-label-max))] truncate border border-map-accent bg-map-panel px-2 py-1 font-mono text-11 text-map-ink">{node?.title} <span className="text-map-accent">/ SELECTED</span></div>
    </div>;
}
