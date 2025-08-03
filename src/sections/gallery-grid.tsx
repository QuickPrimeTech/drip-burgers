"use client";

import Image from "next/image";
import { useState } from "react";

interface GalleryGridProps {
  images: string[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 mb-2 sm:mb-4">
            <span className="text-orange-500">Drip</span> Gallery
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium px-4">
            Every burger is a work of art
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg sm:rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105 ${
                index % 7 === 0
                  ? "sm:col-span-2 sm:row-span-2"
                  : index % 5 === 0
                  ? "sm:row-span-2"
                  : ""
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Image
                fill
                src={image || "/placeholder.svg"}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />

              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />

              <div
                className={`absolute bottom-2 sm:bottom-4 left-2 sm:left-4 text-white transition-all duration-300 ${
                  hoveredIndex === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <p className="font-bold text-sm sm:text-lg">
                  Drip Moment #{index + 1}
                </p>
                <p className="text-xs sm:text-sm opacity-90">
                  Pure burger perfection
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
