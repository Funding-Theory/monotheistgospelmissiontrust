import React, { useState } from "react";
import {
  Card,
  CardTitle,
  CardContent,
  CardHeader,
  CardDescription,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Ensure you have this
import { Label } from "@/components/ui/label"; // Ensure you have this
import { Textarea } from "@/components/ui/textarea"; // Ensure you have this
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Users,
  Eye,
  Sprout,
  TrendingUp,
  Shield,
  Star,
  Award,
  BookOpen,
  CheckCircle,
  Rocket,
  X, // Added for closing the modal
  Send, // Added for submit button
  ChevronDown, // Added for select
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

// --- DATA ---
const reasons = [
  {
    title: "Impact That Matters",
    description:
      "Your time, resources, or skills directly contribute to education, healthcare, and social upliftment for the most vulnerable.",
    icon: Heart,
  },
  {
    title: "Ground-Level Engagement",
    description:
      "Experience meaningful work rooted in real stories, real needs, and real change.",
    icon: Users,
  },
  {
    title: "Transparent & Accountable",
    description:
      "We operate with integrity and full transparency—ensuring that every contribution is valued and traceable.",
    icon: Eye,
  },
  {
    title: "Community-Led Change",
    description:
      "Be part of sustainable, people-first development that empowers rather than imposes.",
    icon: Sprout,
  },
  {
    title: "Grow While Giving",
    description:
      "Volunteering or collaborating with us builds your leadership, empathy, and purpose-driven skills.",
    icon: TrendingUp,
  },
  {
    title: "Inclusive Environment",
    description:
      "We welcome individuals from all walks of life who are committed to service, equity, and social justice.",
    icon: Shield,
  },
];

const benefits = [
  {
    title: "Real-world experience in grassroots work",
    icon: Star,
  },
  {
    title: "Leadership and team-building skills",
    icon: Award,
  },
  {
    title: "Certificate of contribution",
    icon: BookOpen,
  },
  {
    title:
      "A chance to create real change — and meet people who are doing the same",
    icon: Heart,
  },
];

// --- ANIMATION VARIANTS ---
const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } },
};

