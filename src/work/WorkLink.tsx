import type { ReactNode } from 'react';
import { TextLink } from '../ui';
import { ExternalLink } from '../ui/icons';

export function WorkLink({ url, children }: { url: string; children: ReactNode }) {
  return /^https:\/\//.test(url) || /^http:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(url) ? (
    <TextLink href={url} target="_blank" rel="noreferrer">
      {children}
      <ExternalLink size={12} />
    </TextLink>
  ) : (
    <span>{children}</span>
  );
}
