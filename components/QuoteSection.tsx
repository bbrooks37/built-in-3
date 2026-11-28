'use client';

import React from 'react';
import { CheckSquare } from 'lucide-react';

const builderCode = [
  'Keep the promises you make to yourself.',
  'Take responsibility for your actions.',
  'Be willing to learn and grow.',
  'Respect the process.',
  'Encourage others without judging their journey.',
  'Keep building, even when progress feels slow.',
];

export default function QuoteSection() {
  return (
    <section className="space-y-14 border-t border-[#a3e635]/30 pt-16">
      {/* The Builder's Code (matching the client's checklist + Brick By Brick block) */}
      <div className="grid items-center gap-10 rounded-2xl border border-[#a3e635]/40 bg-zinc-950/90 p-8 md:p-10 lg:grid-cols-12 shadow-[0_0_25px_rgba(163,230,53,0.08)]">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
              THE BUILDER&apos;S <span className="text-[#a3e635]">CODE</span>
            </h2>
            <p
              className="mt-2 text-sm font-semibold italic text-neutral-300"
              style={{ fontFamily: 'Verdana, sans-serif' }}
            >
              We don&apos;t expect perfection. We expect honesty.
            </p>
          </div>

          <ul
            className="space-y-3 text-sm font-semibold text-neutral-200"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            {builderCode.map((rule) => (
              <li key={rule} className="flex items-start gap-3">
                <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#a3e635]" strokeWidth={2.25} />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Brick Visual Placeholder (ready for bricks photo in public/bricks.jpg) */}
        <div className="lg:col-span-5">
          <div className="relative flex aspect-16/10 w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#a3e635]/40 bg-[radial-gradient(circle_at_50%_40%,#1f2618_0%,#0a0c0a_70%,#050505_100%)] p-6 text-center shadow-[inset_0_0_30px_rgba(163,230,53,0.08)]">
            <img
              src="/logos/b3.png"
              alt="Built in 3 Brick Mark"
              className="h-20 w-20 object-contain opacity-90 drop-shadow-[0_0_15px_rgba(163,230,53,0.25)]"
            />
            <span className="mt-4 text-xs font-extrabold uppercase tracking-[0.35em] text-[#a3e635]">
              BRICK BY BRICK.
            </span>
          </div>
        </div>
      </div>

      {/* Builder Quote */}
      <figure className="border-l-4 border-[#a3e635] py-4 pl-6 md:pl-8">
        <blockquote className="text-2xl font-black leading-snug tracking-tight text-white md:text-4xl">
          &ldquo;A Builder doesn&apos;t need a perfect life. Just a willingness to keep
          building.&rdquo;
        </blockquote>
      </figure>
    </section>
  );
}