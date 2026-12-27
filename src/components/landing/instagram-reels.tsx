"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
import type { InstagramReelEntity, ReelPlacement } from "@/types/admin";

export function InstagramReelsSection({ placement = "HOMEPAGE" }: { placement?: ReelPlacement }) {
  const [sectionVisible, setSectionVisible] = useState(true);
  const [reels, setReels] = useState<InstagramReelEntity[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [failedVideoIds, setFailedVideoIds] = useState<Record<string, boolean>>({});
  const [failedEmbedIds, setFailedEmbedIds] = useState<Record<string, boolean>>({});
  const videoRefs = useRef(new Map<string, HTMLVideoElement>());

  useEffect(() => {
    let active = true;
    fetch(`/api/public-reels?placement=${placement}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { sectionVisible?: boolean; reels?: InstagramReelEntity[] } | null) => {
        if (!active || !data) return;
        setSectionVisible(data.sectionVisible !== false);
        setReels(Array.isArray(data.reels) ? data.reels : []);
      })
      .catch(() => undefined)
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, [placement]);

  useEffect(() => {
    const videos = [...videoRefs.current.values()];
    if (!videos.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.35 });
    videos.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [reels, failedVideoIds]);

  if (loaded && (!sectionVisible || reels.length === 0)) return null;

  return (
    <section id="creative-showcase" className="cx-reels-section cx-public-section bg-white border-t border-slate-100" aria-labelledby="reels-heading">
      <div className="cx-container">
        <div className="max-w-2xl">
          <span className="cx-section-pill">CREATIVE SHOWCASE</span>
          <h2 id="reels-heading" className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0d2240] tracking-tight mt-3">Creativity in motion.</h2>
          <p className="text-slate-600 text-base md:text-lg mt-3 leading-relaxed">Explore our creative content, campaigns and digital storytelling.</p>
        </div>
        <div className={`mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 ${
          reels.length >= 4
            ? "md:mx-auto md:max-w-[584px] xl:mx-0 xl:max-w-none xl:grid-cols-4"
            : "lg:mx-auto lg:max-w-[920px] lg:grid-cols-3"
        }`}>
          {reels.map((reel, index) => {
            const label = reel.title || `Cenexa Systems Reel ${index + 1}`;
            const shortcode = /^[A-Za-z0-9_-]+$/.test(reel.shortcode) ? reel.shortcode : "";
            const embedUrl = shortcode ? `https://www.instagram.com/reel/${shortcode}/embed/` : null;
            return (
              <article key={reel.id} className="cx-reel-card flex min-w-0 flex-col">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#eaf2ff]">
                  {reel.videoUrl && !failedVideoIds[reel.id] ? (
                    <video
                      ref={(node) => { if (node) videoRefs.current.set(reel.id, node); else videoRefs.current.delete(reel.id); }}
                      src={reel.videoUrl}
                      poster={reel.thumbnailUrl}
                      controls
                      autoPlay
                      muted
                      playsInline
                      loop
                      preload="metadata"
                      aria-label={label}
                      className="absolute inset-0 h-full w-full bg-slate-950 object-cover"
                      onError={() => setFailedVideoIds((current) => ({ ...current, [reel.id]: true }))}
                    />
                  ) : embedUrl && !failedEmbedIds[reel.id] ? (
                    <iframe
                      src={embedUrl}
                      title={`${label} on Instagram`}
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      onError={() => setFailedEmbedIds((current) => ({ ...current, [reel.id]: true }))}
                      className="cx-reel-instagram-embed absolute inset-0 h-full w-full border-0 bg-white"
                    />
                  ) : (
                    <a href={reel.reelUrl} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#eaf2ff] p-4 text-center text-[#1743b7]">
                      {reel.thumbnailUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={reel.thumbnailUrl} alt={label} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                      ) : null}
                      <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#175cff] shadow-sm">
                        <Instagram size={22} aria-hidden="true" />
                      </span>
                      <span className="relative z-10 inline-flex min-h-9 items-center gap-1 rounded-lg bg-white px-3 text-xs font-bold shadow-sm hover:bg-blue-50">
                        Watch on Instagram <ArrowUpRight size={13} />
                      </span>
                    </a>
                  )}
                </div>
                <div className="min-w-0 pt-2.5 px-0.5">
                  <p className="truncate text-xs font-bold text-[#0d2240] sm:text-sm" title={label}>{label}</p>
                  <a href={reel.reelUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-8 items-center gap-1 text-[11px] font-semibold text-[#175cff] hover:underline sm:text-xs">
                    View on Instagram <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
