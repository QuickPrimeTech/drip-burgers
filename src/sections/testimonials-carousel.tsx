"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

interface Testimonial {
  name: string;
  photo: string;
  quote: string;
  rating: number;
}

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function TestimonialsCarousel({
  testimonials,
}: TestimonialsCarouselProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-orange-500 to-red-600">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-2 sm:mb-4">
            What People Are Saying
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-orange-100 font-medium px-4">
            Real reviews from real drip lovers
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 sm:-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem
                key={index}
                className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <Card className="h-full bg-white/95 backdrop-blur-sm shadow-2xl border-0">
                  <CardContent className="p-4 sm:p-6 lg:p-8">
                    <div className="relative flex items-center mb-4 sm:mb-6">
                      <Avatar className="h-12 w-12">
                        <AvatarImage
                          src={testimonial.photo}
                          alt={testimonial.name}
                        />
                        <AvatarFallback>
                          {getInitials(testimonial.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="ml-3 sm:ml-4">
                        <h4 className="font-bold text-gray-900 text-base sm:text-lg">
                          {testimonial.name}
                        </h4>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 sm:w-4 sm:h-4 ${
                                testimonial.rating > i && "fill-orange-400"
                              } text-orange-400`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <blockquote className="text-gray-700 font-medium text-base sm:text-lg leading-relaxed italic">
                      &quot;{testimonial.quote}&quot;
                    </blockquote>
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
