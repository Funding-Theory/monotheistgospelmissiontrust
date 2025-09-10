import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Church,
  Clock,
  MapPin,
  Users,
  Menu,
  X,
  ArrowRight,
  ArrowLeft,
  Quote,
} from "lucide-react";

// --- Components ---

// Navbar Component
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Home", "About", "Events", "Visit", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-md text-slate-800"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a
              href="#"
              className="text-2xl font-bold"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Church
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isScrolled ? "hover:bg-indigo-50" : "hover:bg-white/10"
                  }`}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md inline-flex items-center justify-center"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white text-slate-800"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block px-3 py-2 rounded-md text-base font-medium hover:bg-indigo-50"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Custom hook for the image slider with autoplay
const useSlider = (slides, autoplayInterval = 5000) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, autoplayInterval);
    return () => clearInterval(interval);
  }, [nextSlide, autoplayInterval]);

  return { currentSlide, nextSlide, prevSlide };
};

// Image Slider Component for the Hero section
const HeroSlider = ({ slides }) => {
  const { currentSlide, nextSlide, prevSlide } = useSlider(slides);

  return (
    <header className="relative h-[70vh] text-white overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].caption}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-indigo-900 opacity-60"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
        <motion.div
          key={currentSlide} // Re-trigger animation on slide change
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            Welcome to Church
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            {slides[currentSlide].caption}
          </p>
        </motion.div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 text-white p-2 rounded-full hover:bg-white/40 transition-colors backdrop-blur-sm"
      >
        <ArrowLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 text-white p-2 rounded-full hover:bg-white/40 transition-colors backdrop-blur-sm"
      >
        <ArrowRight size={24} />
      </button>
    </header>
  );
};

// --- Main Page Component ---

const ChurchLandingPage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500); // Simulate loading
    return () => clearTimeout(timer);
  }, []);

  const captions = [
    "A vibrant community rooted in faith, growing in love, and reaching out in hope.",
    "Experience joyful worship and heartfelt praise with us.",
    "Making a difference together through community outreach.",
    "Nurturing the next generation in faith and fun.",
    "A place to find connection, peace, and purpose.",
    "Gathered together in His name, sharing moments of grace.",
    "Building friendships that last a lifetime, grounded in faith.",
    "Serving our Kalyani community with open hearts and hands.",
  ];

  const sliderImages = Array.from({ length: 50 }, (_, i) => ({
    image: `/images/church/${i + 1}.webp`,
    caption: captions[i % captions.length],
  }));

  const upcomingEvents = [
    {
      icon: <Users />,
      title: "Community Picnic",
      date: "Sept 20, 2025",
      description: "Join us for fun, food, and fellowship at the city park.",
    },
    {
      icon: <Church />,
      title: "Guest Speaker Night",
      date: "Oct 5, 2025",
      description: "A special evening of inspiration and teaching.",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-stone-50">
        <div className="w-24 h-24 relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="w-full h-full border-4 border-t-amber-500 border-indigo-200 rounded-full"
          />
          <Church className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-700 h-10 w-10" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 text-slate-800 font-sans">
      <Navbar />
      <HeroSlider slides={sliderImages} />

      {/* --- Main Content --- */}
      <main className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-xl mx-auto">
          {/* --- Welcome Section --- */}
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-24"
          >
            <Church className="h-16 w-16 mx-auto mb-4 text-amber-500" />
            <h2
              className="text-4xl font-bold text-indigo-900 mb-4"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              A Place to Belong
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed">
              We are more than a Sunday service; we are a family. A diverse
              group of people united by our love for God and our desire to serve
              our community. We invite you to join us, find connection, and grow
              in your spiritual journey.
            </p>
          </motion.section>

          {/* --- Service Times & Location --- */}
          {/* <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                        className="mb-24"
                    >
                        <div className="grid md:grid-cols-2 gap-10 items-center">
                            <div className="bg-white p-10 rounded-2xl shadow-lg">
                                <h2 className="text-3xl font-bold text-indigo-900 mb-6">
                                    Join Our Worship
                                </h2>
                                <div className="space-y-6">
                                    <div className="flex items-center">
                                        <Clock className="h-8 w-8 mr-4 text-amber-600 flex-shrink-0" />
                                        <div>
                                            <h3 className="text-xl font-semibold">
                                                Sunday Celebration
                                            </h3>
                                            <p className="text-slate-600">10:00 AM - 11:30 AM</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <Users className="h-8 w-8 mr-4 text-amber-600 flex-shrink-0" />
                                        <div>
                                            <h3 className="text-xl font-semibold">
                                                Mid-Week Connect
                                            </h3>
                                            <p className="text-slate-600">
                                                Wednesday, 7:00 PM - 8:30 PM
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-teal-500 text-white p-10 rounded-2xl shadow-lg">
                                <h2 className="text-3xl font-bold mb-6">Visit Us</h2>
                                <div className="flex items-center">
                                    <MapPin className="h-8 w-8 mr-4 flex-shrink-0" />
                                    <div>
                                        <h3 className="text-xl font-semibold">Our Location</h3>
                                        <p>123 Faith Avenue, Kalyani, West Bengal</p>
                                        <a
                                            href="#"
                                            className="mt-2 inline-block font-semibold hover:underline"
                                        >
                                            Get Directions &rarr;
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.section> */}

          {/* --- Upcoming Events --- */}
          {/* <motion.section
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                        className="mb-24"
                    >
                        <h2
                            className="text-4xl font-bold text-center text-indigo-900 mb-10"
                            style={{ fontFamily: '"Playfair Display", serif' }}
                        >
                            Upcoming Events
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {upcomingEvents.map((event, index) => (
                                <div
                                    key={index}
                                    className="bg-white p-6 rounded-xl shadow-lg flex items-start space-x-4"
                                >
                                    <div className="p-3 bg-amber-100 text-amber-600 rounded-full">
                                        {event.icon}
                                    </div>
                                    <div>
                                        <p className="font-bold text-teal-600">{event.date}</p>
                                        <h3 className="text-xl font-semibold text-indigo-800">
                                            {event.title}
                                        </h3>
                                        <p className="text-slate-600">{event.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.section> */}

          {/* --- Final CTA --- */}
          <motion.section
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center bg-indigo-900 text-white p-12 rounded-2xl shadow-xl"
          >
            <Quote className="h-12 w-12 mx-auto mb-4 text-amber-400" />
            <h2 className="text-3xl font-bold mb-4">
              "For where two or three are gathered in my name, there am I among
              them."
            </h2>
            <p className="max-w-3xl mx-auto text-lg text-indigo-200 mb-8">
              - Matthew 18:20
            </p>
            <button className="bg-amber-500 text-indigo-900 font-bold py-3 px-8 rounded-full hover:bg-amber-400 transition-colors transform hover:scale-105">
              Plan Your Visit
            </button>
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default ChurchLandingPage;
