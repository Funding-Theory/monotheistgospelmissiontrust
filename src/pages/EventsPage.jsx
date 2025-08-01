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
} from "lucide-react";

const reasons = [
  {
    title: "Impact That Matters",
    description:
      "Your time, resources, or skills directly contribute to education, healthcare, and social upliftment for the most vulnerable.",
    icon: Heart,
    category: "Purpose",
  },
  {
    title: "Ground-Level Engagement",
    description:
      "Experience meaningful work rooted in real stories, real needs, and real change.",
    icon: Users,
    category: "Experience",
  },
  {
    title: "Transparent & Accountable",
    description:
      "We operate with integrity and full transparency—ensuring that every contribution is valued and traceable.",
    icon: Eye,
    category: "Trust",
  },
  {
    title: "Community-Led Change",
    description:
      "Be part of sustainable, people-first development that empowers rather than imposes.",
    icon: Sprout,
    category: "Growth",
  },
  {
    title: "Grow While Giving",
    description:
      "Volunteering or collaborating with us builds your leadership, empathy, and purpose-driven skills.",
    icon: TrendingUp,
    category: "Development",
  },
  {
    title: "Inclusive Environment",
    description:
      "We welcome individuals from all walks of life who are committed to service, equity, and social justice.",
    icon: Shield,
    category: "Community",
  },
];

const benefits = [
  {
    title: "Real-world Experience",
    description:
      "Gain hands-on experience in grassroots work that makes a tangible difference",
    icon: Star,
  },
  {
    title: "Leadership Skills",
    description:
      "Develop leadership and team-building skills through collaborative projects",
    icon: Award,
  },
  {
    title: "Certificate of Contribution",
    description:
      "Receive official recognition for your volunteer service and dedication",
    icon: BookOpen,
  },
  {
    title: "Create Real Change",
    description:
      "Make genuine impact and connect with like-minded changemakers",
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
            Why Join Us
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            At Monotheist Gospel Mission Trust, we don't just work—we make a
            difference. Whether you're a volunteer, a supporter, or a partner,
            joining us means becoming part of a movement that is actively
            transforming lives and communities.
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
                <Card className="h-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg group hover:-translate-y-1">
                  <CardHeader className="text-center pb-3">
                    <div className="mx-auto mb-4 p-3 bg-brand-blue/10 dark:bg-brand-gold/10 rounded-full w-fit group-hover:scale-110 transition-transform duration-300">
                      <IconComponent
                        size={32}
                        className="text-brand-blue dark:text-brand-gold"
                      />
                    </div>
                    <span className="px-3 py-1 bg-brand-gold text-brand-blue-dark text-xs font-semibold rounded-full uppercase tracking-wider mb-2 inline-block">
                      {reason.category}
                    </span>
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

        {/* Calling All Changemakers Section */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-gradient-to-r from-brand-blue to-brand-blue-dark dark:from-slate-800 dark:to-slate-700 rounded-2xl p-8 md:p-12 mb-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-brand-gold-light mb-4">
              Calling All Changemakers!
            </h2>
            <p className="text-lg md:text-xl text-white/90 dark:text-gray-300 max-w-2xl mx-auto">
              Are you a student, a dreamer, a doer? Want to spend your time
              doing something that actually matters?
            </p>
          </div>

          <div className="bg-white/10 dark:bg-slate-600/30 rounded-xl p-6 md:p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-semibold text-white dark:text-brand-gold-light mb-4 text-center">
              Youth Volunteer Program
            </h3>
            <p className="text-white/90 dark:text-gray-300 text-center mb-6">
              Join our Youth Volunteer Program and become part of a community
              that's rewriting stories of struggle into stories of strength. At
              MGM Foundation, we believe young voices are powerful. Whether it's
              teaching children, running health camps, supporting elderly care,
              or organizing community drives — there's a space for your energy,
              ideas, and passion.
            </p>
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
            What You'll Get
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Your journey with us comes with meaningful rewards and growth
            opportunities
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
                <Card className="text-center h-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg group hover:-translate-y-1">
                  <CardHeader>
                    <div className="mx-auto mb-3 p-3 bg-brand-gold/10 dark:bg-brand-gold/20 rounded-full w-fit group-hover:scale-110 transition-transform duration-300">
                      <IconComponent
                        size={28}
                        className="text-brand-gold dark:text-brand-gold"
                      />
                    </div>
                    <CardTitle className="text-lg text-brand-blue-dark dark:text-brand-gold">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mt-16"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
              Ready to Make a Difference?
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
              Join our mission today and be part of the change you want to see
              in the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button
                  size="lg"
                  className="bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold px-8 py-3"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WhyJoinUsPage;
