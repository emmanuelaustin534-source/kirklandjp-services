"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { VideoModal } from "@/components/media/VideoModal";
import type { MediaId } from "@/data/media";
import { cn } from "@/lib/utils";

interface PlayCardProps {
  /** Poster photo shown on the card. */
  posterId: MediaId;
  /** Video slot opened in the lightbox. */
  videoId: MediaId;
  title: string;
  className?: string;
}

/** A photo card with a play button that opens a video in the lightbox (sound and controls). */
export function PlayCard({ posterId, videoId, title, className }: PlayCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        data-cursor="Play"
        aria-label={`Play video: ${title}`}
        aria-haspopup="dialog"
        className={cn("group relative block w-full overflow-hidden rounded-2xl border border-line text-left", className)}
      >
        <MediaSlot id={posterId} overlay="card" className="absolute inset-0" sizes="(min-width: 1024px) 60vw, 100vw" />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-300/70 bg-ink/50 text-gold-300 backdrop-blur-sm transition duration-500 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-ink">
            <Play className="ml-1 h-8 w-8" aria-hidden="true" fill="currentColor" />
          </span>
        </span>
      </button>
      <VideoModal open={open} onClose={() => setOpen(false)} mediaId={videoId} title={title} />
    </>
  );
}
