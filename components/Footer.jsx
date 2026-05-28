"use client";

import React from "react";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const countries = [
  "Thailand",
  "Vietnam",
  "Russia",
  "Malaysia",
  "Singapore",
  "Cambodia",
];

const Footer = () => {
  return (
    <footer className="w-full bg-[#f9fafb]">
      <div className="px-6 py-12 mx-5">

        <div className="grid md:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpeg"
                alt="Kethan Holidays"
                width={100}
                height={100}
                className="rounded-md"
              />
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              Explore the world with curated travel experiences. We provide
              customized international tour packages at the best prices.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-3 mt-5">
              <a className="w-10 h-10 rounded-full bg-[#1877f2] text-white flex items-center justify-center hover:scale-110 transition">
                <FaFacebookF size={14} />
              </a>

              <a className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 text-white flex items-center justify-center hover:scale-110 transition">
                <FaInstagram size={14} />
              </a>

              <a className="w-10 h-10 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:scale-110 transition">
                <FaTwitter size={14} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="hover:text-green-600">Home</a></li>
              <li><a href="#" className="hover:text-green-600">Packages</a></li>
              <li><a href="#" className="hover:text-green-600">Destinations</a></li>
              <li><a href="#" className="hover:text-green-600">Testimonials</a></li>
              <li><a href="#" className="hover:text-green-600">Contact</a></li>
            </ul>
          </div>

          {/* DESTINATIONS */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Top Destinations
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {countries.map((c) => (
                <li key={c} className="hover:text-green-600 cursor-pointer">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Contact
            </h3>

            <div className="text-sm text-gray-600 space-y-3">

              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-green-600" />
                <span>Flat 512, Sudhakar&apos;s Lake View Apartment, Meerpet, Hyderabad 500097</span>
              </div>

              <a
                href="mailto:kethanholidays@gmail.com"
                className="flex items-center gap-2 hover:text-green-600"
              >
                <FaEnvelope className="text-green-600" />
                kethanholidays@gmail.com
              </a>

              <a
                href="https://wa.me/917013503015"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-600"
              >
                <FaPhoneAlt className="text-green-600" />
                +91 70135 03015
              </a>
            </div>

            {/* WHATSAPP CTA */}
            <a
              href="https://wa.me/917013503015?text=Hi%20Kethan%20Holidays%2C%20I%20need%20details"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t mt-10 pt-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Kethan Holidays. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="#" className="hover:text-green-600">Terms</a>
            <a href="#" className="hover:text-green-600">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
