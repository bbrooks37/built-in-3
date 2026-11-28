"use client";

import React from "react";

interface HeroSectionProps {
  onExploreManual: () => void;
  onJoinCommunity: () => void;
}

export default function HeroSection({
  onExploreManual,
  onJoinCommunity,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#a3e635]/40 bg-black py-14 md:py-20 px-6 sm:px-10 md:px-14 shadow-[0_0_35px_rgba(163,230,53,0.06)]">
      {/* Optional dark background photo: place image in public/hero-bg.jpg and uncomment below */}
      {/* <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      /> */}

      {/* Atmospheric dark vignette + subtle lime green glow */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black via-black/85 to-black/60" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#a3e635]/10 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Brand Lockup, Headlines, Copy & CTAs */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col items-start gap-2">
            <img
              src="/logos/b3.png"
              alt="Built In 3 Emblem"
              className="h-14 w-14 object-contain drop-shadow-[0_0_12px_rgba(163,230,53,0.25)]"
            />
            <span className="text-xl sm:text-2xl font-black tracking-[0.18em] text-white uppercase">
              BUILT IN 3
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.03] uppercase">
            <span className="block text-white">BUILD YOUR BODY.</span>
            <span className="block text-[#a3e635]">BUILD YOUR MIND.</span>
            <span className="block text-white">BUILD YOUR LIFE.</span>
          </h1>

          <div
            className="space-y-3 text-zinc-200 text-xs sm:text-sm max-w-xl leading-relaxed pt-1 font-bold tracking-wide uppercase"
            style={{ fontFamily: "Verdana, sans-serif" }}
          >
            <p className="text-[#a3e635]">
              FITNESS IS THE VEHICLE. CHARACTER IS THE DESTINATION.
            </p>
            <p className="text-zinc-200 font-semibold normal-case text-sm sm:text-base">
              A community for people doing the work — one decision, one habit,
              one brick at a time.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-3">
            <button
              type="button"
              onClick={onExploreManual}
              className="bg-[#a3e635] text-black text-xs font-extrabold tracking-wider uppercase px-6 py-3.5 rounded hover:bg-[#bef264] transition-colors shadow-[0_0_20px_rgba(163,230,53,0.25)] cursor-pointer"
            >
              EXPLORE THE BUILDER&apos;S MANUAL →
            </button>

            <button
              type="button"
              onClick={onJoinCommunity}
              className="border border-[#a3e635]/60 bg-zinc-950/80 text-white text-xs font-extrabold tracking-wider uppercase px-6 py-3.5 rounded hover:bg-[#a3e635]/15 hover:border-[#a3e635] transition-colors cursor-pointer"
            >
              JOIN THE COMMUNITY
            </button>
          </div>
        </div>

        {/* Right Column: Accent Feature Emblem Card */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-xs aspect-square rounded-2xl border border-[#a3e635]/40 bg-zinc-950/90 flex flex-col items-center justify-center p-8 shadow-[0_0_25px_rgba(163,230,53,0.08)]">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#a3e635] uppercase mb-3">
              BRICK BY BRICK
            </span>
            <img
              src="/logos/b3.png"
              alt="Built In 3 B Emblem"
              className="w-36 h-36 object-contain drop-shadow-[0_0_16px_rgba(163,230,53,0.2)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}