"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { homepageContent } from "@/data/homepage-content";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
}

export function HeroSection({
  title,
  subtitle,
  image,
  ctaText,
}: HeroSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = homepageContent.hero.heroImages;

  // Auto-rotate images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center px-4 py-8">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 mb-4 lg:mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 mb-6 lg:mb-8 font-medium px-4 lg:px-0">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-red-600 text-white font-bold text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              >
                {ctaText}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white font-bold text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto bg-transparent"
              >
                Book Reservation
              </Button>
            </div>
          </div>

          {/* Image Carousel */}
          <div className="flex-1 flex justify-center order-1 lg:order-2 w-full relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 xl:w-[500px] xl:h-[500px]">
              {heroImages.map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt={`Hero ${index + 1}`}
                  fill
                  className={`object-contain transition-opacity duration-700 absolute inset-0 ${
                    index === currentImageIndex
                      ? "opacity-100 z-10"
                      : "opacity-0 z-0"
                  }`}
                  priority={index === 0}
                />
              ))}

              {/* Indicators */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? "bg-orange-500 scale-125"
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Show image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
