"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";

const baseCards = [
  { title: "THAILAND", subtitle: "Land of Smiles", image: "https://internationalliving.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2Fwv75stsetqy3%2FDaKdXY2tkQGWeVQiCbSx7%2Fac01166282697e4e0cafb99180d35cd1%2FThailand_Featured.jpg%3Fq%3D60%26fit%3Dfill%26fm%3Dwebp&w=3840&q=60" },
  { title: "VIETNAM", subtitle: "Timeless Charm", image: "https://www.flamingotravels.co.in/_next/image?url=https%3A%2F%2Fimgcdn.flamingotravels.co.in%2FImages%2FCountry%2Fvietnam-best-time-to-visit.jpg&w=1080&q=75" },
  { title: "MALAYSIA", subtitle: "Truly Asia", image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/f9/f2/d8/malaysia.jpg?w=1200&h=-1&s=1" },
  { title: "CAMBODIA", subtitle: "Kingdom of Wonder", image: "https://cdn.britannica.com/49/94449-050-ECB0E7C2/Angkor-Wat-temple-complex-Cambodia.jpg" },
  { title: "LAOS", subtitle: "Land of a Million Elephants", image: "https://media.audleytravel.com/-/media/images/home/southeast-asia/laos/country-guides/first-timers-guide-to-laos/istock_000075968035kasidistrictvientiane.jpg?q=60&w=1920&h=685" },
  { title: "RUSSIA", subtitle: "Largest Country on Earth", image: "https://i.natgeofe.com/k/415419c5-3768-4c8f-8697-f90de7a6075b/russia-st-basils_16x9.jpg?w=1200" },
  { title: "KAZAKHSTAN", subtitle: "Heart of Central Asia", image: "https://media.cntraveller.com/photos/637cef99ce1c9bd657a981db/master/w_1600%2Cc_limit/Bayterek.jpg" },
  { title: "UZBEKISTAN", subtitle: "Crossroads of Culture", image: "https://static.independent.co.uk/s3fs-public/thumbnails/image/2018/05/14/17/uzbekistan-cemetery.jpg?width=1200" },
  { title: "SINGAPORE", subtitle: "Lion City", image: "https://travelodgehotels.asia/wp-content/uploads/2026/01/singapore-11122023-view-skyline-marina-bay.webp" },
  { title: "JAPAN", subtitle: "Land of the Rising Sun", image: "https://idsb.tmgrup.com.tr/ly/uploads/images/2025/03/12/372657.jpg" },
];

// Triple the cards for seamless scrolling
const cards = [...baseCards, ...baseCards, ...baseCards];

export default function HeroSection() {
  const base = baseCards.length;
  const [current, setCurrent] = useState(base);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [translateX, setTranslateX] = useState(0);
  const [bgImage, setBgImage] = useState("/hero/bg.jpg");
  const [fadeBgImage, setFadeBgImage] = useState(null);
  const [isFading, setIsFading] = useState(false);
  const autoPlayRef = useRef(null);
  const cardsWrapperRef = useRef(null);
  const progressBarRef = useRef(null);
  const subtitleRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const buttonRef = useRef(null);
  const cardsRef = useRef([]);

  const cardWidth = 224;
  const gap = 24;

  // Change background image based on current card
  useEffect(() => {
    const currentCard = cards[current];
    let nextBg = "https://vietnamembassydelhi.in/wp-content/uploads/2025/03/DJI_0050-2048x1153.jpg";
    switch(currentCard.title) {
      case "THAILAND":
        nextBg = "https://wallpapershome.com/images/pages/pic_h/452.jpg";
        break;
      case "MALAYSIA":
        nextBg = "https://images.trvl-media.com/place/6152226/85d4bee2-2d41-4335-b5d1-581867e7d569.jpg";
        break;
      case "SINGAPORE":
        nextBg = "https://images.trvl-media.com/place/6047873/15d3ae30-ef33-406e-971f-9520c03f1089.jpg";
        break;
      case "JAPAN":
        nextBg = "https://i0.wp.com/www.touristjapan.com/wp-content/uploads/2023/04/fujiyoshida-view-scaled-e1680427764989.jpg?resize=2000%2C800&ssl=1";
        break;
      case "KAZAKHSTAN":
        nextBg = "https://sereneworld.in/uploads/blogs/1698643293_1695465846_as.jpg";
        break;
      case "UZBEKISTAN":
        nextBg = "https://www.saga.co.uk/helix-contentlibrary/saga/magazine/articles/2024/vicky/hero-shutterstock_2300442647.jpg";
        break;
      case "RUSSIA":
        nextBg = "https://images8.alphacoders.com/111/thumb-1920-1117417.jpg";
        break;
      case "LAOS":
        nextBg = "https://www.tourismlaos.org/wp-content/uploads/2023/05/26.%E0%BA%99%E0%BB%89%E0%BA%B3%E0%BA%95%E0%BA%BB%E0%BA%81%E0%BA%95%E0%BA%B2%E0%BA%94%E0%BA%84%E0%BA%AD%E0%BA%99%E0%BB%80%E0%BA%9E%E0%BA%B1%E0%BA%87%E0%BB%81%E0%BA%82%E0%BA%A7%E0%BA%87%E0%BA%88%E0%BA%B3%E0%BA%9B%E0%BA%B2%E0%BA%AA%E0%BA%B1%E0%BA%81-scaled.jpg";
        break;
    }
    if (bgImage !== nextBg) {
      setFadeBgImage(bgImage);
      setIsFading(true);
      setTimeout(() => {
        setBgImage(nextBg);
        setIsFading(false);
      }, 400);
    }
  }, [current]);

  // Calculate translateX to center the active card
  const calculateTranslateX = useCallback((activeIndex) => {
    if (typeof window !== 'undefined') {
      return -activeIndex * (cardWidth + gap) + (window.innerWidth * 0.55) / 2 - cardWidth / 2;
    }
    return 0;
  }, [cardWidth, gap]);

  // Update position when current changes
  useEffect(() => {
    // Only update on window resize, not on every render
    const handleResize = () => {
      setTranslateX(calculateTranslateX(current));
    };
    window.addEventListener('resize', handleResize);
    // Set initial position
    setTranslateX(calculateTranslateX(current));
    return () => window.removeEventListener('resize', handleResize);
    // eslint-disable-next-line
  }, [current]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setTranslateX(calculateTranslateX(current));
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [current, calculateTranslateX]);

  // Split text into characters for animation
  const splitText = (text) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  // Split words with proper spacing
  const splitWords = (text) => {
    return text.split(' ').map((word, i, arr) => (
      <span 
        key={i} 
        className="word inline-block" 
        style={{ marginRight: i < arr.length - 1 ? '0.3em' : '0' }}
      >
        {word}
      </span>
    ));
  };

  // GSAP Animation for text content and button (bottom-up)
  useEffect(() => {
    const tl = gsap.timeline();

    // Animate subtitle - letters from bottom
    if (subtitleRef.current) {
      const subtitleChars = subtitleRef.current.querySelectorAll('.char');
      tl.fromTo(subtitleChars, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.02, ease: "power3.out" }
      );
    }

    // Animate title - letters from bottom
    if (titleRef.current) {
      const titleChars = titleRef.current.querySelectorAll('.char');
      tl.fromTo(titleChars, 
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.03, ease: "power3.out" },
        "-=0.2"
      );
    }

    // Animate description - words from bottom
    if (descRef.current) {
      const descWords = descRef.current.querySelectorAll('.word');
      tl.fromTo(descWords, 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out" },
        "-=0.3"
      );
    }

    // Animate button - bottom up like text
    if (buttonRef.current) {
      tl.fromTo(buttonRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
        "-=0.3"
      );
    }

    // Animate active card
    const activeCard = cardsRef.current[current];
    if (activeCard) {
      gsap.fromTo(activeCard, 
        { scale: 0.95, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }

    return () => tl.kill();
  }, [current]);

  const goToNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    
    setCurrent((prev) => {
      const next = prev + 1;
      if (next >= base * 2) {
        setTimeout(() => {
          setIsTransitioning(false);
          setCurrent(base);
        }, 500);
      }
      return next;
    });
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  }, [isTransitioning, base]);

  const goToPrev = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    
    setCurrent((prev) => {
      const next = prev - 1;
      if (next < base) {
        setTimeout(() => {
          setIsTransitioning(false);
          setCurrent(base * 2 - 1);
        }, 500);
      }
      return next;
    });
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  }, [isTransitioning, base]);

  // Auto-play functionality
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      goToNext();
    }, 4000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [goToNext]);

  const descriptionText = `Explore our premium holidays and tours in ${cards[current].title}. Discover the best experiences in ${cards[current].title} and beyond.`;

  return (
    <section className="relative w-full h-[90vh] flex items-center bg-cover bg-center overflow-hidden">
      {/* Background fade transition */}
      {isFading && fadeBgImage && (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-400"
          style={{
            backgroundImage: `url('${fadeBgImage}')`,
            opacity: 1,
            transition: 'opacity 0.4s',
            pointerEvents: 'none',
          }}
        />
      )}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-400"
        style={{
          backgroundImage: `url('${bgImage}')`,
          opacity: isFading ? 0 : 1,
          transition: 'opacity 0.4s',
          pointerEvents: 'none',
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Left Content with GSAP animations */}
      <div className="relative z-20 flex flex-col justify-center pl-24 text-white max-w-130 h-full w-[44%]">
        <div ref={subtitleRef} className="text-2xl font-light mb-2 tracking-wide flex items-center gap-2">
          <span className="inline-block w-8 h-1 bg-white rounded-full mr-2" />
          <span className="overflow-hidden">
            {splitText(cards[current].subtitle)}
          </span>
        </div>
        <h1 ref={titleRef} className="text-7xl font-extrabold leading-[1.1] mb-4 tracking-tight overflow-hidden">
          {splitText(cards[current].title)}
        </h1>
        <p ref={descRef} className="mb-8 text-lg font-light max-w-md overflow-hidden">
          {splitWords(descriptionText)}
        </p>
        <div ref={buttonRef} className="flex items-center gap-4">
          <button className="bg-orange-400 px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-yellow-500 transition transform hover:scale-105">
            <span className="w-6 h-6 flex items-center justify-center bg-white/30 rounded-full">
              <span className="block w-2 h-2 bg-white rounded-full" />
            </span>
            VIEW PACKAGE
          </button>
        </div>
      </div>

      {/* Cards Carousel */}
      <div className="relative z-20 flex-1 flex items-end justify-center h-full pb-24 w-[55%]">
        <div className="relative w-full overflow-hidden">
          <div 
            ref={cardsWrapperRef}
            className="flex gap-6 items-end"
            style={{
              transform: `translateX(${translateX}px)`,
              transition: isTransitioning ? 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none',
            }}
          >
            {cards.map((card, idx) => {
              const isActive = idx === current;
              return (
                <div
                  key={`${card.title}-${idx}`}
                  ref={el => (cardsRef.current[idx] = el)}
                  className="relative overflow-hidden shrink-0"
                  style={{
                    width: isActive ? '235px' : '224px',
                    height: isActive ? '286px' : '272px',
                    borderRadius: '24px',
                    opacity: isActive ? 1 : 0.7,
                    zIndex: isActive ? 10 : 1,
                    transition: 'width 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                >
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover"
                    style={{ borderRadius: '24px' }}
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4"
                       style={{ borderRadius: '0 0 24px 24px' }}>
                    <div className="text-xs text-white/80 mb-1 text-center font-medium">{card.subtitle}</div>
                    <div className="font-bold text-base text-white text-center tracking-wide">{card.title}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress Bar & Navigation */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex items-center gap-6 z-30 w-[60%]">
        <div className="flex gap-3">
          <button
            className="w-10 h-10 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-orange-400 hover:border-orange-400 text-white transition-all duration-300"
            onClick={goToPrev}
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="w-10 h-10 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-orange-400 hover:border-orange-400 text-white transition-all duration-300"
            onClick={goToNext}
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
          <div
            ref={progressBarRef}
            className="h-full bg-linear-to-r from-orange-400 to-yellow-400 rounded-full transition-all duration-300"
            style={{ width: `${((current % base) / base) * 100}%` }}
          />
        </div>
        <div className="text-white text-lg font-bold min-w-12.5 text-right">
          <span className="text-orange-400">{String((current % base) + 1).padStart(2, "0")}</span>
          <span className="text-white/40">/{String(base).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}