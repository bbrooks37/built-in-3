'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X, Search, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'Philosophy' },
  { id: 'manual', label: 'The Manual' },
  { id: 'community', label: 'Community' },
  { id: 'shop', label: 'Shop' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeView, setActiveView }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (view: string) => {
    setActiveView(view);
    setMenuOpen(false);
  };

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#a3e635]/40 bg-black/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => go('home')}
          aria-label="Built in 3 - go to home"
          className="flex shrink-0 cursor-pointer items-center gap-3"
        >
          <span className="relative block h-10 w-10 shrink-0">
            <Image
              src="/logos/b3.png"
              alt="Built in 3 Emblem"
              fill
              sizes="40px"
              className="object-contain drop-shadow-[0_0_10px_rgba(163,230,53,0.25)]"
              priority
            />
          </span>
          <span className="h-5 w-px bg-[#a3e635]/60" aria-hidden="true" />
          <span className="whitespace-nowrap text-sm font-black uppercase tracking-[0.2em] text-white sm:text-base">
            Built in 3
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {links.map((link) => {
              const active = activeView === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative cursor-pointer py-1.5 text-xs font-extrabold uppercase tracking-widest transition-colors hover:text-[#a3e635] ${
                      active ? 'text-[#a3e635]' : 'text-neutral-200'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#a3e635]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Quick Actions & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => go('manual')}
            aria-label="Explore the Manual"
            className="hidden sm:flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-neutral-300 transition hover:border-[#a3e635] hover:text-[#a3e635]"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => go('shop')}
            aria-label="Open Shop"
            className="relative hidden sm:flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#a3e635]/40 bg-zinc-950 text-[#a3e635] transition hover:border-[#a3e635] hover:bg-[#a3e635]/10"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#a3e635] text-[10px] font-black text-black">
              0
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#a3e635]/40 text-[#a3e635] transition hover:border-[#a3e635] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute left-0 right-0 top-full border-b border-[#a3e635]/40 bg-black/95 backdrop-blur md:hidden"
        >
          <ul className="mx-auto max-w-7xl px-6 py-2">
            {links.map((link) => {
              const active = activeView === link.id;
              return (
                <li key={link.id} className="border-b border-zinc-800/80 last:border-0">
                  <button
                    type="button"
                    onClick={() => go(link.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`block w-full cursor-pointer py-4 text-left text-sm font-extrabold uppercase tracking-widest transition-colors ${
                      active ? 'text-[#a3e635]' : 'text-neutral-200 hover:text-[#a3e635]'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}