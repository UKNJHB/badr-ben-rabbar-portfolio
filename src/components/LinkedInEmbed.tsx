"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import { linkedinEmbedUrl, linkedinPostUrl } from "@/lib/data";

/**
 * LinkedIn <iframe> embeds can fail to load outside linkedin.com depending on
 * privacy settings. We attempt the embed, and if it hasn't signalled a load
 * within a grace period we swap in a thumbnail + outbound link fallback.
 */
export default function LinkedInEmbed({
  urn,
  title,
  viewLabel,
  fallbackTitle,
  fallbackText,
}: {
  urn: string;
  title: string;
  viewLabel: string;
  fallbackTitle: string;
  fallbackText: string;
}) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timer.current = setTimeout(() => setState((s) => (s === "loaded" ? s : "failed")), 6000);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const postUrl = linkedinPostUrl(urn);

  return (
    <div className="space-y-3">
      {state !== "failed" ? (
        <div className="relative">
          {state === "loading" && (
            <div className="glass grid h-[280px] w-full animate-pulse place-items-center rounded-2xl text-sm text-secondary">
              <LinkedinIcon className="h-6 w-6 text-[var(--accent-primary)]" />
            </div>
          )}
          <iframe
            src={linkedinEmbedUrl(urn)}
            title={`LinkedIn post — ${title}`}
            height="480"
            loading="lazy"
            onLoad={() => {
              if (timer.current) clearTimeout(timer.current);
              setState("loaded");
            }}
            className={`w-full rounded-2xl border border-[var(--border-card)] bg-white ${state === "loading" ? "absolute inset-0 opacity-0" : ""}`}
            allowFullScreen
          />
        </div>
      ) : (
        <div className="glass flex flex-col items-center gap-3 rounded-2xl p-8 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl" style={{ background: "var(--gradient-accent)" }}>
            <LinkedinIcon className="h-7 w-7 text-white" />
          </span>
          <p className="font-heading text-base font-semibold">{fallbackTitle}</p>
          <p className="text-secondary max-w-sm text-sm">{fallbackText}</p>
        </div>
      )}

      <a
        href={postUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline"
      >
        {viewLabel}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      </a>
    </div>
  );
}
