'use client';
// Small switcher so every view (and the other design) can be reached by clicking, with no typed addresses.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

// The one line that differs between the two designs.
const OTHER = { label: 'Design B', href: 'https://csen909-ilovetests-design-b.vercel.app/' };

const views = [
  { href: '/', label: 'Start' },
  { href: '/teacher/', label: 'Teacher' },
  { href: '/student/', label: 'Student' },
  { href: '/parent/', label: 'Parent' },
];

export default function ViewSwitch() {
  const path = usePathname() || '/';
  // In a study session (?study=1) the other-design link is hidden so participants stay in one design.
  const [study, setStudy] = useState(false);
  useEffect(() => {
    try { setStudy(sessionStorage.getItem('ilovetests-study') === '1' || new URLSearchParams(location.search).get('study') === '1'); } catch { /* ignore */ }
  }, []);
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h.slice(0, -1)));
  return (
    <nav aria-label="Switch view" className="fixed z-40 left-1/2 -translate-x-1/2 bottom-36 md:bottom-4 max-w-[calc(100vw-1.5rem)] overflow-x-auto flex items-center gap-1 rounded-full bg-white border border-rule shadow-lg px-1.5">
      {views.map((v) => (
        <Link key={v.href} href={v.href} aria-current={on(v.href) ? 'page' : undefined}
          className={`min-h-11 inline-flex items-center rounded-full px-3 text-xs font-semibold whitespace-nowrap ${on(v.href) ? 'bg-navy text-white' : 'text-navy hover:bg-tint'}`}>{v.label}</Link>
      ))}
      {!study && (
        <a href={OTHER.href} className="min-h-11 inline-flex items-center rounded-full px-3 text-xs font-semibold whitespace-nowrap text-muted border-l border-rule ml-1 hover:bg-tint"><span className="hidden sm:inline">Open&nbsp;</span>{OTHER.label} ↗</a>
      )}
    </nav>
  );
}
