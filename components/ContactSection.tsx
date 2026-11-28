'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const fieldClasses =
  'w-full rounded-lg border border-[#a3e635]/40 bg-zinc-950 px-4 py-3.5 text-sm font-semibold text-neutral-100 placeholder:text-neutral-500 transition focus:border-[#a3e635] focus:outline-none focus:ring-1 focus:ring-[#a3e635]';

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
    <section aria-labelledby="contact-heading" className="relative">
      {/* Header */}
      <header className="relative z-10 border-b border-[#a3e635]/30 pb-8">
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

      {/* Form + Watermark */}
      <div className="relative mt-10 grid items-center gap-12 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="relative z-10 space-y-4 lg:col-span-7"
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

        {/* Right Metallic B Emblem Backdrop */}
        <div className="hidden lg:col-span-5 lg:flex lg:justify-center">
          <div className="relative aspect-square w-72 opacity-85">
            <Image
              src="/logos/b3.png"
              alt="Built in 3 emblem"
              fill
              sizes="288px"
              className="object-contain drop-shadow-[0_0_30px_rgba(163,230,53,0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}