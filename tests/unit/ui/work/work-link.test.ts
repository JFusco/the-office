import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { WorkLink } from '../../../../src/work/WorkLink';

function render(url: string) {
  const children = createElement('strong', null, 'Build 42');
  return renderToStaticMarkup(createElement(WorkLink, { url, children }));
}

test.each([
  'https://example.test/build?job=42#result',
  'http://localhost/build',
  'http://localhost:4000/build',
  'http://127.0.0.1/build',
  'http://127.0.0.1:4000/build',
])('opens %s in a new tab with a decorative icon', (url) => {
  const html = render(url);
  expect(html).toMatch(/^<a /);
  expect(html).toContain(`href="${url}"`);
  expect(html).toContain('target="_blank"');
  expect(html).toContain('rel="noreferrer"');
  expect(html).toContain('<strong>Build 42</strong>');
  const icons = html.match(/<svg [^>]*>/g);
  expect(icons).toHaveLength(1);
  expect(icons?.[0]).toContain('width="12"');
  expect(icons?.[0]).toContain('aria-hidden="true"');
  expect(icons?.[0]).toContain('focusable="false"');
});

test.each([
  '', '#', '/build', '//example.test/build', 'http://example.test/build',
  'http://localhost', 'http://127.0.0.1', 'http://localhost.example.test/build',
  'http://127.0.0.10/build', 'HTTPS://example.test/build', 'mailto:build@example.test',
  'javascript:void(0)',
])('keeps just the label for "%s"', (url) => {
  expect(render(url)).toBe('<span><strong>Build 42</strong></span>');
});
