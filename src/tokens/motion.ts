/** Office drawer motion, shared by the inspector and full-workspace knowledge panel. */
export function panelMotion(reduced: boolean) {
    return {
        initial: { x: reduced ? 0 : 'calc(100% + 80px)' },
        animate: { x: 0 },
        exit: { x: reduced ? 0 : 'calc(100% + 80px)', transition: { duration: reduced ? 0 : .26, ease: [.4, 0, .6, 1] as const } },
        transition: { duration: reduced ? 0 : .34, ease: [.22, 1, .36, 1] as const },
    };
}
export const knowledgeCameraDuration = 1100;
export const knowledgeMaxFrameStep = 50;

export const knowledgeOrbitIdle = 3000;
export const knowledgeOrbitSpeed = .2;
export const knowledgeTapSlop = 8;

export function drawerPageMotion(reduced: boolean) {
    return { duration: reduced ? 0 : .28, ease: [.22, 1, .36, 1] as const };
}

export function drawerWidthTransition(reduced: boolean) {
    const { duration, ease } = drawerPageMotion(reduced);
    return `width ${duration}s cubic-bezier(${ease.join(',')})`;
}

export function drawerSlide({ depth, current, behind, reduced }: {
    depth: number;
    current: boolean;
    behind: boolean;
    reduced: boolean;
}) {
    return {
        initial: depth > 0 && !reduced ? { x: '100%' } : false as const,
        animate: { x: current || reduced ? '0%' : behind ? '-20%' : '100%' },
        transition: drawerPageMotion(reduced),
    };
}
