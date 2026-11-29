'use client';

import React from 'react';
import Image from 'next/image';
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
    <section className="space-y-12 border-t border-[#a3e635]/30 pt-12 sm:space-y-14 sm:pt-16">
      {/* The Builder's Code */}
      <div className="relative overflow-hidden rounded-2xl border border-[#a3e635]/40 bg-zinc-950 shadow-[0_0_25px_rgba(163,230,53,0.08)]">
        {/* Desktop: brick photo bleeds in from the right edge of the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block mask-[linear-gradient(to_right,transparent_0%,#000_45%)]"
        >
          <Image
            src="/images/brick.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 0px"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/70 to-transparent" />
        </div>

        <span className="pointer-events-none absolute bottom-6 right-8 hidden text-xs font-extrabold uppercase tracking-[0.35em] text-[#a3e635] lg:block">
          Brick by brick.
        </span>

        {/* Content */}
        <div className="relative z-10 grid gap-8 p-6 sm:p-8 md:p-10 lg:min-h-88 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-white sm:text-3xl md:text-4xl">
                The Builder&apos;s <span className="text-[#a3e635]">Code</span>
              </h2>
              <p
                className="mt-2 text-xs font-semibold italic text-neutral-300 sm:text-sm"
                style={{ fontFamily: 'Verdana, sans-serif' }}
              >
                We don&apos;t expect perfection. We expect honesty.
              </p>
            </div>

            <ul
              className="space-y-3 text-xs font-semibold text-neutral-200 sm:text-sm"
              style={{ fontFamily: 'Verdana, sans-serif' }}
            >
              {builderCode.map((rule) => (
                <li key={rule} className="flex items-start gap-3">
                  <CheckSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#a3e635]"
                    strokeWidth={2.25}
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile and tablet: brick photo sits below the checklist */}
        <div className="relative aspect-2/1 w-full lg:hidden">
          <Image
            src="/images/brick.png"
            alt="Stone brick engraved with the Built in 3 emblem"
            fill
            sizes="(max-width: 1023px) 100vw, 0px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-zinc-950" />
          <span className="absolute bottom-4 right-5 text-[11px] font-extrabold uppercase tracking-[0.35em] text-[#a3e635]">
            Brick by brick.
          </span>
        </div>
      </div>

      {/* Builder Quote */}
      <figure className="border-l-4 border-[#a3e635] py-3 pl-5 sm:py-4 sm:pl-8">
        <blockquote className="text-xl font-black leading-snug tracking-tight text-white sm:text-2xl md:text-4xl">
          &ldquo;A Builder doesn&apos;t need a perfect life. Just a willingness to keep
          building.&rdquo;
        </blockquote>
      </figure>
    </section>
  );
}