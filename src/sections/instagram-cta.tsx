"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Instagram, Camera } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface InstagramCTAProps {
  handle: string;
  instagramPosts: {
    id: number;
    image: string;
    caption: string;
  }[];
}

export function InstagramCTA({ handle, instagramPosts }: InstagramCTAProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 mb-2 sm:mb-4">
            Follow Us on <span className="text-red-500">Instagram</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 font-medium mb-6 sm:mb-8 px-4">
            Join the drip community and share your burger moments
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 sm:mb-12">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              asChild
            >
              <Link
                rel="noopener noreferrer"
                target="_blank"
                href={"https://www.instagram.com/dripburgerske/"}
              >
                <Instagram size={20} />
                Follow {handle}
              </Link>
            </Button>

            <div className="flex items-center text-gray-600 font-medium text-sm sm:text-base text-center">
              <Camera className="mr-2 flex-shrink-0" size={18} />
              <span>
                Tag us with{" "}
                <span className="font-bold text-orange-600">
                  #DripBurgerske
                </span>{" "}
                to get featured!
              </span>
            </div>
          </div>
        </div>

        {/* Instagram Posts Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 sm:-ml-4">
            {instagramPosts.map((post) => (
              <CarouselItem
                key={post.id}
                className="pl-2 sm:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/6"
              >
                <Card className="py-0 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-orange-100 bg-white">
                  <div className="aspect-9/16 relative">
                    <Image
                      fill
                      src={post.image || "/placeholder.svg"}
                      alt={post.caption}
                      className="w-full h-full object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="border-orange-200 hover:bg-orange-50 -left-4 sm:-left-12" />
          <CarouselNext className="border-orange-200 hover:bg-orange-50 -right-4 sm:-right-12" />
        </Carousel>

        {/* Call to action */}
        <div className="text-center mt-8 sm:mt-12">
          <p className="text-base sm:text-lg text-gray-600 font-medium mb-6 sm:mb-8 px-4">
            Share your drip moments and become part of our burger family! 🍔✨
          </p>

          <div className="p-4 sm:p-6 bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mb-2">
              Get Featured!
            </h3>
            <p className="text-sm sm:text-base text-gray-700 font-medium mb-4 px-2">
              Post your Drip Burgers experience with{" "}
              <span className="font-bold text-orange-600">#DripBurgers</span>{" "}
              and
              <span className="font-bold text-red-600"> @dripburgers</span> for
              a chance to be featured on our page!
            </p>
            <div className="flex justify-center gap-2 text-xl sm:text-2xl">
              🍔 📸 ❤️ 🔥
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
