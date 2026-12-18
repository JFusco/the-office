import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useIsPresent } from 'motion/react';
import { drawerPageMotion, panelMotion } from '../tokens/motion';
import { cx } from '../ui';
import { ROLE_NAMES } from '../shared';
import { createConversationDrafts } from '../conversations/Conversation';
import type { InspectorProps } from './drawer/inspector-props';
import { DrawerHeading } from './drawer/DrawerHeading';
import { DrawerNavigation, DrawerPage } from './drawer/DrawerTopic';
import { popPage, pushPage, removePage, renamePage, type DrawerPath, type DrawerEntry } from './drawer/navigation';
import { InspectorContent } from './drawer/InspectorContent';
import { selectionTitle } from './drawer/selection-title';

export default function Inspector(props: InspectorProps) {
  const { selection, snapshot, names = ROLE_NAMES, reduced, onClose, drawerOpener, replacing, settingsReturn } = props;
  const close = useRef<HTMLButtonElement>(null),
    ownOpener = useRef<HTMLElement | null>(null),
    opener = drawerOpener || ownOpener;
  const present = useIsPresent();
  useEffect(() => {
    if (!present) {
      // Another drawer replaces this one after it closes; that drawer takes focus when it opens.
      if (replacing?.current) return;
      const active = document.activeElement,
        gear = settingsReturn?.current as HTMLButtonElement | null | undefined,
        target = opener.current;
      opener.current = null;
      if (selection.kind === 'settings') {
        // Settings returns to the gear from any entry path, unless the user already moved focus elsewhere.
        if (active && active !== document.body && !active.closest('[data-inspector]')) return;
        if (gear && !gear.disabled) {
          gear.focus({ preventScroll: true });
          return;
        }
      }
      if (target?.isConnected) target.focus({ preventScroll: true });
      return;
    }
    // Keep the original trigger across drawer swaps: a replacement opens with focus on the body.
    const active = props.source || document.activeElement;
    if (active instanceof HTMLElement && active !== document.body && !active.closest('[data-inspector]'))
      opener.current = active;
    close.current?.focus({ preventScroll: true });
  }, [present]);
  const rootTitle = selectionTitle(selection, snapshot, names);
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const [path, setPath] = useState<DrawerPath>(() => ({
    entries: [{ id: 'root', title: rootTitle, trigger: null }],
    previous: null,
    returning: false,
  }));
  const [records, setRecords] = useState([{ id: 'root', selection, depth: 0, parentId: '' }]);
  const [drafts] = useState(createConversationDrafts);
  const pointerTrigger = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLElement | null>(null);
  const current = path.entries.at(-1)!;
  const title = current.id === 'root' ? rootTitle : current.title;
  const selectedPage=path.entries.map(entry=>records.find(record=>record.id===entry.id)?.selection).filter(Boolean).at(-1) || selection;
  const regionTitle=selectedPage.kind==='agent' ? snapshot.agents.find(agent=>agent.id===selectedPage.id)?.title : selectedPage.kind==='ticket'?'Ticket':selectedPage.kind==='features'?'Features':selectionTitle(selectedPage,snapshot,names);
  const expanded = selectedPage.kind === 'people' || selection.kind === 'telemetry';
  const visibleRecord=records.find(record=>record.id===current.id)?.selection;
  const visibleTicket=present && visibleRecord?.kind==='ticket' ? visibleRecord.id : '';
  useLayoutEffect(()=>{
    props.onVisibleTicket?.(visibleTicket);
    return ()=>props.onVisibleTicket?.('');
  },[visibleTicket,props.onVisibleTicket]);
  function push(entry: DrawerEntry) {
    setPath((old) => pushPage(old, entry));
  }
  function open(next: InspectorProps['selection']) {
    const prior = records.find(
      (record) => record.parentId === current.id && JSON.stringify(record.selection) === JSON.stringify(next),
    );
    const id = prior?.id ?? crypto.randomUUID(),
      depth = path.entries.length;
    const focused = document.activeElement;
    const activated = pointerTrigger.current;
    pointerTrigger.current = null;
    const trigger = activated?.closest('[data-inspector-scroll]') ? activated :
      focused instanceof HTMLElement && focused.closest('[data-inspector-scroll]') ? focused : null;
    setRecords((old) =>
      old.some((record) => record.id === id) ? old : [...old, { id, selection: next, depth, parentId: current.id }],
    );
    if (next.kind === 'settings') props.onSettings?.();
    push({ id, title: selectionTitle(next, snapshot, names), trigger });
  }
  const rename = useCallback((id: string, title: string) => setPath(old => renamePage(old, id, title)), []);
  const remove = useCallback(
    (id: string) => setPath(old => removePage(old, id)),
    [],
  );
  function back(focus?: HTMLElement | null) {
    setPath(old => popPage(old, focus));
  }
  useLayoutEffect(() => {
    if (!path.previous) return;
    const origin = path.returnFocus;
    if (path.returning && origin?.isConnected && !origin.closest('[inert]')) {
      origin.focus({ preventScroll: true });
      if (document.activeElement === origin) return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [current.id, path.previous, path.returning, path.returnFocus]);
  useEffect(() => {
    if (!path.previous) return;
    const settle = () => {
      setRecords(old => old.filter(record => path.entries.some(entry => entry.id === record.id)));
      setPath(old => old === path ? { ...old, previous: null, returnFocus: null } : old);
    };
    const timer = window.setTimeout(settle, drawerPageMotion(reduced).duration * 1000);
    return () => window.clearTimeout(timer);
  }, [path, reduced]);
  function openProject(project: string, key: string) {
    const feature = key.startsWith('feature:');
    if (project !== snapshot.project?.id || (feature && props.floor === 'cto'))
      return props.onOpenProject(project, key);
    if (feature) open({ kind: 'features', id: key.slice(8) });
    else open({ kind: 'ticket', id: key });
  }
  return (
    <motion.aside
      data-inspector
      onClickCapture={event => {
        const source = event.target instanceof Element ? event.target.closest<HTMLElement>('button, a, [role="button"]') : null;
        pointerTrigger.current = source;
      }}
      className={cx(
        'fixed top-topbar right-0 bottom-dock z-45 flex flex-col border-l border-drawer-line bg-drawer shadow-drawer backdrop-blur-drawer will-change-transform overscroll-contain max-compact:top-topbar-compact max-compact:bottom-dock-compact',
        selectedPage.kind === 'overlord' ? 'w-drawer wide:w-drawer-wide max-compact:w-full' : expanded
          ? 'w-drawer-expanded'
          : 'w-drawer wide:w-drawer-wide max-tablet:w-drawer-tablet max-compact:w-[min(100vw,var(--spacing-drawer))]',
        selection.kind === 'people' && 'transition-[width] duration-(--duration-drawer-page) ease-scene-enter reduce-motion:transition-none',
        present ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-label={regionTitle || title}
      {...panelMotion(reduced)}
      inert={!present}
      aria-hidden={!present}
    >
      <DrawerHeading path={path} rootTitle={rootTitle} reduced={reduced} heading={element => { heading.current = element; }} close={close} onBack={back} onClose={onClose} />
      <div ref={setViewport} className="relative min-h-0 flex-1 overflow-hidden" />
      <DrawerNavigation.Provider value={{ drafts, path, viewport, reduced, push, back, remove, rename }}>
        {records.map((record) => (
          <DrawerPage
            key={record.id}
            id={record.id}
            depth={record.depth}
            fill={record.selection.kind === 'chat' || record.selection.kind === 'cto-chat'}
          >
            <InspectorContent
              {...props}
              snapshot={(record.selection.kind==='ticket'||record.selection.kind==='pm-queue') ? (props.ticketSnapshot || snapshot) : snapshot}
                selection={record.selection}
              onOpenProject={openProject}
              onSelect={(next) => next && open(next)}
            />
          </DrawerPage>
        ))}
      </DrawerNavigation.Provider>
    </motion.aside>
  );
}