// --- MODAL COMPONENT ---
const VolunteerModal = ({ isOpen, onClose }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Application Submitted! We will contact you soon.");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors z-10"
            >
              <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </button>

            <div className="p-6 md:p-8 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-brand-blue-dark dark:text-brand-gold mb-2">
                Join the Squad 🚀
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Fill out the details below and let's start making a difference.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <Label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Name
                  </Label>
                  <Input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Email Address
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Phone
                  </Label>
                  <Input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                  />
                </div>

                {/* Where to Volunteer Dropdown */}
                <div>
                  <Label
                    htmlFor="area"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Where do you want to volunteer?
                  </Label>
                  <div className="relative">
                    <select
                      id="area"
                      required
                      className="w-full appearance-none bg-gray-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-gray-300 text-sm rounded-lg focus:ring-brand-gold focus:border-brand-gold block p-2.5 pr-8"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select an area of interest
                      </option>
                      <option value="Teaching & Education">
                        Teaching & Education
                      </option>
                      <option value="Environment & Clean-up">
                        Environment & Clean-up
                      </option>
                      <option value="Animal Rescue">Animal Rescue</option>
                      <option value="Event Planning">
                        Event Planning & Fundraising
                      </option>
                      <option value="Social Media & Tech">
                        Social Media & Tech
                      </option>
                    </select>
                    <ChevronDown className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
                  </div>
                </div>

                {/* Experience Textarea */}
                <div>
                  <Label
                    htmlFor="experience"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Tell us about your previous volunteer experience
                  </Label>
                  <Textarea
                    id="experience"
                    rows={3}
                    placeholder="It's okay if you don't have any yet!"
                    className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold py-3 text-lg"
                >
                  Submit Application <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- MAIN PAGE COMPONENT ---
const WhyJoinUsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-brand-background dark:bg-slate-900 py-12 md:py-20 relative">
      {/* Modal Injection */}
      <VolunteerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <div className="container mx-auto px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
            Join the Movement
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            At Monotheist Gospel Mission Trust, we don’t just work—we make a
            difference. Joining us means becoming part of a movement that is
            actively transforming lives and communities.
          </p>
        </motion.div>

        {/* Note Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <motion.div variants={fadeInUp} className="hidden lg:block">
            <img
              className="rounded-lg shadow-2xl w-full h-auto object-cover max-h-[600px]"
              alt="Community service and leadership in action"
              src="/images/aboutus/3.webp"
            />
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="prose dark:prose-invert lg:prose-md max-w-none"
          >
            <h2 className="text-3xl font-semibold text-brand-blue dark:text-brand-gold mb-4">
              From the Desk of the Rt. Rev. Ravi Noris:
            </h2>

            <motion.div variants={fadeInUp} className="lg:hidden">
              <img
                className="rounded-lg shadow-2xl w-full h-auto object-cover max-h-[600px]"
                alt="Community service and leadership in action"
                src="/images/aboutus/3.webp"
              />
            </motion.div>

            <p align="justify">
              <i>
                "Our mission has a clear horizon, but to reach it, we require a
                foundation built on collective strength. I am calling upon your
                unwavering support today.”
              </i>
              <br />
              In his role as our Spiritual Guide, the Rt. Rev. Ravi Noris
              emphasizes that no great work is done in isolation. He asks for
              your steadfast support—not only in action but in spirit. By
              standing together with a shared purpose, he envisions the
              foundation ascending to new heights, transforming our shared
              values into a powerful force for global good.
              <br />
              The Rt. Rev. Ravi Noris serves as the Spiritual Guide for the MGM
              Foundation providing an ethical and reflective foundation for our
              humanitarian efforts. With decades of leadership experience, he
              bridges the gap between practical action and spiritual resilience,
              ensuring that our team stays inspired and our mission stays true
              to the universal values of human dignity and love. Partner with Us
              in Spirit and Service Under the stewardship of the Rt. Rev. Ravi
              Noris, the MGM Foundation is entering a season of unprecedented
              growth. As our Spiritual Guide, he invites you to move from being
              a spectator to a partner in our mission.
            </p>
          </motion.div>
        </motion.section>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <Card className="h-full bg-white dark:bg-slate-800 border-2 transition-all duration-300 rounded-lg group ">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto mb-4 p-3 bg-brand-blue/10 dark:bg-brand-gold/10 rounded-full w-fit group-hover:scale-110 transition-transform duration-300">
                      <IconComponent
                        size={32}
                        className="text-brand-blue dark:text-brand-gold"
                      />
                    </div>
                    <CardTitle className="text-xl text-brand-blue-dark dark:text-brand-gold group-hover:text-primary transition-colors">
                      {reason.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-gray-400 text-center">
                      {reason.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* ✨ UPDATED: Youth Volunteer Call-to-Action Section ✨ */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="bg-gradient-to-br from-brand-blue to-brand-blue-dark dark:from-slate-800 dark:to-slate-700 rounded-2xl p-8 md:p-12 mb-16"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-brand-gold-light">
              Hey Changemakers! 🚀
            </h2>
            <p className="mt-4 text-lg text-white/90 dark:text-gray-300 max-w-2xl mx-auto">
              You don’t have to wait to “grow up” to change the world — you can
              start right now.
            </p>
            <p className="mt-2 text-lg text-white/90 dark:text-gray-300 max-w-2xl mx-auto">
              At MGM Trust, we believe young people have the creativity, energy,
              and courage to tackle the biggest challenges of our time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 text-white/95 dark:text-gray-200 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-brand-gold-light border-b-2 border-brand-gold-light/30 pb-2">
                Why Join Us?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  <span>
                    <strong>Learn by Doing</strong> — Gain real-world skills in
                    leadership, teamwork, and problem-solving.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  <span>
                    <strong>Make Friends for Life</strong> — Work alongside
                    like-minded young people who care as much as you do.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  <span>
                    <strong>Build Your Future</strong> — Volunteer experience
                    looks great on your college or job applications.
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-brand-gold-light border-b-2 border-brand-gold-light/30 pb-2">
                What You Can Do
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  Teach kids in our community learning centers.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  Help run clean-up drives and tree plantations.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  Assist in animal care and rescue.
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-gold-light mr-3 mt-1 flex-shrink-0" />
                  Plan fun events to raise funds for a cause you love.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl font-bold text-white">
              📢 This is your moment. Your voice matters. Your actions matter.
            </p>

            {/* TRIGGER THE MODAL ON CLICK */}
            <Button
              onClick={() => setIsModalOpen(true)}
              size="lg"
              className="mt-6 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold px-8 py-3 transform hover:scale-105 transition-transform"
            >
              Join the Youth Volunteer Squad
              <Rocket className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>

        {/* What You'll Get Section */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
            General Volunteer Benefits
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Your journey with us comes with meaningful rewards and growth
            opportunities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <Link to="/gallery">
                  <Card className="text-center h-full bg-white dark:bg-slate-800 transition-all duration-300 rounded-lg group cursor-pointer">
                    <CardHeader>
                      <div className="mx-auto mb-3 p-3 bg-brand-gold/10 dark:bg-brand-gold/20 rounded-full w-fit group-hover:scale-110 transition-transform duration-300">
                        <IconComponent size={28} className="text-brand-gold" />
                      </div>
                      <CardTitle className="text-lg text-brand-blue-dark dark:text-brand-gold">
                        {benefit.title}
                      </CardTitle>
                    </CardHeader>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WhyJoinUsPage;
