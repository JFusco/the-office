import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DrawerHeading } from '../../../../src/office/drawer/DrawerHeading';
import type { DrawerPath } from '../../../../src/office/drawer/navigation';

const root = { id: 'root', title: '', trigger: null };
const render = (entries: DrawerPath['entries']) => renderToStaticMarkup(createElement(DrawerHeading, {
  path: { entries, previous: null, returning: false }, rootTitle: 'Harper', reduced: true,
  heading: () => {}, close: null, onBack: () => {}, onClose: () => {},
}));
const pageClass = (html: string, id: string) => html.match(new RegExp(`data-drawer-heading="${id}"[^>]*class="([^"]+)"`))![1].split(' ');

describe('drawer heading', () => {
  it('centers a child title between equal side columns that keep Back on the left and clear Close', () => {
    const html = render([root, { id: 'lessons', title: 'Lessons', trigger: null }]);
    const page = pageClass(html, 'lessons');
    expect(page).toContain('grid-cols-[minmax(max-content,1fr)_minmax(0,auto)_minmax(calc(var(--spacing-icon-control)+var(--spacing-control-gap)),1fr)]');
    // Equal inline padding makes the side columns symmetric about the whole header.
    expect(page).toEqual(expect.arrayContaining(['ps-(--drawer-heading-padding)', 'pe-(--drawer-heading-padding)', '@container']));
    expect(html).toMatch(/<button[^>]*aria-label="Back to Harper"[^>]*class="[^"]*max-w-\[45cqi\] justify-self-start/);
    expect(html).toMatch(/<h2 tabindex="-1" class="min-w-0 truncate text-13 font-semibold">Lessons<\/h2>/);
    expect(html).toContain('aria-label="Close details"');
  });

  it('leaves the root title in one column that stops before Close', () => {
    const page = pageClass(render([root]), 'root');
    expect(page).toEqual(expect.arrayContaining(['grid-cols-1', 'pe-[calc(var(--drawer-heading-padding)+var(--spacing-icon-control)+var(--spacing-control-gap))]']));
    expect(page).not.toContain('@container');
  });
});
