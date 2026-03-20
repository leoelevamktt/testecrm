import type { ReactNode } from 'react';

interface InboxLayoutProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
}

export function InboxLayout({ left, center, right }: InboxLayoutProps) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 360px', height: '100%' }}>
      <aside>{left}</aside>
      <main>{center}</main>
      <aside>{right}</aside>
    </div>
  );
}
