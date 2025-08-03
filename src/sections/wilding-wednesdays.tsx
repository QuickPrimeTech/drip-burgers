"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, ShoppingBag, Truck } from "lucide-react";
import Link from "next/link";

export function WildingWednesdays() {
  const locations = [
    {
      name: "Karen Branch",
      address: "Hass Petrol Station",
      phone: "0750000200",
      hasDelivery: true,
    },
    {
      name: "Lavington Branch",
      address: "Lavington Corner Mall",
      phone: "0752000100",
      hasDelivery: false,
    },
    {
      name: "Kilimani Branch",
      address: "Westfield Hub",
      phone: "0751000020",
      hasDelivery: true,
    },
    {
      name: "Mombasa Rd Branch",
      address: "Thermoteq Centre",
      phone: "0750000100",
      hasDelivery: true,
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-destructive via-primary to-destructive relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl">🍔</div>
        <div className="absolute top-20 right-20 text-4xl">🔥</div>
        <div className="absolute bottom-20 left-20 text-5xl">🍗</div>
        <div className="absolute bottom-10 right-10 text-3xl">💥</div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-primary-foreground mb-4 sm:mb-6 text-balance"
            animate={{
              textShadow: [
                "0 0 20px rgba(255,255,255,0.5)",
                "0 0 30px rgba(255,255,255,0.8)",
                "0 0 20px rgba(255,255,255,0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            WILDING <span className="text-orange-300">WEDNESDAYS</span>
          </motion.h2>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-orange-400 text-destructive font-black text-2xl sm:text-3xl lg:text-4xl px-6 sm:px-8 py-3 sm:py-4 rounded-full inline-block mb-4 sm:mb-6 shadow-2xl"
          >
            50% OFF BURGERS & WINGS!
          </motion.div>

          <p className="text-lg sm:text-xl lg:text-2xl text-primary-foreground/90 font-bold max-w-3xl mx-auto px-4 text-balance">
            Every Wednesday, we go absolutely WILD with our prices! Get your
            favorite burgers and wings at half the price. It&apos;s madness, but
            the good kind! 🤪
          </p>
        </div>

        {/* Offer Details */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 mb-8 sm:mb-12 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-primary-foreground mb-4">
                What&apos;s Included:
              </h3>
              <ul className="space-y-2 sm:space-y-3 text-primary-foreground/90 font-semibold text-base sm:text-lg">
                <li className="flex items-center">
                  <span className="text-orange-400 mr-3 text-xl">🍔</span>
                  All Signature Burgers - 50% OFF
                </li>
                <li className="flex items-center">
                  <span className="text-orange-400 mr-3 text-xl">🍗</span>
                  Crispy Wings (All Flavors) - 50% OFF
                </li>
                <li className="flex items-center">
                  <span className="text-orange-400 mr-3 text-xl">⏰</span>
                  Valid All Day Wednesday
                </li>
                <li className="flex items-center">
                  <span className="text-orange-400 mr-3 text-xl">🛵</span>
                  Available for Dine-in & Delivery
                </li>
              </ul>
            </div>

            <div className="text-center">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="text-8xl sm:text-9xl mb-4"
              >
                🎉
              </motion.div>
              <Button
                size="lg"
                className="font-black text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              >
                Order Now & Save Big!
              </Button>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-primary-foreground text-center mb-8 sm:mb-12 text-balance">
            Visit Any of Our <span className="text-orange-300">Locations</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {locations.map((location, index) => (
              <div key={index}>
                <Card className="backdrop-blur-sm h-full shadow-2xl border-0 hover:scale-105 transition-all duration-300">
                  <CardContent className="p-4 sm:p-6">
                    <h4 className="text-lg sm:text-xl font-black text-card-foreground mb-3">
                      {location.name}
                    </h4>

                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-start">
                        <MapPin
                          className="text-primary mr-2 mt-1 flex-shrink-0"
                          size={16}
                        />
                        <span className="text-muted-foreground font-medium text-sm sm:text-base">
                          {location.address}
                        </span>
                      </div>

                      <div className="flex items-center">
                        <Phone
                          className="text-primary mr-2 flex-shrink-0"
                          size={16}
                        />
                        <a
                          href={`tel:${location.phone}`}
                          className="text-muted-foreground font-bold hover:text-primary transition-colors text-sm sm:text-base"
                        >
                          {location.phone}
                        </a>
                      </div>

                      {location.hasDelivery && (
                        <div className="flex items-center">
                          <Truck
                            className="text-destructive mr-2 flex-shrink-0"
                            size={16}
                          />
                          <span className="text-destructive font-bold text-sm sm:text-base">
                            Delivery Available
                          </span>
                        </div>
                      )}
                    </div>

                    <Button
                      size="sm"
                      className="w-full mt-4 font-bold rounded-full"
                      asChild
                    >
                      <Link href={`tel:${location.phone}`}>Call & Order</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 sm:mt-12">
          <div className="bg-black/20 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/20">
            <h4 className="text-2xl sm:text-3xl font-black text-primary-foreground mb-4">
              Don&apos;t Miss Out!
            </h4>
            <p className="text-primary-foreground/90 font-semibold text-base sm:text-lg mb-6 text-balance">
              Wilding Wednesdays happen every week, but the deals are so good
              they won&apos;t last long each day!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-destructive hover:from-primary/90 hover:to-destructive/90 text-primary-foreground font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              >
                <ShoppingBag />
                Order for Delivery
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto bg-transparent"
              >
                <MapPin />
                Find Nearest Location
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
