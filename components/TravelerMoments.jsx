"use client";

import React from "react";
import Image from "next/image";

const moments = [
  {
    user: "Rahul",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    video: "https://www.youtube.com/embed/Hono-9g86L0",
    title: "Thailand Island Experience",
  },
  {
    user: "Sneha",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    video: "https://youtube.com/embed/cctl4ii6YeE?si=fhbiG_U2aCbErnu",
    title: "Vietnam Halong Bay Cruise",
  },
  {
    user: "Arjun",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    video: "https://youtube.com/embed/mlAI47IrrLA?si=Zjy3pfUCGGfKyfW9",
    title: "Russia Winter Experience",
  },
  {
    user: "Priya",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    video: "https://youtube.com/embed/pgjPepz3K14?si=BouqC8NUE9pKKoXU",
    title: "Malaysia City Lights",
  },
];

export default function TravelerMoments() {
  return (
    <div className="w-full flex flex-col items-center py-10 bg-white">

      {/* HEADER */}
      <div className="w-full max-w-[1200px] flex items-center mb-6 px-4">
        <h2 className="text-3xl font-bold text-green-900 mr-auto">
          Traveler Moments
        </h2>
      </div>

      {/* SCROLL ROW */}
      <div className="flex gap-6 w-full max-w-[1200px] overflow-x-auto px-4 pb-4">
        {moments.map((m, idx) => (
          <div
            key={idx}
            className="w-[260px] h-[420px] flex-shrink-0 relative rounded-2xl overflow-hidden shadow-md"
          >
            {/* YOUTUBE VIDEO */}
            <iframe
              src={`${m.video}?autoplay=0&mute=1&controls=1`}
              title={m.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {/* USER */}
            <div className="absolute top-3 left-3 flex items-center gap-2 z-10 bg-black/40 px-2 py-1 rounded-full">
              <div className="relative w-7 h-7 rounded-full border border-white overflow-hidden">
                <Image
                  src={m.avatar}
                  alt={m.user}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <span className="text-white text-xs font-semibold">
                {m.user}
              </span>
            </div>

            {/* TITLE */}
            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3 z-10">
              <p className="text-white text-sm font-medium">
                {m.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}