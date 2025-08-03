"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Plus } from "lucide-react";

interface Burger {
  name: string;
  tagline: string;
  image: string;
  price?: string;
}

interface SignatureBurgersCarouselProps {
  burgers: Burger[];
}

export function SignatureBurgersCarousel({
  burgers,
}: SignatureBurgersCarouselProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 mb-2 sm:mb-4">
            Signature <span className="text-orange-500">Drips</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium px-4">
            Our most legendary creations that keep people coming back
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {burgers.map((burger, index) => (
              <CarouselItem
                key={index}
                className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="py-0 pb-3 overflow-hidden border-2 border-orange-100">
                  <div className="relative aspect-square bg-gradient-to-br from-primary/20 to-secondary/20">
                    <Image
                      fill
                      src={burger.image || "/placeholder.svg"}
                      alt={burger.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4 sm:p-6 bg-gradient-to-br from-white to-orange-50">
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2">
                      {burger.name}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 font-medium mb-4 leading-relaxed">
                      {burger.tagline}
                    </p>
                    {burger.price && (
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <span className="text-xl sm:text-2xl font-black text-orange-600">
                          {burger.price}
                        </span>
                        <Button>
                          Add to Cart <Plus />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
