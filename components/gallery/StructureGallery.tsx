"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { RevealStagger, RevealItem } from "@/components/ui/SectionReveal";
import type { GalleryImage } from "@/data/gallery";

const Lightbox = dynamic(() => import("@/components/gallery/Lightbox").then((m) => m.Lightbox), {
  ssr: false,
});

const spanClasses = [
  "sm:col-span-3 sm:row-span-2",
  "sm:col-span-3 sm:row-span-1",
  "sm:col-span-3 sm:row-span-1",
  "sm:col-span-3 sm:row-span-2",
];

export function StructureGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <RevealStagger className="grid gap-4 sm:grid-cols-6 sm:auto-rows-[140px]">
        {images.map((img, i) => (
          <RevealItem key={img.src} className={spanClasses[i % spanClasses.length]}>
            <motion.button
              type="button"
              onClick={() => setActiveIndex(i)}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="group relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl sm:min-h-0"
              aria-label={`Ampliar imagem: ${img.caption}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-sante-deep/0 transition-colors duration-300 group-hover:bg-sante-deep/30" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-medium text-white">{img.caption}</span>
                <Expand className="size-4 text-white" />
              </div>
            </motion.button>
          </RevealItem>
        ))}
      </RevealStagger>

      <Lightbox
        images={images}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
