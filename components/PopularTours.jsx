"use client";

import Image from "next/image";

const tours = [
  {
    title: "Thailand",
    price: "₹38,999",
    image: "https://media.nomadicmatt.com/thailandguide.jpg", // Bangkok cityscape
    className: "col-span-2 row-span-1",
  },
  {
    title: "Vietnam",
    price: "₹42,999",
    image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=800&q=80", // Ha Long Bay
    className: "col-span-2 row-span-2",
  },
  {
    title: "Russia",
    price: "₹49,999",
    image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=80", // St. Basil's Cathedral
    className: "",
  },
  {
    title: "Malaysia",
    price: "₹37,999",
    image: "https://media.easemytrip.com/media/Blog/International/636964553881114440/636964553881114440FAvZtF.jpg", // Kuala Lumpur skyline
    className: "",
  },
  {
    title: "Singapore",
    price: "₹39,999",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80", // Marina Bay Sands
    className: "",
  },
  {
    title: "Cambodia",
    price: "₹38,999",
    image: "https://tripwis.com/wp-content/uploads/2025/06/people-in-Cambodia-.jpg", // Angkor Wat
    className: "",
  },
  {
    title: "Kazakhstan",
    price: "₹46,999",
    image: "https://content.r9cdn.net/rimg/dimg/a9/f5/18caf3a2-ctry-127-16ce1b063ea.jpg?width=1366&height=768&xhint=1318&yhint=908&crop=true", // Charyn Canyon
    className: "",
  },
  {
    title: "Uzbekistan",
    price: "₹40,999",
    image: "https://assets.cntraveller.in/photos/63ce99a45c308d2f96e163ea/16:9/w_1024%2Cc_limit/GettyImages-891315498.jpg", // Registan, Samarkand
    className: "",
  },
  {
    title: "Laos",
    price: "₹38,999",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80", // Kuang Si Falls
    className: "",
  },
];

export default function PopularTours() {
  return (
    <section className="bg-gray-100 py-14">
      <div className=" mx-9 px-4">

        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Kethan Popular Tours
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[220px]">

          {tours.map((tour, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden group ${tour.className}`}
            >
              {/* IMAGE */}
              <Image
                src={tour.image}
                alt={tour.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

              {/* TEXT */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="text-lg font-semibold leading-snug">
                  {tour.title}
                </h3>
                <p className="text-sm mt-1">
                  {tour.price}* <span className="text-xs">per person</span>
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}