"use client";

import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { CarSilhouette } from "@/components/ui/decor";
import type { GalleryItem } from "@/data/gallery";

export function GalleryTile({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl text-left shadow-lg shadow-ink-950/10"
      aria-label={`View ${item.title} before and after`}
    >
      <div className="absolute inset-0 grid grid-cols-2">
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(135deg, #4b5568, #1a2038)" }}
        >
          <CarSilhouette className="w-[140%] max-w-none scale-90 opacity-40 grayscale" />
          <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/80">
            Before
          </span>
        </div>
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${item.hueFrom}, ${item.hueTo})` }}
        >
          <CarSilhouette className="w-[140%] max-w-none scale-90 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]" />
          <span className="absolute right-3 top-3 rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            After
          </span>
        </div>
      </div>
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/50" />
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/0 to-black/0 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="flex w-full items-center justify-between text-white">
          <div>
            <p className="font-display text-sm font-semibold">{item.title}</p>
            <p className="text-xs text-white/70">{item.category}</p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
            <Expand className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
