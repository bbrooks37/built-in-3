'use client';

import React from 'react';
import Image from 'next/image';
import { Users, Star, CalendarCheck, MessageSquareQuote } from 'lucide-react';

interface CommunitySectionProps {
  onGetInvolved: () => void;
}

const features = [
  {
    title: 'BUILDER SPOTLIGHTS',
    desc: 'Celebrate real progress and the people doing the work.',
    icon: <Users className="h-6 w-6 text-[#a3e635]" strokeWidth={2.25} />,
  },
  {
    title: 'PEOPLE WE RESPECT',
    desc: 'Highlight people whose actions and character are worth learning from.',
    icon: <Star className="h-6 w-6 text-[#a3e635]" strokeWidth={2.25} />,
  },
  {
    title: 'COMMUNITY CHALLENGES',
    desc: 'Simple shared commitments that make consistency easier.',
    icon: <CalendarCheck className="h-6 w-6 text-[#a3e635]" strokeWidth={2.25} />,
  },
  {
    title: 'BUILDER STORIES',
    desc: 'Real experiences and honest lessons from the community.',
    icon: <MessageSquareQuote className="h-6 w-6 text-[#a3e635]" strokeWidth={2.25} />,
  },
];

export default function CommunitySection({ onGetInvolved }: CommunitySectionProps) {
  return (
    <div className="space-y-12">
      {/* Intro */}
      <section
        aria-labelledby="community-heading"
        className="grid items-center gap-10 py-6 lg:grid-cols-2 lg:gap-14"
      >
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#a3e635]">
            Built Together
          </p>

          <h1
            id="community-heading"
            className="mt-4 text-4xl font-black uppercase leading-[1.03] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            The builder
            <br />
            <span className="text-[#a3e635]">community.</span>
          </h1>

          <div
            className="mt-6 max-w-xl space-y-4 text-sm font-semibold leading-relaxed text-neutral-200 sm:text-base"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            <p>A place for real people, real growth, and shared accountability.</p>
            <p>
              No judgment. No pretending. We encourage each other, tell the truth, and keep
              building.
            </p>
          </div>

          <button
            type="button"
            onClick={onGetInvolved}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#a3e635] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(163,230,53,0.25)] transition hover:bg-[#bef264] cursor-pointer"
          >
            Get involved <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* Logo Panel (01 removed) */}
        <div className="relative aspect-[1.08/1] w-full overflow-hidden rounded-2xl border border-[#a3e635]/40 bg-[radial-gradient(circle_at_50%_55%,#22281c_0%,#0c0e0e_58%,#050606_100%)] transition-shadow duration-300 shadow-[0_0_24px_rgba(163,230,53,0.2),0_0_70px_rgba(163,230,53,0.12)] hover:border-[#a3e635] hover:shadow-[0_0_32px_rgba(163,230,53,0.32),0_0_90px_rgba(163,230,53,0.2)]">
          <Image
            src="/logos/b3.png"
            alt="Built in 3 logo"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-[12%] mix-blend-screen drop-shadow-[0_0_20px_rgba(163,230,53,0.2)]"
            priority
          />
        </div>
      </section>

      {/* Four Community Pillars (matching client's 4-tile grid) */}
      <section aria-label="Community features" className="border-t border-[#a3e635]/30 pt-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-[#a3e635]/40 bg-linear-to-br from-zinc-900/80 to-zinc-950 px-6 py-7 text-center transition-all duration-300 shadow-[0_0_20px_rgba(163,230,53,0.14),0_0_45px_rgba(163,230,53,0.08)] hover:-translate-y-0.5 hover:border-[#a3e635] hover:shadow-[0_0_28px_rgba(163,230,53,0.3),0_0_65px_rgba(163,230,53,0.16)]"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#a3e635]/40 bg-black">
                {feature.icon}
              </div>
              <h3 className="text-base font-black uppercase tracking-wide text-white">
                {feature.title}
              </h3>
              <p
                className="mt-3 text-xs font-semibold leading-relaxed text-neutral-300 sm:text-sm"
                style={{ fontFamily: 'Verdana, sans-serif' }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}