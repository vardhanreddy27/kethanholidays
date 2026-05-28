"use client";

import React from "react";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="w-full bg-gray-50 py-16 font-sans">
      
      {/* HEADER */}
      <div className="max-w-7xl mx-auto text-center mb-14 px-4">
        <h2 className="text-4xl font-bold text-gray-900 mb-3">
          Contact Kethan Holidays
        </h2>
        <div className="w-16 h-1 bg-green-600 mx-auto mb-5 rounded-full"></div>
        <p className="text-gray-600 max-w-xl mx-auto">
          Plan your dream trip with us. Get the best deals, customized packages,
          and instant support.
        </p>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-xl bg-white">
        
        {/* LEFT SIDE */}
        <div className="bg-[#111827] text-white p-10 flex flex-col justify-between">
          
          {/* CONTACT CARDS */}
          <div className="space-y-8">
            
            {/* ADDRESS */}
            <div className="flex items-start gap-4 group">
              <div className="p-3 rounded-xl bg-white/10 group-hover:bg-green-600 transition">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 uppercase tracking-wider">
                  Office
                </h4>
                <p className="text-sm mt-1 text-gray-200">
                  Flat 512, Sudhakar&apos;s Lake View Apartment <br />
                  Meerpet, Hyderabad, Telangana 500097
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-4 group">
              <div className="p-3 rounded-xl bg-white/10 group-hover:bg-green-600 transition">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 uppercase tracking-wider">
                  Email
                </h4>
                <a
                  href="mailto:kethanholidays@gmail.com"
                  className="text-sm mt-1 text-gray-200 hover:text-green-400"
                >
                  kethanholidays@gmail.com
                </a>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-4 group">
              <div className="p-3 rounded-xl bg-white/10 group-hover:bg-green-600 transition">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm text-gray-400 uppercase tracking-wider">
                  Call / WhatsApp
                </h4>
                <a
                  href="https://wa.me/917013503015"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm mt-1 text-gray-200 hover:text-green-400"
                >
                  +91 70135 03015
                </a>
              </div>
            </div>
          </div>

          {/* CTA BOX */}
          <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">
              Need a Travel Plan?
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Chat with us instantly on WhatsApp for best deals.
            </p>

            <a
              href="https://wa.me/917013503015?text=Hi%20Kethan%20Holidays%2C%20I%20need%20travel%20details"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full text-sm font-semibold transition"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* RIGHT SIDE MAP */}
        <div className="h-[400px] md:h-full">
          <iframe
            src="https://www.google.com/maps?q=Flat%20512%20Sudhakar%27s%20Lake%20View%20Apartment%20Meerpet%20Hyderabad%20500097&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            title="Kethan Holidays Location"
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
