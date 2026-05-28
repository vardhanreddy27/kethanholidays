"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const destinations = [
  {
    name: "Thailand",
    image: "https://static.cordonbleu.edu/Files/MediaFile/78975.jpg",
    rating: 4.9,
    badge: { text: "Flights Included", icon: "\ud83d\udeec", color: "bg-black text-white" },
    duration: "4N/5D",
    durationColor: "#FF5C1A",
    itinerary: ["2D Pattaya", "3D Bangkok"],
    price: 38999,
    oldPrice: 43999,
    save: 5000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Vietnam",
    image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/bltb8ed1b59a96e7505/67ae4c9ba40f668e9fb32bca/pexels-hoa-le-dinh-1615807371-28448335-HEADER_MOBILE.jpg?fit=crop&disable=upscale&auto=webp&quality=60&crop=smart",
    rating: 4.8,
    badge: { text: "Best Seller", icon: "\ud83c\udf3a", color: "bg-[#F59E42] text-white" },
    duration: "5N/6D",
    durationColor: "#FF5C1A",
    itinerary: ["2D Hanoi", "2D Halong Bay", "2D Sapa"],
    price: 42999,
    oldPrice: 49999,
    save: 7000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Russia",
    image: "https://www.adventuresoverland.com/_next/image?url=https%3A%2F%2Fadventuresoverland.in-maa-1.linodeobjects.com%2Fuploads%2FImage_2_2bbceff88e.jpg&w=2048&q=75",
    rating: 4.7,
    badge: { text: "Group Tour", icon: "\ud83d\udc65", color: "bg-[#4F46E5] text-white" },
    duration: "6N/7D",
    durationColor: "#FF5C1A",
    itinerary: ["3D Moscow", "3D St. Petersburg", "+1"],
    price: 49999,
    oldPrice: 57999,
    save: 8000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Malaysia",
    image: "https://travelbizmonitor.com/wp-content/uploads/2022/03/malaysia-digital-economy.jpg",
    rating: 4.8,
    badge: null,
    duration: "5N/6D",
    durationColor: "#FF5C1A",
    itinerary: ["2D Kuala Lumpur", "2D Langkawi", "+2"],
    price: 37999,
    oldPrice: 42999,
    save: 5000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Singapore",
    image: "https://saishishirtours.in/wp-content/uploads/2022/12/singapore.webp",
    rating: 4.8,
    badge: null,
    duration: "3N/4D",
    durationColor: "#FF5C1A",
    itinerary: ["Marina Bay", "Sentosa", "Night Safari"],
    price: 39999,
    oldPrice: 44999,
    save: 5000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Cambodia",
    image: "https://www.geoex.com/_next/image?url=https%3A%2F%2Fkxn3vdktxmez55pl.public.blob.vercel-storage.com%2FHero-AngkorWat-Cambodia-GettyImages-865119770-MatthewDigati-14.jpg&w=2048&q=85",
    rating: 4.8,
    badge: null,
    duration: "5N/6D",
    durationColor: "#FF5C1A",
    itinerary: ["2D Siem Reap", "2D Phnom Penh", "+2"],
    price: 38999,
    oldPrice: 43999,
    save: 5000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Kazakhstan",
    image: "https://c.ndtvimg.com/2025-01/np37v4g_nm_295x200_31_January_25.jpg",
    rating: 4.7,
    badge: null,
    duration: "6N/7D",
    durationColor: "#FF5C1A",
    itinerary: ["3D Almaty", "3D Nur-Sultan", "+1"],
    price: 46999,
    oldPrice: 52999,
    save: 6000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Uzbekistan",
    image: "https://www.destinations4india.com/common/media/pkg_5fec72d950888.jpg",
    rating: 4.6,
    badge: null,
    duration: "5N/6D",
    durationColor: "#FF5C1A",
    itinerary: ["2D Tashkent", "2D Samarkand", "+2"],
    price: 40999,
    oldPrice: 45999,
    save: 5000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
  {
    name: "Laos",
    image: "https://www.secret-retreats.com/blog/wp-content/uploads/2021/06/young-woman-walking-wooden-path-with-green-rice-field-vang-vieng-laos-scaled.jpg",
    rating: 4.5,
    badge: null,
    duration: "5N/6D",
    durationColor: "#FF5C1A",
    itinerary: ["2D Vientiane", "2D Vang Vieng", "+1"],
    price: 38999,
    oldPrice: 42999,
    save: 4000,
    saveColor: "#22C55E",
    cta: "Get In Touch",
  },
];

