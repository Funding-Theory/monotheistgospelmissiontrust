
import React, { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const images = [
    'images/1.jpg',
    'images/2.jpg',
    'images/3.jpg',
    'images/4.jpg',
    'images/5.jpg',
    'images/6.jpg',
    'images/7.jpg',
    'images/8.jpg',
    'images/9.jpg',
    'images/10.jpg',
    'images/11.jpg',
    'images/12.jpg',
    'images/13.jpg',
    'images/14.jpg',
    'images/15.jpg',
    'images/16.jpg',
    'images/17.jpg',
    'images/18.jpg',
]
const texts = [
    "Spreading the Word of God",
    "Building a Community of Faith",
    "Serving Others with Love",
    "Growing Together in Grace",
    "Sharing Hope and Joy",
    "Worshipping in Spirit and Truth",
    "Living a Life of Purpose",
    "Embracing All with Open Arms",
    "Nurturing the Seeds of Faith",
    "Walking in the Light of Christ",
    "United in Prayer and Fellowship",
    "Transforming Lives Through a MGM Foundation",
    "Guided by Compassion and Grace",
    "Finding Strength in a MGM Foundation",
    "A Beacon of Hope in the Community",
    "Celebrating God's Love for All",
    "Join Us on a Journey of Faith",
    "Experience the Power of a MGM Foundation",
]

export function ImageSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()])
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setPrevBtnDisabled(!emblaApi.canScrollPrev())
    setNextBtnDisabled(!emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  return (
    (<div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {images.map((src, index) => (
          <div className="embla__slide" key={index}>
            <img src={src} alt={`Slide ${index + 1}`} className="embla__slide__img" />
            <div className={`embla__text ${index === selectedIndex ? 'embla__text--visible' : ''}`}>
              {texts[index]}
            </div>
          </div>
        ))}
      </div>
       <button className="embla__prev" onClick={scrollPrev} disabled={prevBtnDisabled}>
        <ChevronLeft />
      </button>
      <button className="embla__next" onClick={scrollNext} disabled={nextBtnDisabled}>
        <ChevronRight />
      </button>
    </div>)
  );
}
