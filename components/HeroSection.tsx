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
    <section className="relative overflow-hidden rounded-2xl border border-[#a3e635]/40 bg-black py-10 sm:py-14 md:py-20 px-5 sm:px-10 md:px-14 shadow-[0_0_35px_rgba(163,230,53,0.06)]">
      {/* Optional dark background photo: place image in public/hero-bg.jpg and uncomment below */}
      {/* <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      /> */}

      {/* Atmospheric dark vignette + subtle lime green glow */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black via-black/85 to-black/60" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#a3e635]/10 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Brand Lockup, Headlines, Copy & CTAs */}
        <div className="lg:col-span-8 space-y-5 sm:space-y-6">
          <div className="flex items-center sm:flex-col sm:items-start gap-3 sm:gap-2">
            <div className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0">
              <Image
                src="/logos/b3.png"
                alt="Built In 3 Emblem"
                fill
                sizes="56px"
                className="object-contain drop-shadow-[0_0_12px_rgba(163,230,53,0.25)]"
                priority
              />
            </div>
            <span className="text-lg sm:text-2xl font-black tracking-[0.18em] text-white uppercase">
              BUILT IN 3
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] uppercase">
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

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onExploreManual}
              className="w-full sm:w-auto justify-center inline-flex items-center bg-[#a3e635] text-black text-xs font-extrabold tracking-wider uppercase px-6 py-3.5 rounded hover:bg-[#bef264] transition-colors shadow-[0_0_20px_rgba(163,230,53,0.25)] cursor-pointer"
            >
              EXPLORE THE BUILDER&apos;S MANUAL →
            </button>

            <button
              type="button"
              onClick={onJoinCommunity}
              className="w-full sm:w-auto justify-center inline-flex items-center border border-[#a3e635]/60 bg-zinc-950/80 text-white text-xs font-extrabold tracking-wider uppercase px-6 py-3.5 rounded hover:bg-[#a3e635]/15 hover:border-[#a3e635] transition-colors cursor-pointer"
            >
              JOIN THE COMMUNITY
            </button>
          </div>
        </div>

        {/* Right Column: Accent Feature Emblem Card */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-65 sm:max-w-xs aspect-square rounded-2xl border border-[#a3e635]/40 bg-zinc-950/90 flex flex-col items-center justify-center p-6 sm:p-8 shadow-[0_0_25px_rgba(163,230,53,0.08)]">
            <span className="text-[11px] font-bold tracking-[0.25em] text-[#a3e635] uppercase mb-3">
              BRICK BY BRICK
            </span>
            <div className="relative w-28 h-28 sm:w-36 sm:h-36">
              <Image
                src="/logos/b3.png"
                alt="Built In 3 B Emblem"
                fill
                sizes="(min-width: 640px) 144px, 112px"
                className="object-contain drop-shadow-[0_0_16px_rgba(163,230,53,0.2)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}