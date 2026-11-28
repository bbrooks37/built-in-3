'use client';

import React from 'react';
import Image from 'next/image';

interface FeaturedResourceSectionProps {
  onViewShop: () => void;
}

const highlights = [
  'Guided reflection and writing prompts',
  'Real-life examples and action steps',
  'Flexible fitness and lifestyle guidance',
  'A 30-day foundation calendar',
];

export default function FeaturedResourceSection({ onViewShop }: FeaturedResourceSectionProps) {
  return (
    <section
      aria-labelledby="featured-resource-heading"
      className="border-t border-[#a3e635]/30 pt-16"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14">
        {/* Manual Cover Card */}
        <div className="relative rounded-2xl border border-[#a3e635]/40 bg-linear-to-b from-zinc-900/90 to-zinc-950 px-8 py-10 text-center transition-all duration-300 shadow-[0_0_20px_rgba(163,230,53,0.2),0_0_55px_rgba(163,230,53,0.12),inset_0_0_24px_rgba(163,230,53,0.05)] hover:-translate-y-0.5 hover:border-[#a3e635] hover:shadow-[0_0_28px_rgba(163,230,53,0.35),0_0_75px_rgba(163,230,53,0.2),inset_0_0_24px_rgba(163,230,53,0.08)]">
          <div className="relative mx-auto h-28 w-28">
            <Image
              src="/logos/b3.png"
              alt="Built in 3 logo"
              fill
              sizes="112px"
              className="object-contain mix-blend-screen drop-shadow-[0_0_15px_rgba(163,230,53,0.18)]"
            />
          </div>

          <h3 className="mt-6 text-xl font-black uppercase tracking-wide text-white">
            The Builder&apos;s Manual
          </h3>
          <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-[#a3e635]">
            Part 1 · The Foundation
          </p>
          <p
            className="mt-6 text-xs font-bold uppercase tracking-wider text-neutral-200"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            Build your body · Build your mind · Build your life
          </p>
        </div>

        {/* Copy */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#a3e635]">
            Featured Resource
          </p>

          <h2
            id="featured-resource-heading"
            className="mt-4 text-4xl font-black uppercase leading-[1.05] tracking-tight text-white md:text-5xl"
          >
            Start with <span className="text-[#a3e635]">the foundation.</span>
          </h2>

          <p
            className="mt-6 max-w-xl text-sm font-semibold leading-relaxed text-neutral-200 sm:text-base"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            A guided experience to help you take an honest look at where you are, decide what
            matters, and take practical next steps.
          </p>

          <ul
            className="mt-5 list-disc space-y-2 pl-5 text-sm font-semibold text-neutral-300 marker:text-[#a3e635]"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onViewShop}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#a3e635] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(163,230,53,0.25)] transition hover:bg-[#bef264] cursor-pointer"
          >
            Take a closer look <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}