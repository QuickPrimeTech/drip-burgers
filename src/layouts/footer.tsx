"use client";

import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

export function Footer() {
  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/dripburgerske/",
      label: "Instagram",
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/p/Dripburgerske-100088419044098/",
      label: "Facebook",
    },
    { icon: FaXTwitter, href: "#", label: "Twitter" },
  ];

  const quickLinks = [
    { name: "Menu", href: "#menu" },
    { name: "Locations", href: "#locations" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
    { name: "Careers", href: "#careers" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-black text-orange-500 mb-4">
              DRIP BURGERS
            </h3>
            <p className="text-gray-300 font-medium leading-relaxed mb-6 text-sm sm:text-base">
              Where every bite is a flavor explosion. Join the drip revolution
              and taste the difference.
            </p>
            <div className="flex justify-center sm:justify-start space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="bg-orange-500 hover:bg-orange-600 p-3 rounded-full transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-orange-400 font-medium transition-colors duration-300 text-sm sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
              Contact Info
            </h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-center sm:justify-start">
                <MapPin
                  className="text-orange-500 mr-3 flex-shrink-0"
                  size={18}
                />
                <span className="text-gray-300 font-medium text-sm sm:text-base">
                  Multiple Locations Across Nairobi
                </span>
              </div>
              <div className="flex items-center justify-center sm:justify-start">
                <Phone
                  className="text-orange-500 mr-3 flex-shrink-0"
                  size={18}
                />
                <span className="text-gray-300 font-medium text-sm sm:text-base">
                  See Locations for Numbers
                </span>
              </div>
              <div className="flex items-center justify-center sm:justify-start">
                <Clock
                  className="text-orange-500 mr-3 flex-shrink-0"
                  size={18}
                />
                <span className="text-gray-300 font-medium text-sm sm:text-base">
                  Mon-Sun: 11AM - 11PM
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">
              Stay in the Loop
            </h4>
            <p className="text-gray-300 font-medium mb-4 text-sm sm:text-base">
              Get the latest drip updates and exclusive offers!
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-full sm:rounded-r-none rounded-r-full bg-gray-800 border border-gray-700 focus:outline-none focus:border-orange-500 text-white text-sm sm:text-base"
              />
              <button className="bg-orange-500 hover:bg-orange-600 px-4 sm:px-6 py-2 rounded-r-full sm:rounded-l-none rounded-l-full font-bold transition-colors duration-300 text-sm sm:text-base">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center">
          <p className="text-gray-400 font-medium text-sm sm:text-base">
            © 2024 Drip Burgers. All rights reserved. Made with ❤️ and lots of
            sauce.
          </p>
        </div>
      </div>
    </footer>
  );
}
