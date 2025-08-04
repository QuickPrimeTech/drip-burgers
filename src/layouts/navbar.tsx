"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { DialogTitle } from "@radix-ui/react-dialog";
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Offers", href: "/offers" },
    { label: "Contact", href: "/contact" },
  ];

  const closeSheet = () => setIsOpen(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-orange-100"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 sm:py-4">
          {/* Logo - Mobile First */}
          <div>
            <Link href="/" className="flex items-center space-x-1 sm:space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="text-2xl sm:text-3xl font-black text-orange-500"
              >
                <div className="relative size-12 rounded-full overflow-hidden">
                  <Image
                    fill
                    src={
                      "https://res.cloudinary.com/quick-prime-tech/image/upload/v1754285311/logo.jpg"
                    }
                    alt="Drip Burgers Logo"
                  />
                </div>
              </motion.div>
              <span className="text-lg sm:text-2xl font-black text-gray-900">
                DRIP <span className="text-orange-500">BURGERS</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Hidden on Mobile */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className="relative text-base xl:text-lg font-semibold text-gray-700 hover:text-orange-600 transition-colors duration-300 group"
                >
                  {link.label}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"
                    whileHover={{ width: "100%" }}
                  />
                </Link>
              </div>
            ))}

            <div>
              <Link
                href="/reservation"
                className="text-base xl:text-lg font-semibold text-gray-600 hover:text-red-500 transition-colors duration-300"
              >
                Book Reservation
              </Link>
            </div>

            <div>
              <Button
                asChild
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 xl:px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Link href="/order">Order Now</Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu - Visible on Mobile/Tablet */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-lg hover:bg-orange-50 transition-colors duration-200"
                  aria-label="Open menu"
                >
                  <Menu className="h-6 w-6 text-orange-600" />
                </motion.button>
              </SheetTrigger>

              <SheetContent
                side="right"
                showCloseButton={false}
                className="px-6 w-3/4 md:w-1/2 lg:w-1/4 bg-gradient-to-br from-white to-orange-50 border-l-2 border-orange-200"
              >
                <div className="flex items-center justify-between mb-8 mt-6">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center space-x-2"
                  >
                    <div className="relative size-12 rounded-full overflow-hidden">
                      <Image
                        fill
                        src={
                          "https://res.cloudinary.com/quick-prime-tech/image/upload/v1754285311/logo.jpg"
                        }
                        alt="Drip Burgers Logo"
                      />
                    </div>
                    <DialogTitle className="text-xl font-black text-gray-900">
                      DRIP <span className="text-orange-500">BURGERS</span>
                    </DialogTitle>
                  </motion.div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={closeSheet}
                    className="p-2 rounded-lg hover:bg-orange-100 transition-colors duration-200"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5 text-gray-600" />
                  </motion.button>
                </div>

                <nav className="flex flex-col gap-4 sm:gap-6">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={closeSheet}
                        className="block text-xl font-bold text-gray-800 hover:text-orange-600 transition-colors duration-300 py-2 border-b border-orange-100 hover:border-orange-300"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                  >
                    <Link
                      href="/reservation"
                      onClick={closeSheet}
                      className="block text-xl font-bold text-red-500 hover:text-red-600 transition-colors duration-300 py-2 border-b border-orange-100 hover:border-red-200"
                    >
                      Book Reservation
                    </Link>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="mt-4 sm:mt-6"
                  >
                    <Button
                      asChild
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 text-lg rounded-full shadow-xl hover:scale-105 transition-all duration-300"
                      onClick={closeSheet}
                    >
                      <Link href="/order">Order Now 🍔</Link>
                    </Button>
                  </motion.div>

                  {/* Mobile-only social links */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className="mt-6 sm:mt-8 pt-6 border-t border-orange-200"
                  >
                    <p className="text-sm font-semibold text-gray-600 mb-4">
                      Follow the Drip
                    </p>
                    <div className="flex gap-4">
                      <Link
                        href="https://www.instagram.com/dripburgerske/"
                        rel="noopener noreferrer"
                        target="_blank"
                        className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold hover:scale-110 transition-transform duration-300"
                      >
                        <Instagram />
                      </Link>
                      <Link
                        href="https://www.facebook.com/p/Dripburgerske-100088419044098/"
                        rel="noopener noreferrer"
                        target="_blank"
                        className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold hover:scale-110 transition-transform duration-300"
                      >
                        <Facebook />
                      </Link>
                      <Link
                        href="#"
                        rel="noopener noreferrer"
                        target="_blank"
                        className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold hover:scale-110 transition-transform duration-300"
                      >
                        <FaXTwitter />
                      </Link>
                    </div>
                  </motion.div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
