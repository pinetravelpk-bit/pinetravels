"use client";

// A short explainer video for a page, service, city or job. The videos live in
// public/videos/<id>.mp4 with a poster in public/videos/posters/<id>.jpg, and
// data/explainerVideos.json holds each one's name and description.
import videos from "@/data/explainerVideos.json";
import JsonLd from "@/components/JsonLd";
import { canonicalUrl } from "@/data/business";
import { useTranslation } from "@/i18n/LanguageContext";

type VideoInfo = { name: string; description: string; duration?: number };
const VIDEOS = videos as Record<string, VideoInfo>;
const UPLOAD_DATE = "2026-12-30";

export function hasExplainerVideo(id: string) {
  return Boolean(VIDEOS[id]);
}

export default function ExplainerVideo({ id, compact = false }: { id: string; compact?: boolean }) {
  const { t } = useTranslation();
  const info = VIDEOS[id];
  if (!info) return null;
  const src = `/videos/${id}.mp4`;
  const poster = `/videos/posters/${id}.jpg`;

  const player = (
    <video
      controls
      preload="none"
      playsInline
      poster={poster}
      title={info.name}
      className="aspect-video w-full bg-navy"
    >
      <source src={src} type="video/mp4" />
    </video>
  );

  // Inside a job card: just the player, no heading or schema.
  if (compact) {
    return <div className="overflow-hidden rounded-lg ring-1 ring-gray-200">{player}</div>;
  }

  return (
    <section className="container-px mx-auto max-w-4xl py-10 lg:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: info.name,
          description: info.description,
          thumbnailUrl: canonicalUrl(poster),
          contentUrl: canonicalUrl(src),
          uploadDate: UPLOAD_DATE,
          duration: `PT${Math.round(info.duration ?? 20)}S`,
        }}
      />
      <h2 className="mb-5 text-center text-xl font-extrabold text-navy sm:text-2xl">{t("video.title")}</h2>
      <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-200">{player}</div>
    </section>
  );
}
