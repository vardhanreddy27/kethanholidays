"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Packages", href: "/packages" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="mx-8 px-4 flex items-center justify-between">

        {/* LEFT LOGO */}
        <div className="flex items-center">
          <Image
            src={`/logo.jpeg`}
            alt="Logo"
            width={120}
            height={40}
            className="object-contain"
          />
        </div>

        {/* CENTER MENU (Desktop) */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-700 font-medium hover:text-orange-500 transition duration-300"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* RIGHT SIDE (Phone + Mobile Menu) */}
        <div className="flex items-center gap-4">
          
       <a
  href="tel:+917013503015"
  className="hidden md:block bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition"
>
  Call Now
</a>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4">
          
          {/* PHONE NUMBER (Mobile) */}
          <a
            href="tel:9866531011"
            className="block font-semibold text-gray-700"
          >
            📞 9866531011
          </a>

          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-gray-700 font-medium hover:text-orange-500"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}