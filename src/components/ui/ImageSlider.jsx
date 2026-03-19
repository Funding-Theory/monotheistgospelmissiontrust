import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import React, { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Circle } from "lucide-react";

const slides = [
  { img: "images/home_banner/2.webp" },
  { img: "images/home_banner/1.webp" },
  { img: "images/home_banner/4.webp" },
  { img: "images/home_banner/11.webp" },
  { img: "images/home_banner/10.webp" },
  { img: "images/home_banner/28.webp" }, 
  { img: "images/home_banner/30.webp" }, 
  { img: "images/home_banner/16.webp" }, 
  { img: "images/home_banner/17.webp" }, 
  { img: "images/home_banner/14.webp" },  
  { img: "images/home_banner/23.webp" },  
  { img: "images/home_banner/37.webp" }

];

export function ImageSlider() {
  // 1. Configured Autoplay to stop on hover for better UX
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnInteraction: false }),
  ]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState([]);

  // Navigation functions
  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );
  const scrollTo = useCallback(
    (index) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const onInit = useCallback((emblaApi) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on("reInit", onInit);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <div className="relative w-full mx-auto group">
      {/* Viewport */}
      <div className="overflow-hidden shadow-xl" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {slides.map((slide, index) => (
            <div className="relative flex-[0_0_100%] min-w-0" key={index}>
              {/* Image Container with fixed height options */}
              <div className="relative h-[300px] md:h-[700px] w-full">
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="absolute block h-full w-full object-cover object-center"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Prev Button - Hidden by default, shows on hover */}
      <button
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/30 backdrop-blur-sm hover:bg-white text-white hover:text-gray-900 p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 disabled:opacity-0"
        onClick={scrollPrev}
      >
        <ChevronLeft size={28} />
      </button>

      {/* Next Button - Hidden by default, shows on hover */}
      <button
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/30 backdrop-blur-sm hover:bg-white text-white hover:text-gray-900 p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 disabled:opacity-0"
        onClick={scrollNext}
      >
        <ChevronRight size={28} />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`transition-all duration-300 ${index === selectedIndex
                ? "w-8 bg-brand-gold" // Active dot (wider)
                : "w-2 bg-white/50 hover:bg-white" // Inactive dot
              } h-2 rounded-full`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
