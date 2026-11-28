'use client';

import React from 'react';
import Image from 'next/image';

const values = [
  {
    title: 'HONESTY',
    desc: 'Start with where you really are. No fronting.',
  },
  {
    title: 'CONSISTENCY',
    desc: 'Small actions, repeated over time.',
  },
  {
    title: 'ACCOUNTABILITY',
    desc: 'Encourage each other and keep it real.',
  },
];

export default function AboutSection() {
  return (
    <div className="space-y-12">
      {/* Intro */}
      <section
        aria-labelledby="about-heading"
        className="grid items-center gap-10 py-6 lg:grid-cols-2 lg:gap-14"
      >
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#a3e635]">
            Our Philosophy
          </p>

          <h1
            id="about-heading"
            className="mt-4 text-5xl font-black uppercase leading-[1.03] tracking-tight text-white md:text-6xl"
          >
            More than
            <br />
            <span className="text-[#a3e635]">fitness.</span>
          </h1>

          <div
            className="mt-6 max-w-xl space-y-4 text-sm font-semibold leading-relaxed text-neutral-200 sm:text-base"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            <p>
              Built in 3 is a lifestyle brand and community built around discipline, growth, and
              accountability.
            </p>
            <p>
              Fitness can be the starting point. The bigger work is how you show up in the rest
              of your life.
            </p>
          </div>
        </div>

        {/* Logo Panel (01 badge removed) */}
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

      {/* Mission */}
      <section
        aria-labelledby="mission-heading"
        className="rounded-2xl border border-[#a3e635]/30 bg-linear-to-br from-zinc-900/90 via-[#101410] to-zinc-950 px-6 py-8 md:px-10 md:py-10 shadow-[0_0_25px_rgba(163,230,53,0.06)]"
      >
        <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#a3e635]">
          Our Mission
        </p>

        <h2
          id="mission-heading"
          className="mt-4 text-3xl font-black uppercase tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          Build something that <span className="text-[#a3e635]">lasts.</span>
        </h2>

        <p
          className="mt-5 max-w-2xl text-sm font-semibold leading-relaxed text-neutral-200 sm:text-base"
          style={{ fontFamily: 'Verdana, sans-serif' }}
        >
          Encourage people to become stronger in body, clearer in mind, and more intentional in
          life — without pretending the process is perfect.
        </p>
      </section>

      {/* Values */}
      <section aria-label="Our values" className="border-t border-[#a3e635]/30 pt-10">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-[#a3e635]/40 bg-linear-to-br from-zinc-900/80 to-zinc-950 px-6 py-7 transition-all duration-300 shadow-[0_0_20px_rgba(163,230,53,0.14),0_0_45px_rgba(163,230,53,0.08)] hover:-translate-y-0.5 hover:border-[#a3e635] hover:shadow-[0_0_28px_rgba(163,230,53,0.3),0_0_65px_rgba(163,230,53,0.16)]"
            >
              <h3 className="text-lg font-black uppercase tracking-wide text-[#a3e635]">
                {value.title}
              </h3>
              <p
                className="mt-3 text-sm font-semibold leading-relaxed text-neutral-200"
                style={{ fontFamily: 'Verdana, sans-serif' }}
              >
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}