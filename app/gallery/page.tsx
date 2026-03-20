"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Navbar } from "../../components/Navbar";
import { SectionTitle } from "../../components/SectionTitle";

const galleryImages = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1516968179101-6ac5a1d1b39f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=1200&q=80",
];

export default function GalleryPage() {
  const [selected, setSelected] = useState<string | null>(null);

  const activeImage = useMemo(() => selected && galleryImages.find((img) => img === selected), [selected]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6">
        <SectionTitle title="Gallery" subtitle="Browse event atmosphere and highlight moments." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((src) => (
            <button
              key={src}
              onClick={() => setSelected(src)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-200 dark:bg-black shadow-md dark:shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.8)]"
            >
              <div className="relative h-48 w-full">
                <Image src={src} alt="Gallery" fill className="object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            </button>
          ))}
        </div>
      </main>

      {activeImage ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setSelected(null)}>
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-indigo-500 ring-2 ring-indigo-500/60" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-96 w-full">
              <Image src={activeImage} alt="Expanded view" fill className="object-contain" />
            </div>
            <button
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 rounded-full bg-black/80 px-3 py-1 text-sm font-semibold text-white backdrop-blur hover:bg-black"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
