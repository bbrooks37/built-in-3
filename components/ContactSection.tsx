'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const fieldClasses =
  'w-full rounded-lg border border-[#a3e635]/40 bg-black/70 px-4 py-3.5 text-sm font-semibold text-neutral-100 placeholder:text-neutral-500 transition focus:border-[#a3e635] focus:outline-none focus:ring-1 focus:ring-[#a3e635]';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  // Demo only: prevents a page reload and does not send or store anything.
  // Connect this to your form service or API route when the site goes live.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative overflow-hidden rounded-2xl border border-[#a3e635]/40 bg-zinc-950 shadow-[0_0_25px_rgba(163,230,53,0.08)]"
    >
      {/* Desktop: textured B3 photo bleeds in from the right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block [mask-image:linear-gradient(to_right,transparent_0%,#000_40%)]"
      >
        <Image
          src="/images/b3texture.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 0px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 sm:p-8 md:p-10 lg:w-3/5 lg:pr-4">
        <header>
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#a3e635]">
            Start a Conversation
          </p>

          <h1
            id="contact-heading"
            className="mt-4 text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Let&apos;s <span className="text-[#a3e635]">connect.</span>
          </h1>

          <p
            className="mt-5 max-w-xl text-sm font-semibold leading-relaxed text-neutral-200 sm:text-base"
            style={{ fontFamily: 'Verdana, sans-serif' }}
          >
            Questions, partnerships, collaborations, or just want to connect? Send a message.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4 border-t border-[#a3e635]/30 pt-8"
          style={{ fontFamily: 'Verdana, sans-serif' }}
        >
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email"
              className={fieldClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Your message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              placeholder="Your message"
              className={`${fieldClasses} min-h-32 resize-y`}
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-[#a3e635] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(163,230,53,0.25)] transition hover:bg-[#bef264] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Send message <span aria-hidden="true">→</span>
          </button>

          {submitted ? (
            <p
              className="flex items-center gap-2 pt-1 text-xs font-bold text-[#a3e635]"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Thanks for reaching out. (Demo only — nothing was sent or stored.)
            </p>
          ) : (
            <p className="pt-1 text-xs text-neutral-500" role="status" aria-live="polite">
              Demo only — this form does not send or store messages.
            </p>
          )}
        </form>
      </div>

      {/* Mobile and tablet: textured B3 photo sits below the form */}
      <div className="relative aspect-2/1 w-full lg:hidden">
        <Image
          src="/images/b3texture.png"
          alt="Brushed metal Built in 3 emblem on dark stone"
          fill
          sizes="(max-width: 1023px) 100vw, 0px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-zinc-950 via-transparent to-transparent" />
      </div>
    </section>
  );
}