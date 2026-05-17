"use client";

import Image from "next/image";
import { useState } from "react";

const allExperiences = [
  {
    title: "Coral Island & Alcazar Show Experience",
    place: "Thailand",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    price: "₹2,999",
    rating: "4.8",
    reviews: "3,200",
  },
  {
    title: "Bangkok City & Temple Tour",
    place: "Thailand",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80",
    price: "₹1,899",
    rating: "4.7",
    reviews: "2,100",
  },
  {
    title: "Halong Bay Cruise Experience",
    place: "Vietnam",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
    price: "₹4,499",
    rating: "4.9",
    reviews: "5,800",
  },
  {
    title: "Cu Chi Tunnels & Mekong Delta Tour",
    place: "Vietnam",
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
    price: "₹3,799",
    rating: "4.8",
    reviews: "4,200",
  },
  {
    title: "Red Square & Kremlin Guided Tour",
    place: "Russia",
    image: "https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800&q=80",
    price: "₹5,999",
    rating: "4.7",
    reviews: "1,900",
  },
  {
    title: "St. Petersburg Canal Cruise",
    place: "Russia",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/88/2c/a0/caption.jpg?w=1200&h=-1&s=1",
    price: "₹4,499",
    rating: "4.6",
    reviews: "1,200",
  },
  {
    title: "Petronas Towers & KL City Tour",
    place: "Malaysia",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
    price: "₹2,499",
    rating: "4.7",
    reviews: "2,500",
  },
  {
    title: "Langkawi Island Hopping",
    place: "Malaysia",
    image: "https://tourslangkawi.com/wp-content/uploads/2021/11/WhatsApp-Image-2024-02-18-at-2.43.50-PM-1024x1024.jpeg",
    price: "₹3,299",
    rating: "4.8",
    reviews: "1,700",
  },
  {
    title: "Universal Studios Singapore Pass",
    place: "Singapore",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80",
    price: "₹5,499",
    rating: "4.9",
    reviews: "6,000",
  },
  {
    title: "Sentosa Island Adventure Tour",
    place: "Singapore",
    image: "https://images.unsplash.com/photo-1561154464-82e8ad4e1acf?w=800&q=80",
    price: "₹3,999",
    rating: "4.8",
    reviews: "3,300",
  },
  {
    title: "Angkor Wat Sunrise Tour",
    place: "Cambodia",
    image: "https://images.unsplash.com/photo-1578404821514-9e2f79e27e1f?w=800&q=80",
    price: "₹3,499",
    rating: "4.9",
    reviews: "4,800",
  },
  {
    title: "Phnom Penh Cultural Tour",
    place: "Cambodia",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
    price: "₹2,799",
    rating: "4.6",
    reviews: "1,100",
  },
  {
    title: "Almaty Mountain & Lake Tour",
    place: "Kazakhstan",
    image: "https://images.unsplash.com/photo-1605101476023-39ccd31cba5d?w=800&q=80",
    price: "₹4,299",
    rating: "4.7",
    reviews: "900",
  },
  {
    title: "Astana City Exploration",
    place: "Kazakhstan",
    image: "https://images.unsplash.com/photo-1581362072978-14998a9f68b8?w=800&q=80",
    price: "₹3,799",
    rating: "4.6",
    reviews: "700",
  },
  {
    title: "Samarkand Heritage Tour",
    place: "Uzbekistan",
    image: "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=800&q=80",
    price: "₹3,499",
    rating: "4.7",
    reviews: "1,300",
  },
  {
    title: "Tashkent City Highlights",
    place: "Uzbekistan",
    image: "https://images.unsplash.com/photo-1573321715196-39b8e5f4c61e?w=800&q=80",
    price: "₹2,999",
    rating: "4.6",
    reviews: "950",
  },
  {
    title: "Kuang Si Waterfalls Tour",
    place: "Laos",
    image: "https://images.unsplash.com/photo-1570368675573-2a7a7dc4c93d?w=800&q=80",
    price: "₹2,899",
    rating: "4.8",
    reviews: "1,100",
  },
  {
    title: "Vang Vieng Adventure Experience",
    place: "Laos",
    image: "https://images.unsplash.com/photo-1540619777855-4f0051b80a4f?w=800&q=80",
    price: "₹3,299",
    rating: "4.7",
    reviews: "800",
  },
  {
    title: "Mount Fuji & Hakone Day Trip",
    place: "Japan",
    image: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&q=80",
    price: "₹6,499",
    rating: "4.9",
    reviews: "7,500",
  },
  {
    title: "Tokyo City Highlights Tour",
    place: "Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    price: "₹5,299",
    rating: "4.8",
    reviews: "5,200",
  },
];

export default function Experiences() {
  const [visible, setVisible] = useState(4);

  const loadMore = () => {
    setVisible((prev) => prev + 4);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500">
            Must-dos in amazing places
          </h2>
          <p className="text-gray-600 mt-3 text-lg">
            Experiences we think you&apos;ll love
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allExperiences.slice(0, visible).map((item, i) => (
            <div 
              key={i} 
              className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            >

              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={250}
                  className="object-cover w-full h-[220px] group-hover:scale-105 transition-transform duration-500"
                />

                {/* HEART ICON */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-orange-100 transition-colors duration-300 cursor-pointer">
                  <svg className="w-5 h-5 text-gray-600 hover:text-orange-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>

                {/* PLACE BADGE */}
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-medium bg-orange-500 text-white px-3 py-1 rounded-full">
                    {item.place}
                  </span>
                </div>
              </div>

              {/* TEXT */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 leading-snug mb-2 group-hover:text-orange-500 transition-colors">
                  {item.title}
                </h3>

                {/* RATING */}
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-medium">{item.rating}</span>
                  <span className="text-gray-400">({item.reviews})</span>
                </div>

                {/* PRICE */}
                <div className="flex items-center justify-between">
                  <p className="text-sm">
                    <span className="text-gray-500">from </span>
                    <span className="font-bold text-orange-500 text-lg">{item.price}</span>
                    <span className="text-gray-500"> per adult</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        {visible < allExperiences.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={loadMore}
              className="px-8 py-3 rounded-full bg-orange-500 text-white font-semibold
                         hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Load More Experiences
            </button>
          </div>
        )}

      </div>
    </section>
  );
}