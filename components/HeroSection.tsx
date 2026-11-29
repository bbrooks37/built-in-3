"use client";

import React from "react";
import Image from "next/image";

interface HeroSectionProps {
  onExploreManual: () => void;
  onJoinCommunity: () => void;
}

export default function HeroSection({
  onExploreManual,
  onJoinCommunity,
}: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-136 items-center overflow-hidden rounded-2xl border border-[#a3e635]/40 bg-black shadow-[0_0_35px_rgba(163,230,53,0.06)] lg:min-h-160"
    >
      {/* Hero photo: full background on mobile, left half on desktop */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[60%] lg:mask-[linear-gradient(to_right,#000_55%,transparent_100%)]">
        <Image
          src="/images/hero.png"
          alt="Man looking up toward the sky in a Built in 3 hoodie"
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-[35%_25%] opacity-45 lg:opacity-100"
        />
      </div>

      {/* Fades that blend the photo into the black background */}
      <div className="pointer-events-none absolute inset-0 bg-black/55 lg:hidden" />
      <div className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-transparent from-35% via-black/70 via-62% to-black to-80% lg:block" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-black/70 to-transparent" />

      {/* Content */}
      <div className="relative z-10 grid w-full grid-cols-1 items-center px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-12 lg:px-14">
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:col-start-6">
          {/* Brand lockup */}
          <div className="relative h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28">
            <Image
              src="/logos/b3.png"
              alt="Built in 3 emblem"
              fill
              sizes="(min-width: 1024px) 112px, 96px"
              className="object-contain drop-shadow-[0_0_14px_rgba(163,230,53,0.25)]"
              priority
            />
          </div>
          <p className="mt-2 text-xl font-black uppercase italic tracking-[0.12em] text-white sm:text-2xl lg:text-3xl">
            Built in 3
          </p>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="mt-6 text-3xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]"
          >
            <span className="block text-white">
              Build your <span className="text-[#a3e635]">body.</span>
            </span>
            <span className="block text-white">
              Build your <span className="text-[#a3e635]">mind.</span>
            </span>
            <span className="block text-white">
              Build your <span className="text-[#a3e635]">life.</span>
            </span>
          </h1>

          {/* Divider + tagline */}
          <span
            aria-hidden="true"
            className="mt-6 block h-0.5 w-16 rounded-full bg-[#a3e635]"
          />
          <p
            className="mt-5 max-w-md text-[11px] font-bold uppercase leading-relaxed tracking-[0.28em] text-zinc-200 sm:text-xs"
            style={{ fontFamily: "Verdana, sans-serif" }}
          >
            Fitness is the vehicle.
            <br />
            Character is the destination.
          </p>

          {/* Calls to action */}
          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={onExploreManual}
              className="inline-flex cursor-pointer items-center justify-center rounded bg-[#a3e635] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(163,230,53,0.25)] transition-colors hover:bg-[#bef264]"
            >
              Explore the Builder&apos;s Manual →
            </button>

            <button
              type="button"
              onClick={onJoinCommunity}
              className="inline-flex cursor-pointer items-center justify-center rounded border border-[#a3e635]/60 bg-zinc-950/80 px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:border-[#a3e635] hover:bg-[#a3e635]/15"
            >
              Join the Community
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}