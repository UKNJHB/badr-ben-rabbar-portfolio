"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  CreditCard,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  Mail,
  Maximize2,
  Minimize2,
  RotateCw,
  UserPlus,
  X,
} from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import type { Dictionary } from "@/lib/site";

type CardDict = Dictionary["businessCard"];

const CARD_PDF_URL = "/assets/aistudio/Digital_Infrastructure__Systems___Networks_1602e9cc.pdf";
const CARD_FRONT_PNG = "/assets/business-card/front.png";
const CARD_BACK_PNG = "/assets/business-card/back.png";
const CARD_COMBINED_PNG = "/assets/business-card/combined.png";

const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

function triggerBlobOrFileDownload(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function DigitalBusinessCard({ dict }: { dict: CardDict }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);

  // Restrained 3D tilt for desktop/tablet floating card
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 190, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 190, damping: 24 });

  const handleTiltMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 10);
    rawRotateX.set(-py * 10);
  };

  const handleTiltLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  // Match ScrollEnhancements threshold (scrollY > 480) so we never collide with Back-to-Top
  useEffect(() => {
    const onScroll = () => {
      setBackToTopVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Accessible modal focus management, Escape key, and body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeModalBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  if (isDismissed) return null;

  const handleDownloadVcf = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:Badre Ben Rabbar",
      "N:Ben Rabbar;Badre;;;",
      "TITLE:Digital Infrastructure (Systems & Networks)",
      "EMAIL;TYPE=INTERNET:badre.benrabbar@gmail.com",
      "URL:https://badrsec.vercel.app/",
      "URL;TYPE=LinkedIn:https://www.linkedin.com/in/badre-ben-rabbar-21b1a8284/",
      "ADR;TYPE=WORK:;;;;;;Morocco",
      "NOTE:Cybersecurity · AI-assisted Security · Automation",
      "END:VCARD",
    ].join("\r\n");
    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    triggerBlobOrFileDownload(url, "Badre_Ben_Rabbar.vcf");
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadFrontPng = () => {
    triggerBlobOrFileDownload(CARD_FRONT_PNG, "Badre_Ben_Rabbar_Card_Front.png");
  };

  const handleDownloadBackPng = () => {
    triggerBlobOrFileDownload(CARD_BACK_PNG, "Badre_Ben_Rabbar_Card_Back.png");
  };

  const handleDownloadCombinedPng = () => {
    triggerBlobOrFileDownload(CARD_COMBINED_PNG, "Badre_Ben_Rabbar_Card_Front_Back.png");
  };

  const handleDownloadPdf = () => {
    triggerBlobOrFileDownload(CARD_PDF_URL, "Badre_Ben_Rabbar_Business_Card.pdf");
  };

  const openModalToSide = (flipped: boolean) => {
    setIsFlipped(flipped);
    setIsOpen(true);
  };

  return (
    <>
      {/* Floating entry point — lifts smoothly above Back-to-Top when scrolled */}
      <motion.aside
        aria-label={dict.title}
        animate={{ y: backToTopVisible ? -58 : 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.28, ease: MOTION_EASE }
        }
        className="fixed end-4 bottom-5 z-40 sm:end-6 sm:bottom-6 print:hidden"
      >
        {/* Mobile (< 640px): Compact icon trigger so main content is never obscured */}
        <div className="sm:hidden">
          <button
            type="button"
            onClick={() => openModalToSide(false)}
            aria-label={dict.title}
            title={dict.title}
            className="flex h-11 items-center gap-2 rounded-xl border border-[var(--accent-gold)]/55 bg-[#031427] px-3.5 text-xs font-semibold text-[#f8fafc] shadow-[0_10px_28px_-8px_rgba(3,20,39,0.65)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
          >
            <CreditCard className="h-4 w-4 text-[#e0b254]" aria-hidden="true" />
            <span>{dict.tooltip}</span>
          </button>
        </div>

        {/* Tablet & Desktop (>= 640px): Discreet floating miniature physical business card */}
        <div className="hidden sm:block">
          <AnimatePresence mode="wait">
            {!isMinimized ? (
              <motion.div
                key="floating-card"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }}
                animate={
                  reducedMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: [0, -3, 0],
                        scale: 1,
                      }
                }
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }}
                transition={{
                  y: reducedMotion
                    ? undefined
                    : { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.25, ease: MOTION_EASE },
                  scale: { duration: 0.25, ease: MOTION_EASE },
                }}
                onPointerMove={handleTiltMove}
                onPointerLeave={handleTiltLeave}
                style={{ perspective: 900 }}
                className="group relative w-[216px] lg:w-[248px]"
              >
                <motion.div
                  style={
                    reducedMotion
                      ? undefined
                      : { rotateX, rotateY, transformStyle: "preserve-3d" }
                  }
                  className="rounded-xl border border-[var(--accent-gold)]/45 bg-[var(--bg-card)]/95 p-2 shadow-[0_14px_38px_-12px_rgba(3,20,39,0.42)] backdrop-blur-md transition-[border-color,box-shadow] duration-200 hover:border-[var(--accent-gold)] hover:shadow-[0_18px_42px_-12px_rgba(198,161,91,0.32)]"
                >
                  {/* Top utility bar with Minimize and Dismiss */}
                  <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
                    <span className="font-mono-tech truncate text-[10px] font-semibold tracking-wider text-[var(--accent-gold)]">
                      {dict.tooltip} · {dict.dimensions}
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setIsMinimized(true)}
                        aria-label={dict.minimize}
                        title={dict.minimize}
                        className="grid h-6 w-6 place-items-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                      >
                        <Minimize2 className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsDismissed(true)}
                        aria-label={dict.close}
                        title={dict.close}
                        className="grid h-6 w-6 place-items-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-rose-500/15 hover:text-rose-500 focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Exact 90x50mm (9:5) physical card preview surface */}
                  <button
                    type="button"
                    onClick={() => openModalToSide(false)}
                    aria-label={dict.expand}
                    dir="ltr"
                    className="relative block aspect-[9/5] w-full overflow-hidden rounded-lg border border-[#c6a15b]/40 bg-[#031427] shadow-inner transition-transform duration-200 group-hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
                  >
                    <img
                      src={CARD_FRONT_PNG}
                      alt={dict.frontAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>

                  {/* Quiet single-row action strip */}
                  <div className="mt-2 flex items-center justify-between gap-2 px-0.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={handleDownloadVcf}
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                    >
                      <UserPlus className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden="true" />
                      <span>.vcf</span>
                    </button>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openModalToSide(true)}
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                      >
                        <RotateCw className="h-3 w-3" aria-hidden="true" />
                        <span>{dict.back}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openModalToSide(false)}
                        className="inline-flex items-center gap-1 text-[var(--accent-gold)] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                      >
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        <span>{dict.expand}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              /* Minimized compact button */
              <motion.button
                key="minimized-pill"
                type="button"
                onClick={() => setIsMinimized(false)}
                aria-label={dict.title}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="flex h-11 items-center gap-2 rounded-xl border border-[var(--accent-gold)]/55 bg-[#031427] px-3.5 text-xs font-semibold text-[#f8fafc] shadow-lg transition-colors hover:border-[#e0b254] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
              >
                <CreditCard className="h-4 w-4 text-[#e0b254]" aria-hidden="true" />
                <span>{dict.tooltip}</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>

      {/* Expanded Interactive 3D Business Card Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060f1e]/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-modal-title"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: reducedMotion ? 0 : 0.25, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 text-[var(--text-primary)] shadow-2xl sm:p-7"
            >
              {/* Modal header */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div className="min-w-0">
                  <h2 id="card-modal-title" className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {dict.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent-gold)]">
                    {isFlipped ? dict.back : dict.front} · {dict.dimensions}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFlipped((v) => !v)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                  >
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.flip}</span>
                  </button>
                  <button
                    ref={closeModalBtnRef}
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={dict.close}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* 3D Flip Stage (exact 90x50mm = 9:5 physical proportions, LTR-locked artwork) */}
              <div className="my-5" style={{ perspective: 1400 }}>
                <motion.div
                  dir="ltr"
                  role="button"
                  tabIndex={0}
                  onClick={() => setIsFlipped((v) => !v)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsFlipped((v) => !v);
                    }
                  }}
                  aria-label={dict.flip}
                  animate={
                    reducedMotion
                      ? undefined
                      : { rotateY: isFlipped ? 180 : 0 }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.65, ease: MOTION_EASE }
                  }
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative aspect-[9/5] w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-gold)]"
                >
                  {/* FRONT SIDE — exact PDF artwork */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      opacity: reducedMotion ? (isFlipped ? 0 : 1) : 1,
                    }}
                    className="absolute inset-0 overflow-hidden rounded-xl border border-[#c6a15b]/50 bg-[#031427] shadow-[0_18px_40px_-14px_rgba(3,20,39,0.55)]"
                  >
                    <img
                      src={CARD_FRONT_PNG}
                      alt={dict.frontAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover select-none"
                      draggable={false}
                    />
                  </div>

                  {/* BACK SIDE — exact PDF artwork with untouched scannable QR code */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: reducedMotion ? undefined : "rotateY(180deg)",
                      opacity: reducedMotion ? (isFlipped ? 1 : 0) : 1,
                    }}
                    className="absolute inset-0 overflow-hidden rounded-xl border border-[#c6a15b]/50 bg-[#031427] shadow-[0_18px_40px_-14px_rgba(3,20,39,0.55)]"
                  >
                    <img
                      src={CARD_BACK_PNG}
                      alt={dict.backAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover select-none"
                      draggable={false}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Direct interactive contact actions matching the card back */}
              <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-[var(--border-subtle)] py-3 text-xs">
                <a
                  href={`mailto:${dict.email}`}
                  dir="ltr"
                  className="inline-flex max-w-full items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="truncate">{dict.email}</span>
                </a>
                <a
                  href={dict.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex max-w-full items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="truncate">{dict.websiteDisplay}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                </a>
                <a
                  href={dict.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex max-w-full items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-gold)]"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" />
                  <span className="truncate">{dict.linkedinDisplay}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
                </a>
              </div>

              {/* Real working exports: Print-ready PDF, Front PNG, Back PNG, Combined PNG, and vCard */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="btn-primary w-full text-xs"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{dict.downloadPdf}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadVcf}
                  className="btn-secondary w-full text-xs"
                >
                  <UserPlus className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{dict.downloadVcf}</span>
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={handleDownloadFrontPng}
                  className="btn-secondary w-full px-3 text-xs"
                >
                  <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{dict.downloadFrontPng}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBackPng}
                  className="btn-secondary w-full px-3 text-xs"
                >
                  <ImageIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{dict.downloadBackPng}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCombinedPng}
                  className="btn-secondary w-full px-3 text-xs"
                >
                  <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{dict.downloadCombinedPng}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
