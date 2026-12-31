"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ChevronDown,
  CreditCard,
  FileText,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Minimize2,
  RotateCw,
  UserPlus,
  X,
} from "lucide-react";
import type { Dictionary } from "@/lib/site";

type CardDict = Dictionary["businessCard"];

const CARD_PDF_URL = "/assets/aistudio/Digital_Infrastructure__Systems___Networks_1602e9cc.pdf";
const CARD_FRONT_PNG = "/assets/business-card/front.png";
const CARD_BACK_PNG = "/assets/business-card/back.png";
const CARD_COMBINED_PNG = "/assets/business-card/combined.png";

const MOTION_EASE = [0.16, 1, 0.3, 1] as const;

function triggerDownload(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function FlipCardSurface({
  dict,
  isFlipped,
  reducedMotion,
  onFlip,
  perspective = 1100,
  radiusClass = "rounded-lg",
  large = false,
}: {
  dict: CardDict;
  isFlipped: boolean;
  reducedMotion: boolean;
  onFlip: () => void;
  perspective?: number;
  radiusClass?: string;
  large?: boolean;
}) {
  const handleCardClick = (target?: EventTarget | null) => {
    if (target instanceof Element && target.closest("a")) return;
    onFlip();
  };

  const handleCardKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof Element && e.target.closest("a")) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onFlip();
    }
  };

  return (
    <div style={{ perspective }}>
      <motion.div
        dir="ltr"
        role="button"
        tabIndex={0}
        onClick={(e) => handleCardClick(e.target)}
        onKeyDown={handleCardKeyDown}
        aria-label={`${dict.title} — ${isFlipped ? dict.back : dict.front}. ${dict.flip}`}
        aria-pressed={isFlipped}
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
        className={`relative aspect-[9/5] w-full cursor-pointer ${radiusClass} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]`}
      >
        {/* FRONT SIDE — exact original PDF artwork */}
        <div
          aria-hidden={isFlipped}
          style={{
            backfaceVisibility: "hidden",
            opacity: reducedMotion ? (isFlipped ? 0 : 1) : 1,
          }}
          className={`absolute inset-0 overflow-hidden ${radiusClass} border border-[#c6a15b]/45 bg-[#031427] ${
            large ? "shadow-[0_18px_40px_-14px_rgba(3,20,39,0.55)]" : "shadow-inner"
          } ${isFlipped ? "pointer-events-none" : "pointer-events-auto"}`}
        >
          <img
            src={CARD_FRONT_PNG}
            alt={dict.frontAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover select-none"
            draggable={false}
          />
        </div>

        {/* BACK SIDE — exact original PDF artwork with clickable LinkedIn, Portfolio & Email hotspots */}
        <div
          aria-hidden={!isFlipped}
          style={{
            backfaceVisibility: "hidden",
            transform: reducedMotion ? undefined : "rotateY(180deg)",
            opacity: reducedMotion ? (isFlipped ? 1 : 0) : 1,
          }}
          className={`absolute inset-0 overflow-hidden ${radiusClass} border border-[#c6a15b]/45 bg-[#031427] ${
            large ? "shadow-[0_18px_40px_-14px_rgba(3,20,39,0.55)]" : "shadow-inner"
          } ${isFlipped ? "pointer-events-auto" : "pointer-events-none"}`}
        >
          <img
            src={CARD_BACK_PNG}
            alt={dict.backAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover select-none"
            draggable={false}
          />

          {/* Aligned transparent clickable hotspots over the Back side's original contact rows */}
          <a
            href={dict.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isFlipped ? 0 : -1}
            aria-label={`LinkedIn: ${dict.linkedinDisplay}`}
            title={`LinkedIn: ${dict.linkedinDisplay}`}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="absolute top-[47.5%] left-[8%] h-[10%] w-[32%] rounded-sm transition-colors hover:bg-[#d1ae68]/15 hover:ring-1 hover:ring-[#d1ae68]/65 focus-visible:bg-[#d1ae68]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0b254]"
          />

          <a
            href={dict.website}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isFlipped ? 0 : -1}
            aria-label={dict.websiteDisplay}
            title={dict.websiteDisplay}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="absolute top-[59.5%] left-[8%] h-[9.5%] w-[32.5%] rounded-sm transition-colors hover:bg-[#d1ae68]/15 hover:ring-1 hover:ring-[#d1ae68]/65 focus-visible:bg-[#d1ae68]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0b254]"
          />

          <a
            href={`mailto:${dict.email}`}
            tabIndex={isFlipped ? 0 : -1}
            aria-label={dict.email}
            title={dict.email}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            className="absolute top-[70%] left-[8%] h-[10.5%] w-[45%] rounded-sm transition-colors hover:bg-[#d1ae68]/15 hover:ring-1 hover:ring-[#d1ae68]/65 focus-visible:bg-[#d1ae68]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e0b254]"
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function DigitalBusinessCard({ dict }: { dict: CardDict }) {
  // Always start collapsed on a fresh visit (both desktop and mobile); never auto-open on navigation
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showPngMenu, setShowPngMenu] = useState(false);
  const [backToTopVisible, setBackToTopVisible] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const closePreviewBtnRef = useRef<HTMLButtonElement>(null);

  // Subtle 3D tilt for pointer hover on the normal floating card
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 190, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 190, damping: 24 });

  const handleTiltMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || isExpanded) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 8);
    rawRotateX.set(-py * 8);
  };

  const handleTiltLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  // Keep ScrollEnhancements threshold (scrollY > 480) clear of the Back-to-Top button
  useEffect(() => {
    const onScroll = () => {
      setBackToTopVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Expanded preview overlay: lock background scroll, bind Escape, and manage focus cleanly
  useEffect(() => {
    if (!isExpanded) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closePreviewBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExpanded(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [isExpanded]);

  const handleMinimize = () => {
    setShowPngMenu(false);
    setIsExpanded(false);
    setIsOpen(false);
  };

  const handleRestore = () => {
    setIsOpen(true);
  };

  const handleOpenExpanded = () => {
    setShowPngMenu(false);
    setIsExpanded(true);
  };

  const handleCloseExpanded = () => {
    setIsExpanded(false);
  };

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
    triggerDownload(url, "Badre_Ben_Rabbar.vcf");
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadPdf = () => {
    triggerDownload(CARD_PDF_URL, "Badre_Ben_Rabbar_Business_Card.pdf");
  };

  const handleDownloadFrontPng = () => {
    triggerDownload(CARD_FRONT_PNG, "Badre_Ben_Rabbar_Card_Front.png");
    setShowPngMenu(false);
  };

  const handleDownloadBackPng = () => {
    triggerDownload(CARD_BACK_PNG, "Badre_Ben_Rabbar_Card_Back.png");
    setShowPngMenu(false);
  };

  const handleDownloadCombinedPng = () => {
    triggerDownload(CARD_COMBINED_PNG, "Badre_Ben_Rabbar_Card_Front_Back.png");
    setShowPngMenu(false);
  };

  const circularButton = (
    <motion.button
      key="minimized-circle"
      type="button"
      data-card-restore="true"
      onClick={handleRestore}
      aria-label={dict.title}
      title={dict.title}
      aria-expanded={false}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.78, y: 8 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.76 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { duration: 0.24, ease: MOTION_EASE }
      }
      whileHover={reducedMotion ? undefined : { scale: 1.07 }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      className="group relative grid h-11 w-11 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-gold)]"
    >
      {/* Soft ambient gold halo — gentle glow without distracting jump */}
      <motion.span
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : { opacity: [0.22, 0.6, 0.22], scale: [0.95, 1.18, 0.95] }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute -inset-1 rounded-full bg-[#e0b254]/30 blur-md"
      />
      {/* Subtle breathing circular navy-and-gold surface */}
      <motion.span
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                scale: [1, 1.045, 1],
                boxShadow: [
                  "0 10px 28px -6px rgba(3,20,39,0.65), 0 0 8px 0 rgba(224,178,84,0.22)",
                  "0 12px 32px -6px rgba(3,20,39,0.75), 0 0 18px 2px rgba(224,178,84,0.48)",
                  "0 10px 28px -6px rgba(3,20,39,0.65), 0 0 8px 0 rgba(224,178,84,0.22)",
                ],
              }
        }
        transition={
          reducedMotion
            ? undefined
            : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-[#e0b254]/80 bg-[#031427] text-[#e0b254] shadow-[0_10px_28px_-6px_rgba(3,20,39,0.65)] transition-colors group-hover:border-[#e0b254] group-hover:bg-[#071f3b]"
      >
        <CreditCard className="h-4 w-4" aria-hidden="true" />
      </motion.span>
    </motion.button>
  );

  const expandedFloatingCard = (
    <motion.div
      key="expanded-card"
      data-card-expanded="true"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 10 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.86, y: 10 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: MOTION_EASE }}
      onPointerMove={handleTiltMove}
      onPointerLeave={handleTiltLeave}
      style={{ perspective: 1000 }}
      className="w-[min(264px,calc(100vw-2rem))] origin-bottom sm:w-[244px] lg:w-[264px]"
    >
      {/* Ambient float on inner wrapper so parent AnimatePresence exit is cleanly finite */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -2.5, 0] }}
        transition={
          reducedMotion
            ? undefined
            : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
        style={
          reducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="rounded-xl border border-[var(--accent-gold)]/45 bg-[var(--bg-card)]/95 p-2 shadow-[0_16px_40px_-12px_rgba(3,20,39,0.45)] backdrop-blur-md transition-[border-color,box-shadow] duration-200 hover:border-[var(--accent-gold)] hover:shadow-[0_18px_44px_-12px_rgba(198,161,91,0.3)]"
      >
        {/* Slim utility bar: current side + Flip + Maximize + X minimize */}
        <div className="mb-1.5 flex items-center justify-between gap-1.5 px-0.5">
          <span className="font-mono-tech truncate text-[10px] font-semibold tracking-wider text-[var(--accent-gold)]">
            {isFlipped ? dict.back : dict.front}
          </span>
          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => setIsFlipped((v) => !v)}
              aria-label={dict.flip}
              title={dict.flip}
              className="inline-flex h-6 items-center gap-1 rounded-md px-1.5 text-[10px] font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
            >
              <RotateCw className="h-3 w-3" aria-hidden="true" />
              <span>{dict.flip}</span>
            </button>
            <button
              type="button"
              data-card-expand="true"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenExpanded();
              }}
              aria-label={dict.expand}
              title={dict.expand}
              aria-haspopup="dialog"
              aria-expanded={isExpanded}
              className="grid h-6 w-6 place-items-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-card-minimize="true"
              onClick={handleMinimize}
              aria-label={dict.minimize}
              title={dict.minimize}
              className="grid h-6 w-6 place-items-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main interactive 90x50mm (9:5) 3D Flip Card — click card directly to flip Front <-> Back */}
        <FlipCardSurface
          dict={dict}
          isFlipped={isFlipped}
          reducedMotion={reducedMotion}
          onFlip={() => setIsFlipped((v) => !v)}
          perspective={1100}
          radiusClass="rounded-lg"
        />

        {/* Compact PNG export options drawer */}
        <AnimatePresence initial={false}>
          {showPngMenu && (
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: MOTION_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-2 grid grid-cols-1 gap-1 border-t border-[var(--border-subtle)] pt-2">
                <button
                  type="button"
                  onClick={handleDownloadFrontPng}
                  className="flex min-h-[28px] w-full items-center gap-1.5 rounded-md px-2 py-1 text-start text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                >
                  <ImageIcon className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="truncate">{dict.downloadFrontPng}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBackPng}
                  className="flex min-h-[28px] w-full items-center gap-1.5 rounded-md px-2 py-1 text-start text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                >
                  <ImageIcon className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="truncate">{dict.downloadBackPng}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadCombinedPng}
                  className="flex min-h-[28px] w-full items-center gap-1.5 rounded-md px-2 py-1 text-start text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                >
                  <Layers className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="truncate">{dict.downloadCombinedPng}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet single-row download strip: Print-ready PDF · vCard · PNG options */}
        <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-[var(--border-subtle)] pt-2 text-[11px] font-semibold">
          <button
            type="button"
            onClick={handleDownloadPdf}
            title={dict.downloadPdf}
            aria-label={dict.downloadPdf}
            className="inline-flex min-h-[28px] items-center gap-1 rounded-md px-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
          >
            <FileText className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadVcf}
            title={dict.downloadVcf}
            aria-label={dict.downloadVcf}
            className="inline-flex min-h-[28px] items-center gap-1 rounded-md px-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
          >
            <UserPlus className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>.vcf</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPngMenu((v) => !v)}
            aria-expanded={showPngMenu}
            className={`inline-flex min-h-[28px] items-center gap-1 rounded-md px-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)] ${
              showPngMenu
                ? "bg-[var(--bg-secondary)] text-[var(--accent-gold)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)]"
            }`}
          >
            <ImageIcon className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <span>PNG</span>
            <ChevronDown
              className={`h-3 w-3 shrink-0 transition-transform duration-150 ${
                showPngMenu ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <>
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
        <AnimatePresence mode="wait">
          {isOpen ? expandedFloatingCard : circularButton}
        </AnimatePresence>
      </motion.aside>

      {/* Spacious Centered Expanded Preview Overlay — preserves 90x50mm (9:5) artwork & full flip/download controls */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            data-card-overlay="true"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            onClick={handleCloseExpanded}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060f1e]/80 p-3 backdrop-blur-md sm:p-6 print:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-preview-title"
          >
            <motion.div
              data-card-overlay-panel="true"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--accent-gold)]/40 bg-[var(--bg-card)] p-4 text-[var(--text-primary)] shadow-2xl sm:p-7"
            >
              {/* Clean overlay header: title, current side, Flip & Minimize-preview */}
              <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="min-w-0">
                  <h2
                    id="card-preview-title"
                    className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg"
                  >
                    {dict.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent-gold)]">
                    {isFlipped ? dict.back : dict.front} · {dict.dimensions}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    data-card-overlay-flip="true"
                    onClick={() => setIsFlipped((v) => !v)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                  >
                    <RotateCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{dict.flip}</span>
                  </button>
                  <button
                    ref={closePreviewBtnRef}
                    type="button"
                    data-card-collapse="true"
                    onClick={handleCloseExpanded}
                    aria-label={dict.minimize}
                    title={dict.minimize}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-gold)]"
                  >
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Spacious 9:5 (90x50mm) Business Card stage */}
              <div className="my-5">
                <FlipCardSurface
                  dict={dict}
                  isFlipped={isFlipped}
                  reducedMotion={reducedMotion}
                  onFlip={() => setIsFlipped((v) => !v)}
                  perspective={1400}
                  radiusClass="rounded-xl"
                  large
                />
              </div>

              {/* Full download controls cleanly organized below card */}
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
