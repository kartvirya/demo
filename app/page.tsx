'use client'
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import "swiper/css";
import "swiper/css/effect-cards";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import eventsData from "@/data/event.json";

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState(eventsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const handleSwipe = (swiper: SwiperType) => {
    setCurrentIndex(swiper.activeIndex);
    // Check if we've reached the end
    if (swiper.activeIndex >= data.length - 1) {
     const timer= setTimeout((t) =>{
        setLoading(true)
        clearTimeout(t);
      },5000000);
    }
  };

  return (
    <div className="min-h-screen font-sans bg-black relative">

     <main className="w-full max-w-md mx-auto px-4 py-8 min-h-screen flex items-center justify-center">
        {/* Tinder-like swiper cards */}
        {loading || data.length === 0 ? (
          // No more matches loading state
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-48 h-48 mb-8">
              <svg className="w-full h-full opacity-50" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="4"/>
                <path d="M100 60 L100 100 L140 100" stroke="white" strokeWidth="4"/>
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-white text-center px-4">
              No more matches currently, until then
            </h2>
          </div>
        ) : (
          <Swiper
            effect="cards"
            grabCursor={true}
            modules={[EffectCards]}
            className="swiper-cards w-full max-w-sm h-[680px]"
            loop={true}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={handleSwipe}
            cardsEffect={{
              slideShadows: false,
              perSlideOffset: 0,
              perSlideRotate: 0,
            }}
          >
            {data.map((event) => (
              <SwiperSlide key={event.id}>
                <div className="relative w-full h-[640px] rounded-3xl overflow-hidden shadow-xl bg-black">
                  {/* Event Image - Top portion */}
                  <div className="relative h-[50%]">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Badge at top right */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
                    <span className="text-white text-sm">🐾 {event.badge}</span>
                  </div>

                  {/* Content at bottom - Black background */}
                  <div className="absolute bottom-0 left-0 right-0 h-[50%] bg-black p-6 text-white flex flex-col justify-between">
                    <div>
                      {/* Title */}
                      <h2 className="text-2xl font-bold mb-4">{event.title}</h2>

                      {/* Event details in a row */}
                      <div className="flex items-center gap-4 mb-4 text-base">
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-400">💲</span>
                          <span className="font-semibold text-yellow-400">{event.price.toFixed(1)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>🕐</span>
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>👥</span>
                          <span>{event.guests} guests</span>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="mb-3 text-yellow-400 font-medium text-base">
                        Location: {event.location}
                      </div>

                      {/* Starts in */}
                      <div className="flex items-center gap-2 text-base">
                        <span>Starts in ⏱️ {event.startsIn}</span>
                      </div>
                    </div>

                    {/* Action button at bottom right */}
                    <div className="flex justify-end">
                      <button className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center text-2xl">
                        ⚡
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </main> 

      
      <footer className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 z-50">
        {/* this needs to be like mobile menu at bottom of the screen should be sticky  */}
        <nav className="flex items-center justify-around max-w-md mx-auto py-3">
          <button className="navItems flex flex-col items-center gap-1 text-white">
            <span className="text-2xl">🏠</span>
            <span className="text-xs">Home</span>
          </button>
          <button className="navItems flex flex-col items-center gap-1 text-gray-400">
            <span className="text-2xl">📝</span>
            <span className="text-xs">Blog</span>
          </button>
          <button className="navItems flex flex-col items-center gap-1 text-gray-400">
            <span className="text-2xl">🛍️</span>
            <span className="text-xs">Shop</span>
          </button>
          <button className="navItems flex flex-col items-center gap-1 text-gray-400">
            <span className="text-2xl">➕</span>
            <span className="text-xs">More</span>
          </button >
          <button className="navItems flex flex-col items-center gap-1 text-gray-400">
            <span className="text-2xl">👤</span>
            <span className="text-xs">Profile</span>
          </button>
        </nav>
      </footer>
    </div>
  );
}
