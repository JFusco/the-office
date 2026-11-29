export interface DrawerEntry {
  id: string;
  title: string;
  trigger: HTMLElement | null;
}
export interface DrawerPath {
  entries: DrawerEntry[];
  previous: { entry: DrawerEntry; parent?: DrawerEntry } | null;
  returning: boolean;
  returnFocus?: HTMLElement | null;
}
function breadcrumb(entries: DrawerEntry[]) {
  return { entry: entries.at(-1)!, parent: entries.at(-2) };
}

export function pushPage(path: DrawerPath, entry: DrawerEntry): DrawerPath {
  if (path.entries.some((page) => page.id === entry.id)) return path;
  return { entries: [...path.entries, entry], previous: breadcrumb(path.entries), returning: false };
}
export function popPage(path: DrawerPath, focus?: HTMLElement | null): DrawerPath {
  return removePage(path, path.entries.at(-1)!.id, focus);
}

export function removePage(path: DrawerPath, id: string, focus?: HTMLElement | null): DrawerPath {
  const index = path.entries.findIndex(entry => entry.id === id);
  if (index <= 0) return path;
  return {
    entries: path.entries.slice(0, index),
    previous: breadcrumb(path.entries),
    returning: true,
    returnFocus: focus || path.entries[index].trigger,
  };
}


export function renamePage(path: DrawerPath, id: string, title: string): DrawerPath {
  const page = path.entries.find(entry => entry.id === id);
  if (!page || page.title === title) return path;
  return { ...path, entries: path.entries.map(entry => entry === page ? { ...entry, title } : entry) };
}

export function drawerPageState(path: DrawerPath, id: string, reduced: boolean) {
  const current = path.entries.at(-1)!.id === id;
  const behind = path.entries.some(entry => entry.id === id);
  const visible = current || (!reduced && path.previous?.entry.id === id);
  const foreground = path.returning ? !current && visible : current;
  return { current, behind, visible, foreground };
}
