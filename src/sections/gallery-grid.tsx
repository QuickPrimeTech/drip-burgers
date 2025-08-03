"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface GalleryGridProps {
  images: string[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getGridClasses = (index: number) => {
    if (index % 7 === 0) return "sm:col-span-2 sm:row-span-2";
    if (index % 5 === 0) return "sm:row-span-2";
    return "";
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl lg:text-6xl font-extrabold text-gray-900">
            <span className="text-orange-500">Drip</span> Gallery
          </h2>
          <p className="mt-3 text-lg text-gray-600 font-medium">
            Every burger is a work of art
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`relative aspect-square sm:aspect-[4/5] overflow-hidden rounded-lg sm:rounded-2xl shadow-lg transition-transform duration-300 hover:scale-105 ${getGridClasses(
                index
              )}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Gallery image ${index + 1}`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-300"
              />

              {/* Hover Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Hover Text */}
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

        {/* View Full Gallery Button */}
        <Button className="mt-12 text-center" asChild>
          <Link
            href="/gallery"
            className="inline-block px-6 py-3 text-white bg-orange-500 hover:bg-orange-600 rounded-full text-lg font-semibold transition-all"
          >
            View Full Gallery
          </Link>
        </Button>
      </div>
    </section>
  );
}
