"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Compass, Map, Image as ImageIcon, Mail } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/", icon: Compass },
    { name: "Packages", href: "/packages", icon: Map },
    { name: "Gallery", href: "/gallery", icon: ImageIcon },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <nav className="w-full bg-white shadow-md relative z-40">
      <div className="mx-2 sm:mx-8 px-4 flex items-center justify-between h-20">

        {/* LEFT LOGO */}
        <div className="flex items-center h-full">
          <Link href="/" className="relative block w-36 md:w-44 h-19 md:h-20">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>
        </div>

        {/* CENTER MENU (Desktop) */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-700 font-medium hover:text-orange-500 transition duration-300 text-base"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* RIGHT SIDE (Phone + Mobile Menu Button) */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+917013503015"
            className="hidden md:flex bg-orange-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-600 transition items-center gap-2"
          >
            <Phone size={16} />
            Call Now
          </a>

          {/* MOBILE MENU TRIGGER */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(true)}
              className="p-2.5 rounded-xl bg-gray-50 border border-gray-150 text-gray-700 hover:bg-gray-100 transition active:scale-95"
              aria-label="Open Menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </div>

      {/* PREMIUM FULL SCREEN MOBILE OVERLAY MENU */}
      <div
        className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col transition-all duration-500 ease-in-out md:hidden ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      >
        {/* HEADER BAR INSIDE MENU */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
          <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              width={110}
              height={36}
              className="object-contain rounded-lg brightness-110 contrast-115"
            />
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:rotate-90 active:scale-90"
            aria-label="Close Menu"
          >
            <X size={26} />
          </button>
        </div>

        {/* LARGE LINKS CONTAINER */}
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 py-10 overflow-y-auto">
          <div className="flex flex-col gap-8">
            {navItems.map((item, index) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`group flex items-center justify-between text-4xl sm:text-5xl font-black uppercase tracking-wider text-white hover:text-orange-500 transition-all duration-300 transform ${isOpen ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
                    }`}
                  style={{ transitionDelay: `${index * 75}ms` }}
                >
                  <span className="flex items-center gap-4">
                    <span className="text-orange-500 group-hover:scale-110 transition duration-300">
                      <IconComp size={36} />
                    </span>
                    {item.name}
                  </span>
                  <span className="text-white/20 group-hover:text-orange-500 transform group-hover:translate-x-2 transition duration-300 text-2xl font-light">
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CALL-TO-ACTION & SOCIALS */}
        <div className="p-8 flex flex-col gap-6 border-t border-white/10 bg-white/5">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1.5 font-medium">
                Let&apos;s plan your holiday
              </p>
              <a
                href="tel:+917013503015"
                className="text-2xl font-black text-orange-400 hover:text-white transition duration-300 flex items-center gap-2"
              >
                📞 +91 7013503015
              </a>
            </div>
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1.5 font-medium">
                Support & Inquiries
              </p>
              <a
                href="tel:9866531011"
                className="text-lg font-bold text-white hover:text-orange-400 transition duration-300 flex items-center gap-2"
              >
                📞 9866531011
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-xs pt-4 border-t border-white/5">
            <div>
              © {new Date().getFullYear()} Kethan Holidays. All Rights Reserved.
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}