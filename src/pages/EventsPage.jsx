import React from "react";
import {
  Card,
  CardTitle,
  CardContent,
  CardHeader,
  CardDescription,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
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
  CheckCircle, // Added for new section
  Rocket, // Added for new CTA button
} from "lucide-react";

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

const WhyJoinUsPage = () => {
  return (
    <div className="bg-brand-background dark:bg-slate-900 py-12 md:py-20">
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
            <Link to="/contact">
              <Button
                size="lg"
                className="mt-6 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold px-8 py-3 transform hover:scale-105 transition-transform"
              >
                Join the Youth Volunteer Squad
                <Rocket className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* What You'll Get Section */}
        {/* This section can be kept or removed depending on if it's redundant */}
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