export default function TrendingDestinations() {
  const scrollRef = useRef();

  const scroll = (dir) => {
    if (dir === "left") {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section
      className=" md:pt-16 px-2 md:px-0 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFF7F0 0%, #FFF3E6 100%)',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'top right',
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-0">
            Trending Destinations
          </h2>
        </div>

        {/* CARDS */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
          >
            {destinations.map((item, i) => (
              <div
                key={i}
                className="min-w-[370px] max-w-[370px] bg-white shadow-lg relative rounded-2xl overflow-hidden border border-gray-200 flex flex-col"
              >
                {/* IMAGE + BADGES */}
                <div className="relative h-[210px] w-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex gap-2 z-10">
                    {item.badge && (
                      <span className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold ${item.badge.color}`}>
                        <span>{item.badge.icon}</span> {item.badge.text}
                      </span>
                    )}
                    <span className="flex items-center gap-1 bg-green-500 text-white px-2 py-0.5 rounded-md text-xs font-bold">
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      {item.rating}
                    </span>
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center border border-gray-200 text-gray-400 hover:text-red-500 transition z-10">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M16.5 3A5.5 5.5 0 0 1 22 8.5c0 3.59-3.14 6.36-7.9 10.54l-.1.09a2 2 0 0 1-2.6 0l-.1-.09C5.14 14.86 2 12.09 2 8.5A5.5 5.5 0 0 1 7.5 3c1.74 0 3.41.81 4.5 2.09A6.48 6.48 0 0 1 16.5 3Z"/></svg>
                  </button>
                  <span className="absolute bottom-3 right-3 bg-white border border-[#FF5C1A] text-[#FF5C1A] font-bold px-3 py-1 rounded-lg text-sm z-10">
                    {item.duration}
                  </span>
                  {/* Dots for carousel (static) */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                    {[...Array(5)].map((_, idx) => (
                      <span key={idx} className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-white' : 'bg-white/60'} border border-gray-300`}></span>
                    ))}
                  </div>
                </div>
                {/* CARD BODY */}
                <div className="flex-1 flex flex-col px-4 pt-4 pb-2">
                  <div className="font-semibold text-[1.08rem] text-gray-900 mb-2 leading-snug line-clamp-2">{item.name}</div>
                  {/* Itinerary */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.itinerary.map((seg, idx) => (
                      <span key={idx} className="bg-[#FFF3E6] text-gray-900 px-2 py-1 rounded-md text-xs font-semibold border border-[#F5D0B5]">
                        {seg}
                      </span>
                    ))}
                  </div>
                  {/* Price Row */}
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[#FF5C1A] text-[1.25rem] font-bold">₹{item.price.toLocaleString()}</span>
                    <span className="text-gray-400 line-through font-medium text-base">₹{item.oldPrice.toLocaleString()}</span>
                    <span className="bg-[#E6FFF3] text-[#22C55E] font-bold px-3 py-1 rounded-md text-xs">SAVE ₹{item.save.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm">/ Adult</span>
                  </div>
                  {/* CTA */}
                  <button className="mt-2 w-full flex items-center justify-center gap-2 bg-white border-2 border-[#FF5C1A] text-[#FF5C1A] font-bold py-2 rounded-xl hover:bg-[#FFF3E6] transition text-base">
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.2 2.2Z"/></svg>
                    {item.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ARROWS */}
        {/* ARROWS - Bottom Right */}
        <div className="flex gap-3 justify-end mt-6 pr-2">
          <button
            onClick={() => scroll("left")}
            className="w-11 h-11 rounded-full border border-gray-300 bg-white/80 shadow flex items-center justify-center text-gray-700 hover:bg-gray-100 transition"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-11 h-11 rounded-full border border-gray-300 bg-white/80 shadow flex items-center justify-center text-gray-700 hover:bg-gray-100 transition"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        </div>

        {/* VIEW MORE */}
        {/* No extra button as per new design */}
      </div>
    </section>
  );
}
