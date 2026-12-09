import { motion } from 'motion/react';
import type { Ref, RefCallback } from 'react';
import { drawerSlide } from '../../tokens/motion';
import { IconButton, cx, interactive } from '../../ui';
import { ChevronRight, X } from '../../ui/icons';
import { drawerPageState, type DrawerPath } from './navigation';

export function DrawerHeading({ path, rootTitle, reduced, heading, close, onBack, onClose }: {
  path: DrawerPath;
  rootTitle: string;
  reduced: boolean;
  heading: RefCallback<HTMLElement>;
  close: Ref<HTMLButtonElement>;
  onBack: () => void;
  onClose: () => void;
}) {
  const trail = path.entries.map((entry, depth) => ({ entry, parent: depth ? path.entries[depth - 1] : undefined }));
  const previous = path.previous;
  const exiting = previous && !trail.some(({ entry }) => entry.id === previous.entry.id) ? [previous] : [];

  return (
    <div className="relative flex h-drawer-head shrink-0 items-center justify-end border-b border-drawer-rule px-(--drawer-heading-padding) [--drawer-heading-padding:var(--spacing-panel-padding)] max-compact:[--drawer-heading-padding:var(--spacing-card-padding)]">
      <div className="absolute inset-0 [clip-path:inset(0_calc(var(--drawer-heading-padding)_+_var(--spacing-icon-control)_+_var(--spacing-control-gap))_0_0)]">
        {[...trail, ...exiting].map(({ entry, parent }) => {
          const { current, behind, visible, foreground } = drawerPageState(path, entry.id, reduced);
          const Heading = current && parent ? 'h2' : 'span';
          const parentTitle = parent?.id === 'root' ? rootTitle : parent?.title;
          return (
            <motion.div
              key={entry.id}
              data-drawer-heading={entry.id}
              {...drawerSlide({ depth: parent ? 1 : 0, current, behind, reduced })}
              inert={!current}
              aria-hidden={!current}
              className={cx(
                'absolute inset-0 grid items-center ps-(--drawer-heading-padding)',
                previous && !reduced && 'bg-drawer',
                // Below a parent, equal side columns center the title on the whole header; the right one clears Close.
                parent
                  ? '@container pe-(--drawer-heading-padding) grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(calc(var(--spacing-icon-control)+var(--spacing-control-gap)),1fr)] gap-control-inline'
                  : 'pe-[calc(var(--drawer-heading-padding)+var(--spacing-icon-control)+var(--spacing-control-gap))] grid-cols-1',
                visible ? 'visible' : 'invisible',
                foreground ? 'z-10' : 'z-0',
              )}
            >
              {parent && (
                <button
                  type="button"
                  onClick={current ? () => onBack() : undefined}
                  aria-label={`Back to ${parentTitle}`}
                  className={cx('flex min-h-control-height min-w-0 max-w-[45cqi] justify-self-start items-center gap-1 rounded-4 text-12 text-link', interactive)}
                >
                  <ChevronRight size={16} className="shrink-0 rotate-180" />
                  <span className="truncate">{parentTitle}</span>
                </button>
              )}
              <Heading ref={current ? heading : undefined} tabIndex={current ? -1 : undefined} className="min-w-0 truncate text-13 font-semibold">
                {entry.id === 'root' ? rootTitle : entry.title}
              </Heading>
            </motion.div>
          );
        })}
      </div>
      <IconButton className="z-20" ref={close} aria-label="Close details" onClick={onClose}>
        <X size={19} />
      </IconButton>
    </div>
  );
}
