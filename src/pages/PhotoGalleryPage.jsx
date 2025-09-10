import React, { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    image: "/images/gallery/1.webp",
    srcKey: "community-gathering",
    alt: "Community Gathering",
    description: "Joyful community gathering after Sunday service.",
  },
  {
    id: 2,
    image: "/images/gallery/2.webp",
    srcKey: "worship-session",
    alt: "Worship Session",
    description: "Passionate worship session with hands raised.",
  },
  {
    id: 3,
    image: "/images/gallery/3.webp",
    srcKey: "youth-activity",
    alt: "Youth Activity",
    description: "Youth group engaging in an outdoor activity.",
  },
  {
    id: 4,
    image: "/images/gallery/4.webp",
    srcKey: "charity-drive",
    alt: "Charity Drive",
    description: "Volunteers sorting donations for a charity drive.",
  },
  {
    id: 5,
    image: "/images/gallery/5.webp",
    srcKey: "bible-study-group",
    alt: "Bible Study Group",
    description: "Small group in deep discussion during Bible study.",
  },
  {
    id: 6,
    image: "/images/gallery/6.webp",
    srcKey: "church-exterior",
    alt: "Church Exterior",
    description:
      "The beautiful exterior of our church building on a sunny day.",
  },
  {
    id: 7,
    image: "/images/gallery/7.webp",
    srcKey: "baptism-ceremony",
    alt: "Baptism Ceremony",
    description: "A moving baptism ceremony in progress.",
  },
];

const imageItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

const PhotoGalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="bg-brand-background dark:bg-slate-900 py-12 md:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
            Photo Gallery
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            A glimpse into our vibrant community, activities, and moments of
            faith.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <motion.custom
                  custom={index}
                  variants={imageItemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer aspect-square"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    class="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    alt={image.alt}
                    src={image.image}
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Maximize2 className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                    {/* <p className="text-white text-sm truncate">{image.alt}</p> */}
                  </div>
                </motion.custom>
              </DialogTrigger>
              {selectedImage && selectedImage.id === image.id && (
                <DialogContent className="sm:max-w-[800px] p-0 bg-transparent border-none shadow-none">
                  <img
                    class="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                    alt={selectedImage.alt}
                    src={selectedImage.image}
                  />
                </DialogContent>
              )}
            </Dialog>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoGalleryPage;
