"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "Thailand Summer Special With Flights @ ₹38999",
  "Dubai Holiday Deals Starting @ ₹45999",
  "Early Bird Offer: Save up to 30% on Europe Trips",
  "Limited Time Offer: Free Visa Assistance Included",
];

export default function TopAnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000); // change every 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-orange-500 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-3 text-center relative h-[28px] flex items-center justify-center">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="absolute text-sm md:text-base font-medium"
          >
            {messages[index]}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}