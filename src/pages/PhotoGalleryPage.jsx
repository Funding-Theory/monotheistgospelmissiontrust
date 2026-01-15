import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { Maximize2 } from "lucide-react";

const generateImageSet = ({ basePath, count, altPrefix }) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    // Full-size image for lightbox
    src: `${basePath}/${i + 1}.webp`,
    // Thumbnail for grid
    thumbnail: `${basePath}/${i + 1}-thumb.webp`,
    alt: `${altPrefix} ${i + 1}`,
  }));

const galleryConfig = [
  { title: "Community Events", path: "set1", count: 50 },
  { title: "Community Events2", path: "set2", count: 8 },
  { title: "Community Events3", path: "set3", count: 124 },
  { title: "Community Events4", path: "set4", count: 11 },
  { title: "Community Events5", path: "set5", count: 7 },
  { title: "Community Events6", path: "set6", count: 94 },
  { title: "Community Events7", path: "set7", count: 18 },
  { title: "Community Events8", path: "set8", count: 10 },
];

const galleryImages = galleryConfig.map((section) => ({
  title: section.title,
  images: generateImageSet({
    basePath: `/images/gallery/${section.path}`,
    count: section.count,
    altPrefix: section.title,
  }),
}));

// Optimized image component with intersection observer
const LazyImage = ({ thumbnail, alt, onClick, index }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "100px", // Start loading 100px before visible
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, []);

  return (
    <motion.div
      ref={imgRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer aspect-square bg-gray-200 dark:bg-gray-700"
      onClick={onClick}
    >
      {isInView && (
        <>
          {/* Blur placeholder */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 animate-pulse" />
          )}

          {/* Thumbnail image */}
          <img
            src={thumbnail}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isLoaded ? "opacity-100 group-hover:scale-110" : "opacity-0"
            }`}
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Maximize2 className="h-9 w-9 text-white" />
          </div>
        </>
      )}
    </motion.div>
  );
};

const PhotoGalleryPage = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Flatten all images for lightbox - use FULL SIZE images
  const allSlides = galleryImages.flatMap((section) =>
    section.images.map((img) => ({
      src: img.src, // Full-size image
      alt: img.alt,
      title: section.title,
    }))
  );

  const openLightbox = (sectionIdx, imageIdx) => {
    // Calculate global index
    let globalIndex = 0;
    for (let i = 0; i < sectionIdx; i++) {
      globalIndex += galleryImages[i].images.length;
    }
    globalIndex += imageIdx;

    setLightboxIndex(globalIndex);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-brand-background dark:bg-slate-900 py-12 md:py-20">
      <div className="px-6 w-full">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
            Photo Gallery
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            A glimpse into our vibrant community, activities, and moments of
            interactions.
          </p>
        </motion.div>

        {/* Gallery Sections */}
        {galleryImages.map((section, sectionIndex) => (
          <section key={section.title} className="mb-16">
            {section.title && (
              <h2 className="text-2xl md:text-3xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mb-6">
                {section.title}
              </h2>
            )}

            {/* Images Grid - Using THUMBNAILS */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {section.images.map((image, imageIndex) => (
                <LazyImage
                  key={image.id}
                  thumbnail={image.thumbnail} // Use thumbnail
                  alt={image.alt}
                  index={imageIndex}
                  onClick={() => openLightbox(sectionIndex, imageIndex)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Lightbox with FULL SIZE images and navigation */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={allSlides}
        plugins={[Zoom]}
        zoom={{
          maxZoomPixelRatio: 3,
          scrollToZoom: true,
        }}
        carousel={{
          finite: false,
          preload: 2, // Preload next 2 full-size images
        }}
        animation={{ fade: 250 }}
        controller={{ closeOnBackdropClick: true }}
        styles={{
          container: { backgroundColor: "rgba(0, 0, 0, 0.9)" },
        }}
      />
    </div>
  );
};

export default PhotoGalleryPage;
