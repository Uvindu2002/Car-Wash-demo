"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { GalleryTile } from "@/components/gallery/gallery-tile";
import { Lightbox } from "@/components/gallery/lightbox";
import type { GalleryItem } from "@/data/gallery";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 3) * 0.08}>
            <GalleryTile item={item} onOpen={() => setActiveIndex(i)} />
          </Reveal>
        ))}
      </div>
      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
