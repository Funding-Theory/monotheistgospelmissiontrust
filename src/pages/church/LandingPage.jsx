import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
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

  // ✅ Nav Links with IDs
  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Events", id: "events" },
    { name: "Visit", id: "contact" },
    { name: "Contact", id: "contact" },
  ];

  // ✅ Scroll Function
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    const yOffset = -80; // navbar height
    const y =
      section.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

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

          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => scrollToSection("home")}
              className="text-2xl font-bold"
              style={{ fontFamily: '"Playfair Display", serif' }}
            >
              Church
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    isScrolled
                      ? "hover:bg-indigo-50"
                      : "hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md"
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
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    scrollToSection(link.id);
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-indigo-50"
                >
                  {link.name}
                </button>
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

        return {currentSlide, nextSlide, prevSlide};
};

        // Image Slider Component for the Hero section
        const HeroSlider = ({slides}) => {
  const {currentSlide, nextSlide, prevSlide} = useSlider(slides);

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
        const [isPrayerOpen, setIsPrayerOpen] = useState(false);
        const [showJoinPopup, setShowJoinPopup] = useState(false);
        const navigate = useNavigate();
        const [formData, setFormData] = useState({
          name: "",
        email: "",
  });

  const handleChange = (e) => {
          setFormData({
            ...formData,
            [e.target.name]: e.target.value,
          });
  };
  const sendEmail = (e) => {
          e.preventDefault();

        emailjs
        .send(
        "service_90ag2u9",
        "template_ifqk0ne",
        formData,
        "CjkTM2sGvY5pHC6_W"
        )
      .then(() => {
          alert("Welcome email sent ❤️");
        setShowJoinPopup(false);
      })
      .catch(() => {
          alert("Error sending email ❌");
      });
  };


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

        const sliderImages = Array.from({length: 50 }, (_, i) => ({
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
        <div id="home" className="bg-stone-50 text-slate-800 font-sans">
          <Navbar />
          <HeroSlider slides={sliderImages} />
          <motion.section
           id="about"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="py-24 bg-white text-center px-4 sm:px-6 lg:px-8"
          >
            <div className="max-w-4xl mx-auto">

              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-amber-100 text-amber-500">
                  <Church className="h-10 w-10" />
                </div>
              </div>

              {/* Heading */}
              <h2
                className="text-4xl md:text-5xl font-bold text-indigo-900 mb-6"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                About the Church
              </h2>

              {/* Paragraph */}
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                "At Baptist Trinity Church, we believe that the Gospel is not just a message to be heard, but a life to be lived. As the spiritual foundation of the MGM Trust, our church serves as a place of refuge, renewal, and growth. We are a family of believers committed to teaching the truth of Scripture and demonstrating God’s compassion through our daily actions."
                In a world that often feels loud, hurried, and indifferent, we have built a sanctuary for the soul. <span className="font-bold">Baptist Trinity Church
                </span> isn't just a place where we meet; it’s a family where you are seen, valued, and loved—exactly as you are. Whether you are overflowing with joy or carrying a burden too heavy to hold alone, there is a seat at our table for you.
              </p>
            </div>
          </motion.section>

          {/* --- Main Content --- */}
          <main className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-screen-xl mx-auto">

              {/* --- Our heartbeat Section --- */}
              <motion.section
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="py-16 text-center max-w-4xl mx-auto"
              >
                <h2 className="text-3xl font-bold text-indigo-900 mb-4">
                  Our Heartbeat: Why We Gather
                </h2>

                <p className="text-lg text-slate-600 leading-relaxed">
                  Life is often a journey of mountains and valleys. At Baptist Trinity Church,
                  we believe no one should have to walk that path alone. We aren't a gathering
                  of perfect people; we are a community of broken hearts being made whole by
                  the grace of God. Here, your story matters, your struggles are shared, and
                  your faith is nurtured with unconditional love.
                </p>
              </motion.section>

              {/* --- Experience Section --- */}
              <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="py-20"
              >
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

                  <div className="bg-white p-6 rounded-xl shadow text-center 
                    transform transition duration-300 ease-in-out 
                    hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer hover:ring-2 hover:ring-indigo-200">
                    <h3 className="text-xl font-semibold mb-3 text-indigo-900">
                      A Sanctuary for the Soul
                    </h3>
                    <p className="text-slate-600">
                      Find a moment of peace in a loud world. Our worship is more than music;
                      it’s a heartbeat of gratitude to the One who never lets us go.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow text-center 
                    transform transition duration-300 ease-in-out 
                    hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer hover:ring-2 hover:ring-indigo-200">
                    <h3 className="text-xl font-semibold mb-3 text-indigo-900">
                      Truth That Heals
                    </h3>
                    <p className="text-slate-600">
                      We don’t just study ancient words; we find living hope. Our teachings
                      give strength for your Monday mornings, not just your Sundays.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow text-center 
                    transform transition duration-300 ease-in-out 
                    hover:scale-105 hover:-translate-y-2 hover:shadow-xl cursor-pointer hover:ring-2 hover:ring-indigo-200">
                    <h3 className="text-xl font-semibold mb-3 text-indigo-900">
                      Love in Every Handshake
                    </h3>
                    <p className="text-slate-600">
                      From the moment you walk in, you are family. We celebrate your joys,
                      carry your burdens, and grow together in faith.
                    </p>
                  </div>

                </div>
              </motion.section>

              {/* ---FAITH THAT MOVES MOUNTAINS Section --- */}
              <motion.section
              id="events"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative py-20 text-center overflow-hidden"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-indigo-800 to-indigo-900"></div>

                {/* Glow Effect */}
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-500 opacity-20 blur-3xl rounded-full"></div>

                <div className="relative z-10 max-w-4xl mx-auto px-4">

                  <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-5xl font-bold mb-6 text-white"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    Faith That Moves Mountains
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl text-indigo-200 leading-relaxed"
                  >
                    At Baptist Trinity, our worship doesn't end when the service is over.
                    We believe that a heart full of God’s love overflows into action.
                    Through the MGM Trust, we feed the hungry, support families,
                    and bring hope to our community.
                  </motion.p>
                </div>
              </motion.section>



              {/* --- FOUNDER MESSAGE --- */}

              <motion.section
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="py-20 text-center max-w-3xl mx-auto px-4"
              >
                <div className="relative">

                  {/* Quote Icon */}
                  <div className="text-6xl text-indigo-200 absolute -top-6 left-1/2 -translate-x-1/2 opacity-30">
                    “
                  </div>

                  <p className="italic text-lg md:text-xl text-slate-700 leading-relaxed relative z-10">
                    I have seen lives transformed not by grand gestures, but by the simple,
                    steady love of a community that truly cares. My hope for you is that you
                    find more than just a seat—I hope you find a home where you are fully known
                    and fully loved.
                  </p>

                  <p className="mt-6 font-semibold text-indigo-900 text-lg">
                    — Rev. George Tomes
                  </p>
                </div>
              </motion.section>

              {/* --- Welcome Section --- */}
              <motion.section
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-28 px-4"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 120 }}
                >
                  <Church className="h-16 w-16 mx-auto mb-6 text-amber-500" />
                </motion.div>

                <h2
                  className="text-4xl md:text-5xl font-bold text-indigo-900 mb-6"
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
                id="contact"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative py-24 px-4"
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-100 via-amber-50 to-amber-100"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-indigo-300 opacity-20 blur-3xl rounded-full"></div>

                {/* Card */}
                <div className="relative max-w-5xl mx-auto bg-white/70 backdrop-blur-lg p-12 rounded-3xl shadow-2xl border border-white/40 text-center">

                  <h2
                    className="text-4xl md:text-5xl font-bold mb-6 text-indigo-900"
                    style={{ fontFamily: '"Playfair Display", serif' }}
                  >
                    We’d Love to Meet You
                  </h2>

                  <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
                    Planning a visit? Send us a message so we can welcome you personally.
                    If you need prayer, we are here for you.
                  </p>

                  <div className="flex flex-wrap gap-4 justify-center">

                    {/* Primary Button */}
                    <button
                      onClick={() => navigate("/join-us")}
                      className="bg-indigo-900 text-white px-7 py-3 rounded-full font-semibold 
                   shadow-lg transition-all duration-300 
                   hover:bg-indigo-800 hover:scale-105 hover:shadow-xl"
                    >
                      Connect With Our Family
                    </button>

                    {/* Secondary Buttons */}
                    <button
                      onClick={() => window.open("https://docs.google.com/forms/d/e/1FAIpQLSe0ftKDNYkbwuB9X5WualaRo3eTHlqZbDGI7CuLSLciraLwuA/viewform?usp=sharing&ouid=109671846975248246151")}
                      className="border border-indigo-900 text-indigo-900 px-6 py-3 rounded-full font-semibold 
                   transition-all duration-300 
                   hover:bg-indigo-900 hover:text-white hover:scale-105"
                    >
                      Prayer Request
                    </button>

                    <button
                      onClick={() => window.open("https://maps.app.goo.gl/F19bGrx8pr38eiRk6")}
                      className="border border-indigo-900 text-indigo-900 px-6 py-3 rounded-full font-semibold 
                   transition-all duration-300 
                   hover:bg-indigo-900 hover:text-white hover:scale-105"
                    >
                      First Visit
                    </button>

                    <button
                      onClick={() => setShowJoinPopup(true)}
                      className="border border-indigo-900 text-indigo-900 px-6 py-3 rounded-full font-semibold 
                   transition-all duration-300 
                   hover:bg-indigo-900 hover:text-white hover:scale-105"
                    >
                      I Want to Join
                    </button>

                  </div>
                </div>
              </motion.section>
            </div>
          </main>


          {/* --- POPUP ----*/}
          <AnimatePresence>
            {showJoinPopup && (
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg relative"
                >
                  <button
                    onClick={() => setShowJoinPopup(false)}
                    className="absolute top-4 right-4 text-xl"
                  >
                    ✕
                  </button>

                  <h2 className="text-2xl font-bold text-indigo-900 mb-4 text-center">
                    Join Our Family ❤️
                  </h2>

                  <form onSubmit={sendEmail} className="space-y-4">
                    <input
                      name="name"
                      placeholder="Your Name"
                      required
                      onChange={handleChange}
                      className="w-full border p-3 rounded"
                    />

                    <input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      required
                      onChange={handleChange}
                      className="w-full border p-3 rounded"
                    />

                    <button className="w-full bg-indigo-900 text-white py-3 rounded">
                      Join Now
                    </button>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        );
};

        export default ChurchLandingPage;
