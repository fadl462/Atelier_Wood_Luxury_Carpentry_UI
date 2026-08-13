'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const label = pathname === '/' ? 'Atelier Wood' : pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ') || 'Atelier Wood';
  return <div key={pathname} className="page-shell" data-page-title={label}>{children}</div>;
}
