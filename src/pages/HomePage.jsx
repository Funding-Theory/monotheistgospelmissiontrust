import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, MessageCircle, Quote } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { ImageSlider } from "@/components/ui/ImageSlider";

// --- Animation Variants ---
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// --- Testimonial Data ---
const testimonials = [
  {
    name: "Sarah M.",
    role: "Community Member",
    image: "https://images.unsplash.com/photo-1684262855344-b9da453a7934",
    quote:
      "Finding this mission has been a true blessing. The warmth and genuine care I've experienced here have renewed my faith and given me a spiritual family that supports me through every season of life.",
  },
  {
    name: "John B.",
    role: "Volunteer",
    image: "https://images.unsplash.com/photo-1623880840102-7df0a9f3545b",
    quote:
      "Volunteering with the outreach programs has been incredibly rewarding. It's inspiring to see the positive impact we make together in the community, one small act of kindness at a time.",
  },
  {
    name: "John B.",
    role: "Volunteer",
    image: "https://images.unsplash.com/photo-1623880840102-7df0a9f3545b",
    quote:
      "Volunteering with the outreach programs has been incredibly rewarding. It's inspiring to see the positive impact we make together in the community, one small act of kindness at a time.",
  },
  {
    name: "John B.",
    role: "Volunteer",
    image: "https://images.unsplash.com/photo-1623880840102-7df0a9f3545b",
    quote:
      "Volunteering with the outreach programs has been incredibly rewarding. It's inspiring to see the positive impact we make together in the community, one small act of kindness at a time.",
  },
];

const HomePage = () => {
  const { toast } = useToast();

  // State to track which testimonial card is fully expanded
  const [expandedTestimonialId, setExpandedTestimonialId] = useState(null);

  const handleTestimonialToggle = (index) => {
    setExpandedTestimonialId(expandedTestimonialId === index ? null : index);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      e.target.reset();
    } else {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-brand-background dark:bg-slate-900 text-brand-text dark:text-gray-200">
      {/* Hero Section */}
      <ImageSlider />

      <motion.section
        className="relative py-20 md:py-32 bg-gradient-to-br from-brand-blue via-brand-blue-light to-brand-gold-light text-white text-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 bg-hero-pattern opacity-20"></div>
        <div className="container mx-auto px-6 relative z-10">
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            style={{
              fontFamily: '"Georgia", "Times New Roman", serif',
            }}
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 120,
            }}
          >
            Welcome to MGM Foundation
          </motion.h1>
          <motion.p
            className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.4,
              type: "spring",
              stiffness: 120,
            }}
          >
            Spreading faith, hope, and love through action and community.
          </motion.p>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.6,
              type: "spring",
              stiffness: 120,
            }}
          >
            <Button
              size="lg"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold text-lg px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
              asChild
            >
              <Link to="/join-us">
                Join Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-brand-background dark:from-slate-900 to-transparent"></div>
      </motion.section>

      {/* 2. About Us Snippet */}
      <motion.section
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="py-16 md:py-24"
      >
        <div className="container mx-auto px-6 text-center">
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-6"
          >
            Our Calling
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-8"
          >
            We are a community dedicated to sharing the message of God's
            unwavering love and compassion. Our mission is to serve, uplift, and
            inspire through various ministries and outreach programs.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button
              variant="outline"
              className="text-brand-blue border-brand-blue hover:bg-brand-blue hover:text-white dark:text-brand-gold-light dark:border-brand-gold-light dark:hover:bg-brand-gold-light dark:hover:text-brand-blue-dark"
              asChild
            >
              <Link to="/about">Discover Our Story</Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* 3. Key Pillars Section */}
      <section className="py-16 md:py-24 bg-gray-100 dark:bg-slate-800">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light text-center mb-12">
            Our Pillars of Faith
          </h2>
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="text-center duration-300 bg-white dark:bg-slate-700 h-full">
                <CardHeader>
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-brand-gold to-brand-gold-light text-white mb-4">
                    <Heart size={32} />
                  </div>
                  <CardTitle className="text-brand-blue-dark dark:text-brand-gold">
                    Faith & Worship
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Deepening our connection with God through prayer, worship,
                    and study of scripture.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Card className="text-center duration-300 bg-white dark:bg-slate-700 h-full">
                <CardHeader>
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-light text-white mb-4">
                    <Users size={32} />
                  </div>
                  <CardTitle className="text-brand-blue-dark dark:text-brand-gold">
                    Community & Fellowship
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Building a supportive and loving family in Christ, welcoming
                    all with open arms.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Card className="text-center duration-300 bg-white dark:bg-slate-700 h-full">
                <CardHeader>
                  <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-green-500 to-green-400 text-white mb-4">
                    <MessageCircle size={32} />
                  </div>
                  <CardTitle className="text-brand-blue-dark dark:text-brand-gold">
                    Outreach & Service
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    Extending our hands and hearts to serve those in need,
                    reflecting God's compassion.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. Testimonials Section (Slide Up Cards - Distinct Gold Theme) */}
      <section className="py-16 md:py-24 bg-brand-background dark:bg-slate-900">
        <div className="container mx-auto px-6">
          <motion.h2
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light text-center mb-12"
          >
            Voices of Our Community
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-1 lg:grid-cols-4 gap-8"
          >
            {testimonials.map((item, index) => {
              const isExpanded = expandedTestimonialId === index;

              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className={`group relative w-full overflow-hidden rounded-2xl shadow-xl cursor-default transition-all duration-500
                  ${isExpanded ? "h-[350px]" : "h-[350px]"}`}
                >
                  {/* Background Image */}
                  <img
                    className={`h-full w-full object-cover object-top transition-transform duration-700 
                    ${!isExpanded ? "group-hover:scale-105" : "scale-100"}`}
                    src={item.image}
                    alt={item.name}
                  />

                  {/* Dark Overlay (Fades out when expanded) */}
                  <div
                    className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
                      isExpanded ? "opacity-0" : "opacity-100"
                    }`}
                  ></div>

                  {/* Slide-Up Content Card (Amber/Gold Theme) */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 px-6 py-6 text-left transition-all duration-500 ease-in-out bg-amber-500 dark:bg-amber-600
                    ${
                      isExpanded
                        ? "h-full overflow-y-auto" // Expanded: Full height
                        : "h-28 group-hover:h-2/3 overflow-hidden" // Default: Partial height
                    }`}
                  >
                    {/* Background Decoration Icon */}
                    <Quote
                      className="absolute top-4 right-4 text-amber-300/30 rotate-12"
                      size={80}
                    />

                    {/* Header: Name & Role */}
                    <div className="relative z-10 mb-3 border-b border-amber-400/50 pb-3">
                      <h4 className="text-xl font-bold text-white tracking-tight">
                        {item.name}
                      </h4>
                      <p className="text-sm font-semibold text-amber-100 uppercase tracking-wider">
                        {item.role}
                      </p>
                    </div>

                    {/* Quote Content */}
                    <div
                      className={`relative z-10 transition-opacity duration-500 ${
                        isExpanded
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-100 delay-75"
                      }`}
                    >
                      <p
                        className={`text-sm text-white italic ${
                          isExpanded ? "" : "line-clamp-3"
                        }`}
                      >
                        "{item.quote}"
                      </p>

                      {/* Toggle Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTestimonialToggle(index);
                        }}
                        className="mt-4 inline-block text-xs font-bold text-white bg-black/20 px-4 py-2 rounded-full hover:bg-black/40 transition-colors uppercase tracking-widest focus:outline-none"
                      >
                        {isExpanded ? "Close" : "Read Testimonial"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
