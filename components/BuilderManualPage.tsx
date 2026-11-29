"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Home,
  Maximize2,
  Minimize2,
  Trash2,
  X,
} from "lucide-react";

interface ManualPageProps {
  pageData: any;
  totalPages: number;
  onBackToHome?: () => void;
}

/* -------------------------------------------------------------------------- */
/*  Clear button (two-tap confirmation to prevent accidental data loss)       */
/* -------------------------------------------------------------------------- */

interface ClearButtonProps {
  onClear: () => void;
  disabled?: boolean;
  size?: "sm" | "md";
}

function ClearButton({ onClear, disabled = false, size = "sm" }: ClearButtonProps) {
  const [confirming, setConfirming] = useState(false);

  // Auto-cancel the confirmation state after 3 seconds.
  useEffect(() => {
    if (!confirming) return;
    const timer = setTimeout(() => setConfirming(false), 3000);
    return () => clearTimeout(timer);
  }, [confirming]);

  // Reset if the field becomes empty (nothing left to clear).
  useEffect(() => {
    if (disabled) setConfirming(false);
  }, [disabled]);

  const handleClick = () => {
    if (disabled) return;
    if (confirming) {
      setConfirming(false);
      onClear();
    } else {
      setConfirming(true);
    }
  };

  const sizeClasses =
    size === "md"
      ? "px-4 py-2.5 text-xs gap-2 rounded-lg"
      : "px-2.5 py-1 text-[11px] gap-1.5 rounded-md";

  const stateClasses = confirming
    ? "border-red-500 bg-red-500/15 text-red-400 hover:bg-red-500/25"
    : "border-zinc-600 bg-black text-neutral-300 hover:border-red-400 hover:text-red-400";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-label={confirming ? "Confirm clear text" : "Clear text"}
      className={`inline-flex items-center border font-bold uppercase tracking-wider transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-zinc-600 disabled:hover:text-neutral-300 ${sizeClasses} ${stateClasses}`}
    >
      <Trash2 className={size === "md" ? "h-3.5 w-3.5" : "h-3 w-3"} />
      <span>{confirming ? "Tap to Confirm" : "Clear"}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Auto-expanding textarea                                                   */
/* -------------------------------------------------------------------------- */

interface AutoExpandTextareaProps {
  id: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  minHeightPx?: number;
  label?: string;
  onOpenExpanded?: () => void;
}

function AutoExpandTextarea({
  id,
  value,
  onChange,
  placeholder = "Type your reflection here...",
  minHeightPx = 112,
  label,
  onOpenExpanded,
}: AutoExpandTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const resizeToContent = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(minHeightPx, el.scrollHeight)}px`;
  }, [minHeightPx]);

  useEffect(() => {
    resizeToContent();
  }, [value, resizeToContent]);

  const handleClear = () => {
    onChange("");
    // The value effect above will shrink the box back to its minimum height.
    textareaRef.current?.focus();
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-end gap-2">
        <ClearButton onClear={handleClear} disabled={!value} />

        {onOpenExpanded && (
          <button
            type="button"
            onClick={onOpenExpanded}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#a3e635]/40 bg-black px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#a3e635] transition hover:border-[#a3e635] hover:bg-[#a3e635]/10 cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Expand View</span>
          </button>
        )}
      </div>

      <textarea
        ref={textareaRef}
        id={id}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          resizeToContent();
        }}
        onFocus={resizeToContent}
        placeholder={placeholder}
        aria-label={label}
        style={{ minHeight: `${minHeightPx}px`, fontFamily: "Verdana, sans-serif" }}
        className="w-full overflow-hidden rounded-xl border border-[#a3e635]/40 bg-black p-3.5 text-sm sm:text-base leading-relaxed text-neutral-100 placeholder:text-neutral-600 focus:border-[#a3e635] focus:outline-none focus:ring-1 focus:ring-[#a3e635]"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Expanded / focus editor modal                                             */
/* -------------------------------------------------------------------------- */

interface ExpandedEditorModalProps {
  field: { id: string; prompt: string } | null;
  value: string;
  onChange: (val: string) => void;
  onClose: () => void;
}

function ExpandedEditorModal({
  field,
  value,
  onChange,
  onClose,
}: ExpandedEditorModalProps) {
  const modalTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!field) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [field, onClose]);

  useEffect(() => {
    if (field && modalTextareaRef.current) {
      modalTextareaRef.current.focus();
      const len = modalTextareaRef.current.value.length;
      modalTextareaRef.current.setSelectionRange(len, len);
    }
  }, [field]);

  if (!field) return null;

  const handleClear = () => {
    onChange("");
    modalTextareaRef.current?.focus();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="expanded-reflection-title"
      className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-sm p-4 sm:p-6"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col rounded-2xl border border-[#a3e635]/50 bg-zinc-950 p-4 sm:p-6 shadow-[0_0_40px_rgba(163,230,53,0.14)]">
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#a3e635]">
              Mobile Focus Editor
            </p>
            <h3
              id="expanded-reflection-title"
              className="mt-1 text-sm sm:text-base font-bold uppercase tracking-wide text-white"
            >
              {field.prompt}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close expanded editor"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-black text-neutral-300 transition hover:border-[#a3e635] hover:text-[#a3e635] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p
          className="mt-3 text-xs text-neutral-400"
          style={{ fontFamily: "Verdana, sans-serif" }}
        >
          Tap anywhere in your entry to place the cursor and edit freely. Changes save automatically.
        </p>

        <textarea
          ref={modalTextareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type your reflection here..."
          style={{ fontFamily: "Verdana, sans-serif" }}
          className="mt-3 w-full flex-1 resize-none rounded-xl border border-[#a3e635]/40 bg-black p-4 text-base leading-relaxed text-neutral-100 placeholder:text-neutral-600 focus:border-[#a3e635] focus:outline-none focus:ring-1 focus:ring-[#a3e635]"
        />

        <div className="mt-4 flex items-center justify-between gap-3 pt-2">
          <ClearButton onClear={handleClear} disabled={!value} size="md" />

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-lg bg-[#a3e635] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-black transition hover:bg-[#bef264] cursor-pointer"
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span>Done Editing</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main page component                                                       */
/* -------------------------------------------------------------------------- */

export default function BuilderManualPage({
  pageData,
  totalPages,
  onBackToHome,
}: ManualPageProps) {
  const router = useRouter();
  const maxPages = Math.min(totalPages || 40, 40);
  const currentPage = pageData?.pageNumber || 1;

  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [savedStatus, setSavedStatus] = useState(false);
  const [pageInput, setPageInput] = useState<string>(String(currentPage));
  const [expandedField, setExpandedField] = useState<{
    id: string;
    prompt: string;
  } | null>(null);

  const storageKey = `built_in_3_page_${currentPage}`;

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch {
        setAnswers({});
      }
    } else {
      setAnswers({});
    }
  }, [storageKey]);

  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  const handleInputChange = useCallback(
    (fieldId: string, value: any) => {
      setAnswers((prev) => {
        const updated = { ...prev, [fieldId]: value };
        localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });

      setSavedStatus(true);
    },
    [storageKey]
  );

  useEffect(() => {
    if (!savedStatus) return;
    const timer = setTimeout(() => setSavedStatus(false), 1500);
    return () => clearTimeout(timer);
  }, [savedStatus]);

  const navigateToPage = (num: number) => {
    const clamped = Math.max(1, Math.min(maxPages, num));
    setPageInput(String(clamped));
    if (clamped !== currentPage) {
      router.push(`/manual/${clamped}`);
    }
  };

  const handlePageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!isNaN(parsed)) {
      navigateToPage(parsed);
    } else {
      setPageInput(String(currentPage));
    }
  };

  const handleGoToWebsite = () => {
    if (onBackToHome) {
      onBackToHome();
    } else {
      router.push("/");
    }
  };

  // --- DEDICATED COVER LAYOUT FOR PAGE 1 ---
  if (currentPage === 1) {
    return (
      <div className="min-h-screen overflow-x-clip bg-black text-neutral-100 flex flex-col justify-between selection:bg-[#a3e635] selection:text-black">
        <header className="border-b border-[#a3e635]/40 bg-black/95 backdrop-blur sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-bold tracking-wider sm:tracking-widest text-[#a3e635] uppercase">
              BUILT IN 3 • MANUAL
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleGoToWebsite}
                className="flex items-center gap-1 text-[11px] sm:text-xs text-[#a3e635] hover:text-[#bef264] font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-950 border border-[#a3e635]/40 transition cursor-pointer shrink-0"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span>Home</span>
              </button>

              <form
                onSubmit={handlePageSubmit}
                className="flex items-center gap-1 bg-zinc-950 border border-[#a3e635]/40 rounded-lg px-2 py-1 focus-within:border-[#a3e635] transition shrink-0 whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => navigateToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  aria-label="Previous page"
                  className="p-0.5 text-neutral-400 hover:text-[#a3e635] disabled:opacity-30 disabled:hover:text-neutral-400 transition shrink-0"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <span className="text-[11px] sm:text-xs text-neutral-400">Pg</span>
                <input
                  type="number"
                  min={1}
                  max={maxPages}
                  value={pageInput}
                  onChange={(e) => setPageInput(e.target.value)}
                  onBlur={handlePageSubmit}
                  aria-label="Page number"
                  className="w-8 sm:w-9 bg-transparent text-center text-[11px] sm:text-xs font-bold text-[#a3e635] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-[11px] sm:text-xs text-neutral-400 whitespace-nowrap">
                  /{maxPages}
                </span>

                <button
                  type="button"
                  onClick={() => navigateToPage(currentPage + 1)}
                  disabled={currentPage >= maxPages}
                  aria-label="Next page"
                  className="p-0.5 text-neutral-400 hover:text-[#a3e635] disabled:opacity-30 disabled:hover:text-neutral-400 transition shrink-0"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-2xl w-full mx-auto px-5 sm:px-6 pt-8 pb-28 sm:py-16 flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8">
          <p className="text-xs font-extrabold tracking-widest text-[#a3e635] uppercase">
            BUILT IN 3
          </p>

          <div className="w-28 h-28 sm:w-36 sm:h-36 bg-zinc-950 border border-[#a3e635]/40 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(163,230,53,0.05)] p-4 relative overflow-hidden">
            <Image
              src="/logos/b3.png"
              alt="Built in 3 Logo"
              fill
              sizes="(min-width: 640px) 144px, 112px"
              className="object-contain p-3 drop-shadow-[0_0_15px_rgba(163,230,53,0.15)]"
              priority
            />
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white uppercase leading-tight">
              THE BUILDER&apos;S MANUAL
            </h1>
            <p className="text-[#a3e635] font-extrabold tracking-wider text-xs sm:text-sm uppercase">
              PART 1 | THE FOUNDATION
            </p>
            <p className="text-[11px] sm:text-xs text-neutral-300 font-bold tracking-widest uppercase pt-1">
              BUILD YOUR BODY • BUILD YOUR MIND • BUILD YOUR LIFE
            </p>
          </div>

          <p
            className="text-zinc-300 text-xs sm:text-sm max-w-md leading-relaxed font-semibold"
            style={{ fontFamily: "Verdana, sans-serif" }}
          >
            A guided field guide for honest reflection, practical action, and lasting growth.
          </p>

          <div className="pt-5 border-t border-[#a3e635]/30 w-full space-y-2.5">
            <p className="text-[#a3e635] text-[11px] sm:text-xs font-bold tracking-widest uppercase">
              FITNESS IS THE VEHICLE. CHARACTER IS THE DESTINATION.
            </p>
            <p className="text-neutral-400 italic text-xs tracking-wider">
              BRICK BY BRICK. ■
            </p>
          </div>
        </main>

        <footer className="border-t border-[#a3e635]/40 bg-black/95 backdrop-blur sticky bottom-0 z-20 py-3.5 sm:py-4 px-4 sm:px-6 shadow-2xl">
          <div className="max-w-4xl mx-auto flex items-center justify-end">
            <button
              type="button"
              onClick={() => navigateToPage(2)}
              className="w-full sm:w-auto justify-center flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#a3e635] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#bef264] transition shadow-[0_0_20px_rgba(163,230,53,0.2)] cursor-pointer"
            >
              Start Manual <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // --- STANDARD WORKBOOK & INTRO PAGES (Pages 2 - 40) ---
  return (
    <div className="min-h-screen overflow-x-clip bg-black text-neutral-100 flex flex-col justify-between selection:bg-[#a3e635] selection:text-black">
      <div>
        {/* Top Progress Bar & Page Jumper Header */}
        <header className="border-b border-[#a3e635]/40 bg-black/95 backdrop-blur sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-bold tracking-wider sm:tracking-widest text-[#a3e635] uppercase truncate">
                {pageData.chapterTitle || "BUILT IN 3 • THE BUILDER'S MANUAL"}
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 font-medium">
                Page {currentPage} of {maxPages}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {savedStatus && (
                <span className="hidden md:flex items-center gap-1.5 text-xs text-[#a3e635] font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> Saved locally
                </span>
              )}
              <button
                type="button"
                onClick={handleGoToWebsite}
                className="flex items-center gap-1 text-[11px] sm:text-xs text-[#a3e635] hover:text-[#bef264] font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg bg-zinc-950 border border-[#a3e635]/40 transition shadow-sm cursor-pointer shrink-0"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span>Home</span>
              </button>

              <form
                onSubmit={handlePageSubmit}
                className="flex items-center gap-1 bg-zinc-950 border border-[#a3e635]/40 rounded-lg px-2 py-1 focus-within:border-[#a3e635] transition shrink-0 whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => navigateToPage(currentPage - 1)}
                  disabled={currentPage <= 1}
                  aria-label="Previous page"
                  className="p-0.5 text-neutral-400 hover:text-[#a3e635] disabled:opacity-30 disabled:hover:text-neutral-400 transition shrink-0"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <span className="text-[11px] sm:text-xs text-neutral-400">Pg</span>
                <input
                  type="number"
                  min={1}
                  max={maxPages}
                  value={pageInput}
                  onChange={(e) => setPageInput(e.target.value)}
                  onBlur={handlePageSubmit}
                  aria-label="Page number"
                  className="w-8 sm:w-9 bg-transparent text-center text-[11px] sm:text-xs font-bold text-[#a3e635] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-[11px] sm:text-xs text-neutral-400 whitespace-nowrap">
                  /{maxPages}
                </span>

                <button
                  type="button"
                  onClick={() => navigateToPage(currentPage + 1)}
                  disabled={currentPage >= maxPages}
                  aria-label="Next page"
                  className="p-0.5 text-neutral-400 hover:text-[#a3e635] disabled:opacity-30 disabled:hover:text-neutral-400 transition shrink-0"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
          <div className="w-full bg-zinc-900 h-1">
            <div
              className="bg-[#a3e635] h-1 transition-all duration-300"
              style={{ width: `${(currentPage / maxPages) * 100}%` }}
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7 sm:space-y-8 pb-28">
          <div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white uppercase">
              {pageData.title}
            </h1>
            {pageData.subtitle && (
              <p className="text-base sm:text-lg text-[#a3e635] font-bold mt-2">
                {pageData.subtitle}
              </p>
            )}
          </div>

          {/* Content Blocks (Paragraphs & Callouts) */}
          <div
            className="space-y-4 text-sm sm:text-base text-neutral-200 leading-relaxed font-semibold"
            style={{ fontFamily: "Verdana, sans-serif" }}
          >
            {pageData.contentBlocks?.map((block: any, idx: number) => {
              if (block.type === "callout") {
                return (
                  <blockquote
                    key={idx}
                    className="border-l-4 border-[#a3e635] pl-4 py-3 my-6 bg-zinc-950/80 border-t border-r border-b border-t-[#a3e635]/20 border-r-[#a3e635]/20 border-b-[#a3e635]/20 rounded-r-lg space-y-3"
                  >
                    {block.title && (
                      <span className="block text-[#a3e635] font-extrabold text-xs sm:text-sm not-italic mb-1 uppercase">
                        {block.title}
                      </span>
                    )}
                    {block.items ? (
                      <ul className="space-y-3 text-white font-bold italic">
                        {block.items.map((item: string, i: number) => {
                          if (item.includes("________________")) {
                            const [labelPart] = item.split("________________");
                            const fieldId = `commitment_line_${i}`;
                            return (
                              <li
                                key={i}
                                className="list-none flex flex-col sm:flex-row sm:items-center gap-2 not-italic"
                              >
                                <span className="text-neutral-200 font-semibold text-xs sm:text-sm">
                                  {labelPart}
                                </span>
                                <input
                                  type="text"
                                  value={answers[fieldId] || ""}
                                  onChange={(e) => handleInputChange(fieldId, e.target.value)}
                                  placeholder="Type here..."
                                  className="flex-1 bg-black border border-[#a3e635]/40 rounded-lg px-3 py-2 text-sm text-neutral-100 focus:border-[#a3e635] focus:outline-none placeholder:text-neutral-600 font-normal"
                                />
                              </li>
                            );
                          }
                          return (
                            <li key={i} className="list-disc list-inside leading-relaxed">
                              <span className="not-italic">{item}</span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <span className="block text-white font-bold italic">{block.text}</span>
                    )}
                  </blockquote>
                );
              }
              return <p key={idx}>{block.text}</p>;
            })}
          </div>

          {/* Interactive Table */}
          {pageData.interactiveTable && (
            <div className="overflow-x-auto border border-[#a3e635]/40 rounded-xl bg-zinc-950/80 shadow-[0_0_30px_rgba(163,230,53,0.03)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#a3e635]/40 bg-zinc-900/80 text-xs uppercase tracking-widest font-bold text-[#a3e635]">
                    {pageData.interactiveTable.columns.map((col: any) => (
                      <th key={col.key} className="p-3 sm:p-4">
                        {col.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pageData.interactiveTable.rows.map((row: any) => (
                    <tr key={row.id} className="border-b border-zinc-900 last:border-0 align-top">
                      {pageData.interactiveTable.columns.map((col: any) => {
                        const cellKey = `table_${row.id}_${col.key}`;
                        return (
                          <td key={col.key} className="p-2.5 sm:p-3">
                            {col.editable ? (
                              col.type === "checkbox" ? (
                                <div className="flex items-center justify-center sm:justify-start h-full">
                                  <input
                                    type="checkbox"
                                    checked={!!answers[cellKey]}
                                    onChange={(e) => handleInputChange(cellKey, e.target.checked)}
                                    className="w-4 h-4 accent-[#a3e635] bg-black border-[#a3e635]/40 rounded cursor-pointer"
                                  />
                                </div>
                              ) : (
                                <div className="flex flex-col gap-1.5">
                                  {row[col.key] && (
                                    <span className="text-xs text-neutral-400 font-semibold">
                                      {row[col.key]}
                                    </span>
                                  )}
                                  <input
                                    type="text"
                                    value={answers[cellKey] || ""}
                                    onChange={(e) => handleInputChange(cellKey, e.target.value)}
                                    placeholder="Write here..."
                                    className="w-full bg-black border border-[#a3e635]/40 rounded-lg px-3 py-2 text-sm text-neutral-100 focus:border-[#a3e635] focus:outline-none placeholder:text-neutral-600 font-normal"
                                  />
                                </div>
                              )
                            ) : (
                              <span className="text-xs sm:text-sm font-semibold text-neutral-200">
                                {row[col.key] || row.label}
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Callout placed between table and reflection */}
          {pageData.middleCallout && (
            <blockquote className="border-l-4 border-[#a3e635] pl-4 py-2 my-6 text-white font-bold italic bg-zinc-950/80 border-t border-r border-b border-t-[#a3e635]/20 border-r-[#a3e635]/20 border-b-[#a3e635]/20 rounded-r-lg">
              {pageData.middleCallout.text}
            </blockquote>
          )}

          {/* Reflection Exercise */}
          {pageData.reflectionExercise && (
            <section className="border border-[#a3e635]/40 rounded-2xl p-5 sm:p-6 md:p-8 bg-zinc-950/80 space-y-6 shadow-[0_0_30px_rgba(163,230,53,0.03)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900 pb-3">
                <span className="text-xs font-bold tracking-widest text-[#a3e635] uppercase">
                  {pageData.reflectionExercise.header}
                </span>
                <span className="text-xs font-bold tracking-wider text-neutral-400 italic uppercase">
                  A BUILDER&apos;S REFLECTION
                </span>
              </div>

              <div>
                {pageData.reflectionExercise.subHeader && (
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mt-1">
                    {pageData.reflectionExercise.subHeader}
                  </p>
                )}
                <h2 className="text-lg sm:text-xl font-bold text-white mt-1 uppercase">
                  {pageData.reflectionExercise.question}
                </h2>
              </div>

              {pageData.reflectionExercise.steps && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {pageData.reflectionExercise.steps.map((step: string, i: number) => (
                    <div key={i} className="bg-black border border-[#a3e635]/30 p-4 rounded-xl">
                      <span className="text-[#a3e635] font-black text-sm">0{i + 1}</span>
                      <p className="text-sm text-neutral-300 mt-1 font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              )}

              {pageData.reflectionExercise.example && (
                <div className="bg-black border border-[#a3e635]/30 rounded-xl p-4 text-sm text-neutral-300">
                  <strong className="block mb-1 uppercase tracking-wide text-xs text-[#a3e635]">
                    {pageData.reflectionExercise.example.label}
                  </strong>
                  {pageData.reflectionExercise.example.text}
                </div>
              )}

              <div className="space-y-6 pt-2">
                {pageData.reflectionExercise.inputFields?.map((field: any) => (
                  <div key={field.id} className="space-y-1.5">
                    <label
                      htmlFor={`reflection-${field.id}`}
                      className="block text-xs sm:text-sm font-bold text-neutral-200 uppercase tracking-wide"
                    >
                      {field.prompt}
                    </label>
                    <AutoExpandTextarea
                      id={`reflection-${field.id}`}
                      value={answers[field.id] || ""}
                      onChange={(val) => handleInputChange(field.id, val)}
                      label={field.prompt}
                      minHeightPx={120}
                      onOpenExpanded={() =>
                        setExpandedField({ id: field.id, prompt: field.prompt })
                      }
                    />
                  </div>
                ))}
              </div>

              {pageData.reflectionExercise.whyItMatters && (
                <div className="pt-4 border-t border-zinc-900 mt-6">
                  <span className="text-xs font-bold tracking-widest text-[#a3e635] uppercase block mb-1">
                    {pageData.reflectionExercise.whyItMatters.title}
                  </span>
                  <p className="text-sm text-neutral-400 italic">
                    {pageData.reflectionExercise.whyItMatters.text}
                  </p>
                </div>
              )}
            </section>
          )}

          {!pageData.reflectionExercise && !pageData.interactiveTable && (
            <div className="pt-12 pb-4 flex flex-col items-center justify-center opacity-50 hover:opacity-80 transition-opacity">
              <div className="w-14 h-14 relative">
                <Image
                  src="/logos/b3.png"
                  alt="B3 Watermark"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <p className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase mt-2">
                BUILT IN 3
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Full-Screen / Focused Editor Modal for Mobile */}
      <ExpandedEditorModal
        field={expandedField}
        value={expandedField ? answers[expandedField.id] || "" : ""}
        onChange={(val) => {
          if (expandedField) handleInputChange(expandedField.id, val);
        }}
        onClose={() => setExpandedField(null)}
      />

      {/* Sticky Bottom Navigation Footer */}
      <footer className="border-t border-[#a3e635]/40 bg-black/95 backdrop-blur sticky bottom-0 z-20 py-3.5 sm:py-4 px-4 sm:px-6 shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          {currentPage > 1 ? (
            <button
              type="button"
              onClick={() => navigateToPage(currentPage - 1)}
              className="flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-lg border border-[#a3e635]/40 hover:border-[#a3e635] text-xs font-bold uppercase tracking-wider transition bg-zinc-950 text-white cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#a3e635]" /> Previous
            </button>
          ) : (
            <div />
          )}

          {currentPage < maxPages ? (
            <button
              type="button"
              onClick={() => navigateToPage(currentPage + 1)}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 rounded-lg bg-[#a3e635] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#bef264] transition shadow-[0_0_20px_rgba(163,230,53,0.2)] cursor-pointer"
            >
              Next Page <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs uppercase tracking-wider text-[#a3e635] font-extrabold">
              End of Part 1
            </span>
          )}
        </div>
      </footer>
    </div>
  );
}