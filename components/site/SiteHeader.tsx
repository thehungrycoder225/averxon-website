'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PRIMARY_NAV_ITEMS } from '@/content';

export interface SiteHeaderProps {
  rightSlot?: React.ReactNode;
}

/** The home page's clear header for every other page. It turns to glass once content scrolls beneath it. */
export function SiteHeader({ rightSlot }: SiteHeaderProps) {
  const pathname = usePathname() || '/';
  const menu = useRef<HTMLDetailsElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const read = () => setScrolled(scrollY > 12);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, []);

  const links = PRIMARY_NAV_ITEMS.map((item) => {
    const here = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
    return (
      <Link key={item.href} href={item.href} aria-current={here ? 'page' : undefined}>
        {item.label}
      </Link>
    );
  });
  const start = (
    <Link className='btn pill' href='/connect#launch'>
      <span>Start a project</span>
      <i aria-hidden='true'>
        <svg viewBox='0 0 20 20' width='18' height='18'>
          <path d='M3 10h13M11 5l5 5-5 5' fill='none' stroke='currentColor' strokeWidth='1.8' />
        </svg>
      </i>
    </Link>
  );

  return (
    <div className='avx-film avx-bar night' data-scrolled={scrolled || undefined}>
      <a className='skip' href='#main-content'>Skip to main content</a>
      <header role='banner'>
        <Link className='brand' href='/' aria-label='AVERXON home'>
          <Image src='/assets/film/mark.png' alt='' width={50} height={28} />
          <span className='wordmark' translate='no'>AVERXON<small>Studios and IT Solutions</small></span>
        </Link>
        <nav aria-label='Primary navigation'>{links}</nav>
        <div className='end'>{rightSlot}{start}</div>
        <details
          className='menu'
          ref={menu}
          onClick={(e) => { if ((e.target as Element).closest('a')) menu.current!.open = false; }}
          onKeyDown={(e) => { if (e.key === 'Escape') { menu.current!.open = false; menu.current!.querySelector('summary')!.focus(); } }}
        >
          <summary>Menu</summary>
          <div>{links}{start}</div>
        </details>
      </header>
    </div>
  );
}
