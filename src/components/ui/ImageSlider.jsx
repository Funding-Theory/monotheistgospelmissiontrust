import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "images/home_banner/1.webp",
  "images/home_banner/2.webp",
  "images/home_banner/3.webp",
  "images/home_banner/4.webp",
  "images/home_banner/5.webp",
  "images/home_banner/6.webp",
  "images/home_banner/7.webp",
  "images/home_banner/8.webp",
  "images/home_banner/9.webp",
  "images/home_banner/10.webp",
  "images/home_banner/11.webp",
  "images/home_banner/12.webp",
  "images/home_banner/13.webp",
  "images/home_banner/14.webp",
  "images/home_banner/15.webp",
  "images/home_banner/16.webp",
  "images/home_banner/17.webp",
  "images/home_banner/18.webp",
  "images/home_banner/19.webp",
  "images/home_banner/20.webp",
  "images/home_banner/21.webp",
  "images/home_banner/22.webp",
  "images/home_banner/23.webp",
  "images/home_banner/24.webp",
  "images/home_banner/25.webp",
  "images/home_banner/26.webp",
  "images/home_banner/27.webp",
  "images/home_banner/28.webp",
  "images/home_banner/29.webp",
  "images/home_banner/30.webp",
  "images/home_banner/31.webp",
  "images/home_banner/32.webp",
  "images/home_banner/33.webp",
  "images/home_banner/34.webp",
  "images/home_banner/35.webp",
  "images/home_banner/36.webp",
  "images/home_banner/37.webp",
  "images/home_banner/38.webp",
];

export function ImageSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(
    () => emblaApi && emblaApi.scrollPrev(),
    [emblaApi]
  );
  const scrollNext = useCallback(
    () => emblaApi && emblaApi.scrollNext(),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnDisabled(!emblaApi.canScrollPrev());
    setNextBtnDisabled(!emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {images.map((src, index) => (
          <div className="embla__slide" key={index}>
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              className="embla__slide__img"
            />
          </div>
        ))}
      </div>
      <button
        className="embla__prev"
        onClick={scrollPrev}
        disabled={prevBtnDisabled}
      >
        <ChevronLeft />
      </button>
      <button
        className="embla__next"
        onClick={scrollNext}
        disabled={nextBtnDisabled}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
