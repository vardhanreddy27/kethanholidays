"use client";

import React from "react";
import {
  Building2,
  CalendarDays,
  FerrisWheel,
  MapPinned,
  Moon,
  Plane,
  Sparkles,
  Trees,
} from "lucide-react";

const days = [
  {
    day: "Day 1",
    title: "Arrival, Marina Bay & Gardens",
    icon: Plane,
    items: [
      "Reach Changi Airport",
      "Hotel check-in and fresh up",
      "Evening visit to Merlion Park",
      "Walk around Marina Bay Sands",
      "Explore Gardens by the Bay",
      "Watch the Supertree light show at 7:45 PM or 8:45 PM",
      "Dinner and overnight stay at hotel",
    ],
  },
  {
    day: "Day 2",
    title: "Sentosa Island & Universal Studios",
    icon: FerrisWheel,
    items: [
      "Day tour to Sentosa Island",
      "Cable car ride",
      "Universal Studios Singapore",
      "Relax at Siloso Beach and Palawan Beach",
      "Night show: Wings of Time",
    ],
  },
  {
    day: "Day 3",
    title: "City Tour, Shopping & Night Safari",
    icon: MapPinned,
    items: [
      "Singapore city tour",
      "Visit Little India",
      "Explore Chinatown",
      "Shopping at Orchard Road",
      "Night Safari Singapore",
    ],
  },
  {
    day: "Day 4",
    title: "Jewel Changi & Departure",
    icon: Building2,
    items: [
      "Visit Jewel Changi",
      "Departure to India",
      "Flight to India",
    ],
  },
];

const bestMonths = ["February to April", "July to September"];

export default function SingaporeItinerary() {
  return (
    <section className="w-full bg-white py-14 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-9">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 mb-3">
              <Sparkles className="w-4 h-4" />
              Singapore tour itinerary
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-950">
              Singapore 3 Nights / 4 Days
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl">
              Marina Bay, Sentosa Island, Universal Studios, Night Safari and Jewel Changi in one compact holiday plan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:min-w-[380px]">
            {bestMonths.map((month) => (
              <div
                key={month}
                className="rounded-lg border border-green-100 bg-green-50 px-4 py-3"
              >
                <div className="flex items-center gap-2 text-green-900 font-semibold text-sm">
                  <CalendarDays className="w-4 h-4" />
                  Best time
                </div>
                <p className="text-gray-700 text-sm mt-1">{month}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {days.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.day}
                className="rounded-lg border border-gray-200 bg-gray-50 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm font-bold text-orange-600">
                      {item.day}
                    </p>
                    <h3 className="text-lg font-bold text-gray-950 leading-snug mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <ul className="space-y-2">
                  {item.items.map((activity) => (
                    <li
                      key={activity}
                      className="flex gap-2 text-sm text-gray-700 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-green-600 shrink-0"></span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-6 rounded-lg bg-[#111827] text-white p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold">Singapore highlights included</h3>
              <p className="text-sm text-gray-300">
                Gardens by the Bay, Sentosa, Universal Studios, Orchard Road and Night Safari.
              </p>
            </div>
          </div>
          <a
            href="https://wa.me/917013503015?text=Hi%20Kethan%20Holidays%2C%20I%20need%20details%20for%20Singapore%203N%2F4D%20tour"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold hover:bg-green-700 transition"
          >
            <Moon className="w-4 h-4" />
            Get Singapore Details
          </a>
        </div>
      </div>
    </section>
  );
}
