'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Mail, CheckCircle2 } from 'lucide-react';

const socialLinks = [
  {
    label: 'Instagram',
    src: '/logos/ig.jpg',
    href: '#instagram',
  },
  {
    label: 'TikTok',
    src: '/logos/tiktok.jpg',
    href: '#tiktok',
  },
  {
    label: 'YouTube',
    src: '/logos/youtube.jpg',
    href: '#youtube',
  },
  {
    label: 'X',
    src: '/logos/x.jpg',
    href: '#x',
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="mt-20 border-t border-[#a3e635]/40 bg-black">
      {/* Stay in the Build — Builder List Signup Bar */}
      <div className="border-b border-zinc-800/80 bg-zinc-950/90">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#a3e635]/40 bg-black text-[#a3e635]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                STAY IN THE <span className="text-[#a3e635]">BUILD.</span>
              </h2>
              <p
                className="mt-1 text-xs font-semibold text-neutral-300 sm:text-sm"
                style={{ fontFamily: 'Verdana, sans-serif' }}
              >
                Get updates, new resources, challenges, and ideas to keep you moving forward.
              </p>
            </div>
          </div>

          {joined ? (
            <div className="flex items-center gap-2 rounded-lg border border-[#a3e635]/50 bg-black px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#a3e635]">
              <CheckCircle2 className="h-4 w-4" /> You&apos;re on the Builder List.
            </div>
          ) : (
            <form
              onSubmit={handleJoin}
              className="flex w-full max-w-lg flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 rounded-md border border-[#a3e635]/40 bg-black px-4 py-3 text-xs font-semibold text-white placeholder:text-neutral-500 focus:border-[#a3e635] focus:outline-none"
                style={{ fontFamily: 'Verdana, sans-serif' }}
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#a3e635] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(163,230,53,0.2)] transition hover:bg-[#bef264] cursor-pointer"
              >
                JOIN THE BUILDER LIST →
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer Bar */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
        {/* Left Brand Lockup */}
        <div className="flex shrink-0 items-center gap-3">
          <Image
            src="/logos/b3.png"
            alt="Built in 3 emblem"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <span className="text-base font-black uppercase tracking-[0.2em] text-white">
            BUILT IN 3
          </span>
        </div>

        {/* Left White Vertical Divider */}
        <span className="hidden h-10 w-px bg-white/40 md:block" aria-hidden="true" />

        {/* Center Tagline */}
        <div className="text-center">
          <p
            className="text-xs font-bold tracking-wide text-neutral-200"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            Build Your Body · Build Your Mind · Build Your Life
          </p>
          <p className="mt-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#a3e635]">
            FITNESS IS THE VEHICLE. CHARACTER IS THE DESTINATION.
          </p>
        </div>

        {/* Right White Vertical Divider */}
        <span className="hidden h-10 w-px bg-white/40 md:block" aria-hidden="true" />

        {/* Right Social Links */}
        <div className="flex shrink-0 items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 transition hover:border-[#a3e635] hover:shadow-[0_0_15px_rgba(163,230,53,0.25)]"
            >
              <Image
                src={social.src}
                alt={social.label}
                fill
                sizes="36px"
                className="object-cover transition-transform duration-200 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}