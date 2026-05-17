"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// 1. Data Array containing all customer details
const testimonialsData = [
  {
    id: 1,
    tabLabel: "Akash's Thailand Trip",
    title: "Akash's Fun Escape to Thailand",
    tags: ["#thailand", "#pattaya", "#beach", "#nightlife"],
    description:
      "Akash explored the vibrant streets of Bangkok and the beaches of Pattaya. From Coral Island adventures to Alcazar shows, every moment was exciting and unforgettable.",
    userName: "Akash Gupta",
    userLocation: "Mumbai, 2 weeks ago",
    rating: 5,
    dest: "Trip to Thailand",
    images: [
      "/tailand.jpeg",
      "/tailandcar.jpeg",
    ],
  },
  {
    id: 2,
    tabLabel: "Sneha's Vietnam Journey",
    title: "Sneha’s Scenic Vietnam Experience",
    tags: ["#vietnam", "#halongbay", "#nature", "#cruise"],
    description:
      "Sneha enjoyed the breathtaking Halong Bay cruise, Hanoi’s vibrant culture, and peaceful landscapes of Sapa. A perfect mix of nature and culture.",
    userName: "Sneha Reddy",
    userLocation: "Hyderabad, 3 weeks ago",
    rating: 5,
    dest: "Trip to Vietnam",
    images: [
      "https://vietnampackagetour.in/wp-content/uploads/2024/09/family-trip.jpg",
      "https://scontent.fvga2-3.fna.fbcdn.net/v/t39.30808-6/682691533_10167146609987646_9185604545673609815_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=e06c5d&_nc_ohc=LC9n1LRjDFEQ7kNvwHbAsNY&_nc_oc=Adomj4wOxS8r970cwi5HHNTebpM-E1AY0-dZLzLM0LTC-MM0MA4FKhmywXNFO_dHNBZyriAbh-1vNqn1II6r8KwT&_nc_zt=23&_nc_ht=scontent.fvga2-3.fna&_nc_gid=wrXIFJZDmHmn8dXdKhZreQ&_nc_ss=7b2a8&oh=00_Af3R3d3yaNnevgNVq46tVwAyh2ZTHx-BzVnPz8OsHQyMsQ&oe=69F8BC75",
    ],
  },
  {
    id: 3,
    tabLabel: "Arjun's Russia Tour",
    title: "Arjun’s Grand Russia Exploration",
    tags: ["#russia", "#moscow", "#snow", "#europe"],
    description:
      "Arjun experienced the beauty of Moscow and St. Petersburg. From Red Square to snowy landscapes, it was a magical winter journey.",
    userName: "Arjun Kumar",
    userLocation: "Bangalore, 1 week ago",
    rating: 4,
    dest: "Trip to Russia",
    images: [
      "/russia.jpeg",
      "/russiaboat.jpeg",
    ],
  },
  {
    id: 4,
    tabLabel: "Priya's Malaysia Holiday",
    title: "Priya’s Malaysia City & Island Trip",
    tags: ["#malaysia", "#kualalumpur", "#langkawi"],
    description:
      "Priya explored Kuala Lumpur’s skyline and relaxed in Langkawi’s islands. A perfect mix of city life and beach vibes.",
    userName: "Priya Sharma",
    userLocation: "Delhi, 10 days ago",
    rating: 5,
    dest: "Trip to Malaysia",
    images: [
      "https://instagram.fvga2-1.fna.fbcdn.net/v/t51.82787-15/649007725_18567009652011371_7540039843821385588_n.jpg?stp=dst-jpegr_e35_p1080x1080_tt6&_nc_cat=103&ig_cache_key=Mzg0ODM4OTc4Mzc4MjExNTU3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=9lQuuCQtL3kQ7kNvwET8kxY&_nc_oc=AdokuvXvxs9jYmDsnrZON5N0lI2RRjZKGt2rps6hZztDDxHUY1wwUmwY66DS4y8nt9Q00BUh8llqfhzjzRaJW5qW&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.fvga2-1.fna&_nc_gid=VjK9_ma3NFfeXwMROJRv-g&_nc_ss=7a22e&oh=00_Af0NwTqKvaFBYPT0A97-6AzAyTmzuXTP5EjvPnR-gghKxA&oe=69F8AFED",
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07",
    ],
  },
  {
    id: 5,
    tabLabel: "Kiran's Singapore Trip",
    title: "Kiran’s Singapore Family Vacation",
    tags: ["#singapore", "#sentosa", "#family", "#city"],
    description:
      "Kiran and family enjoyed Universal Studios, Sentosa Island, and Singapore’s clean modern vibe. Perfect for a family getaway.",
    userName: "Kiran Patel",
    userLocation: "Ahmedabad, 5 days ago",
    rating: 5,
    dest: "Trip to Singapore",
    images: [
      "https://www.travelescape.in/wp-content/uploads/2018/08/Singapore.jpg",
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
    ],
  },
  
];

export default function TestimonialSection() {
  const [activeTab, setActiveTab] = useState(testimonialsData[2]); // Default to Parthiv

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* --- Header --- */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Happy Travelers
          </h2>
          <p className="text-gray-600 text-lg">
            Real travelers. Real stories. Real opinions to help you make the right choice.
          </p>
        </div>

        {/* --- Navigation Pills --- */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {testimonialsData.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item)}
              className={`px-6 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 ${
                activeTab.id === item.id
                  ? "bg-[#53a896] text-white border-[#53a896] shadow-lg"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        {/* --- Main Card --- */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2"
          >
            {/* Left Side: Images */}
            <div className="relative h-[300px] lg:h-[500px] flex p-4 gap-2 bg-gray-50">
              <div className="relative flex-1 rounded-2xl overflow-hidden shadow-inner">
                <Image 
                  src={activeTab.images[0]} 
                  fill
                  className="object-cover" 
                  alt="Travel view 1"
                  unoptimized
                />
              </div>
              <div className="relative flex-1 rounded-2xl overflow-hidden shadow-inner">
                <Image 
                  src={activeTab.images[1]} 
                  fill
                  className="object-cover" 
                  alt="Travel view 2"
                  unoptimized
                />
              </div>
              {/* Back Arrow Button */}
              <button className="absolute left-8 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-md flex items-center justify-center shadow-md hover:bg-white transition-colors">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>

            {/* Right Side: Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold text-[#2b8a8a] mb-4">
                  {activeTab.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {activeTab.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-500 text-xs font-semibold rounded uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {activeTab.description}
                </p>
              </div>

              {/* Bottom Profile & CTA */}
              <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-400 to-teal-400 border-2 border-white shadow-md flex items-center justify-center text-white font-bold">
                    {activeTab.userName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-base">{activeTab.userName}</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-tighter">{activeTab.userLocation}</p>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400 text-lg">
                      {"★".repeat(activeTab.rating)}{"☆".repeat(5 - activeTab.rating)}
                    </div>
                    <span className="text-xs font-bold text-gray-800 italic">{activeTab.dest}</span>
                  </div>
                  <button className="w-full sm:w-auto bg-[#e96a52] hover:bg-[#d55a45] text-white font-extrabold py-3.5 px-8 rounded-xl transition-all hover:shadow-lg active:scale-95">
                    Get Quotes For This Package
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}