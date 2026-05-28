"use client";

import React, { useState } from "react";
import Image from "next/image";

const countryDeals = [
  "Top Deals",
  "Thailand",
  "Vietnam",
  "Russia",
  "Malaysia",
  "Singapore",
];

const deals = [
  {
    title: "Bangkok & Pattaya Getaway with Flights",
    subtitle: "Bangkok & Pattaya Tour Package",
    duration: "5 days",
    rating: 4.9,
    reviews: 320,
    oldPrice: 42000,
    price: 37999,
    country: "Thailand",
    image: "https://travelstop.in/wp-content/uploads/2022/10/02-5.jpg",
    discount: "10% OFF",
  },
  {
    title: "Vietnam Highlights with Halong Bay Cruise",
    subtitle: "Hanoi, Halong Bay & Sapa Tour",
    duration: "6 days",
    rating: 4.8,
    reviews: 410,
    oldPrice: 49999,
    price: 42999,
    country: "Vietnam",
    image: "https://www.halongjunkcruise.com/wp-content/uploads/2024/05/charm-of-halong-bay.jpg",
    discount: "15% OFF",
  },
  {
    title: "Moscow & St. Petersburg Group Tour",
    subtitle: "Russia Premium Experience",
    duration: "7 days",
    rating: 4.7,
    reviews: 190,
    oldPrice: 57999,
    price: 49999,
    country: "Russia",
    image: "https://www.asiaodysseytravel.com/images/asia-tours/russia-tours/moscow-cruise-700-1.jpg",
    discount: "20% OFF",
  },
  {
    title: "Malaysia Kuala Lumpur + Langkawi Combo",
    subtitle: "Malaysia Holiday Package",
    duration: "6 days",
    rating: 4.8,
    reviews: 260,
    oldPrice: 42999,
    price: 37999,
    country: "Malaysia",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE5Rm_iiGf4Avn0bAOkUB3voFLIwMj9qf7TA&s",
    discount: "12% OFF",
  },
  {
    title: "Singapore & Sentosa Island Fun Pack",
    subtitle: "3 Nights / 4 Days Singapore Package",
    duration: "4 days",
    rating: 4.9,
    reviews: 520,
    oldPrice: 44999,
    price: 39999,
    country: "Singapore",
    image: "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/12/5b/38/f9.jpg",
    discount: "10% OFF",
  },
];

export default function CountryDeals() {
  const [activeTab, setActiveTab] = useState("Top Deals");

  const filteredDeals =
    activeTab === "Top Deals"
      ? deals
      : deals.filter((d) => d.country === activeTab);

  return (
    <div className="w-full flex flex-col items-center py-10">
      
      {/* TABS */}
      <div className="flex flex-wrap gap-3 mb-8 w-full max-w-[1200px]">
        {countryDeals.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full border text-sm font-medium transition ${
              activeTab === tab
                ? "bg-black text-white border-black"
                : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}

        <button className="ml-auto px-6 py-2 rounded-full bg-green-100 text-green-800 font-semibold text-sm hover:bg-green-200">
          View All Deals
        </button>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-[1200px]">
{filteredDeals.slice(0, 4).map((deal, idx) => (          <div
            key={idx}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* IMAGE */}
            <div className="relative w-full h-[180px]">
              <Image
                src={deal.image}
                alt={deal.title}
                fill
                className="object-cover"
                unoptimized
              />
              <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                {deal.discount}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-4">
              <h3 className="font-semibold text-[15px] leading-snug">
                {deal.title}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                {deal.subtitle}
              </p>

              <p className="text-sm mt-2 text-gray-600">
                {deal.duration} • ⭐ {deal.rating} ({deal.reviews})
              </p>

              <p className="text-sm mt-2 text-gray-400 line-through">
                ₹{deal.oldPrice}
              </p>

              <p className="text-lg font-bold text-green-900">
                ₹{deal.price}{" "}
                <span className="text-sm text-gray-500 font-normal">
                  per person
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
