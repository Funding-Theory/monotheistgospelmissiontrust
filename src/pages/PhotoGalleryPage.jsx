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
  { title: "Community Events", path: "set1", images:[1,2,6,8,21,26,27,32,33,35,37,38,39,40,43,44,45,46,49,50] },
  { title: "Community Events2", path: "set2", images:[1,2,3,4,7]},
  { title: "Community Events3", path: "set3", images:[5,20,22,24,46,47,50,51,53,65,75,76,78,86,88,93,97]},
  { title: "Community Events4", path: "set4", images:[1,2,3,5,8,10,11] },
  { title: "Community Events5", path: "set5", images:[1,2,3,4,5,6,7] },
  { title: "Community Events6", path: "set6", images:[3,1,2,4,5,6,8,10,11,12,13,17,19,21,22,26,28,37,40,42,43,46,47,50,55,60,70,65,73,75,79,80,87,90,94] },
  { title: "Community Events7", path: "set7", images:[1,4,8,9,10,11,12,13,14,15,16,18] },
  { title: "Community Events8", path: "set8", images:[1,2,3,5,8,9] },
];

const galleryImages = galleryConfig.map((section) => ({
  title: section.title,
  images: section.images ? 
    // Use custom image IDs
    section.images.map(id => ({
      id,
      src: `/images/gallery/${section.path}/${id}.webp`,
      thumbnail: `/images/gallery/${section.path}/${id}-thumb.webp`,
      alt: `${section.title} ${id}`,
    })) :
    // Use sequential count (for other sets)
    generateImageSet({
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
  const [expandedSections, setExpandedSections] = useState({});

  // Toggle function for show more/less
  const toggleSection = (sectionIndex) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionIndex]: !prev[sectionIndex]
    }));
  };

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
        {galleryImages.map((section, sectionIndex) => {
          const isExpanded = expandedSections[sectionIndex];
          const displayCount = isExpanded ? section.images.length : 4;
          const imagesToShow = section.images.slice(0, displayCount);
          
          return (
            <section key={section.title} className="mb-16">
              {section.title && (
                <h2 className="text-2xl md:text-3xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mb-6">
                  {section.title}
                </h2>
              )}

              {/* Images Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {imagesToShow.map((image, imageIndex) => (
                  <LazyImage
                    key={image.id}
                    thumbnail={image.thumbnail}
                    alt={image.alt}
                    index={imageIndex}
                    onClick={() => openLightbox(sectionIndex, imageIndex)}
                  />
                ))}
              </div>

              {/* Show More Button */}
              {section.images.length > 4 && !isExpanded && (
                <div className="mt-6 text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleSection(sectionIndex)}
                    className="px-6 py-2 bg-brand-blue-dark dark:bg-brand-gold-light text-white dark:text-brand-blue-dark rounded-lg font-medium hover:bg-opacity-90 transition-all duration-200"
                  >
                    Show More ({section.images.length - 4} more)
                  </motion.button>
                </div>
              )}

              {/* Show Less Button */}
              {isExpanded && (
                <div className="mt-6 text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleSection(sectionIndex)}
                    className="px-6 py-2 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-all duration-200"
                  >
                    Show Less
                  </motion.button>
                </div>
              )}
            </section>
          );
        })}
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
