import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Sprout,
  Users,
  Wrench,
  PawPrint,
  Tent,
  ClipboardSignature,
  Building,
  Shield,
  BarChart,
  Network,
} from "lucide-react";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// ✨ UPDATED JOURNEY DATA ✨
// ✨ JOURNEY DATA UPDATED WITH ICONS ✨
const journey = [
  {
    year: "2008",
    icon: <Tent size={28} />,
    title: "A Humble Beginning",
    details: [
      "Started under a makeshift shamiana.",
      "First community outreach to help marginalized families and elders.",
    ],
  },
  {
    year: "2011",
    icon: <ClipboardSignature size={28} />,
    title: "Becoming Official",
    details: [
      "Registered as a Public Trust.",
      "Expanded into education, healthcare, and environmental work.",
    ],
  },
  {
    year: "2014",
    icon: <Wrench size={28} />,
    title: "Empowering Women & Youth",
    details: ["Launch of skill development and livelihood programs."],
  },
  {
    year: "2016",
    icon: <Building size={28} />,
    title: "A Permanent Home for Service",
    details: ["Inauguration of the permanent community service hall."],
  },
  {
    year: "2018",
    icon: <PawPrint size={28} />,
    title: "Extending Compassion",
    details: ["Start of structured animal rescue and shelter programs."],
  },
  {
    year: "2020",
    icon: <Shield size={28} />,
    title: "Rising to a Global Crisis",
    details: [
      "COVID-19 relief: Food, medicines, and care to hundreds in need.",
    ],
  },
  {
    year: "2022",
    icon: <Sprout size={28} />,
    title: "Greening Our Communities",
    details: [
      "Large-scale tree plantation and waste management projects launched.",
    ],
  },
  {
    year: "2024",
    icon: <BarChart size={28} />,
    title: "Impact in Action",
    type: "impact", // Special type for custom rendering
    details: [
      { stat: "5,000+", label: "Trees Planted", icon: <Sprout size={24} /> },
      { stat: "500+", label: "Women Trained", icon: <Wrench size={24} /> },
      { stat: "300+", label: "Elders Supported", icon: <Users size={24} /> },
      { stat: "300+", label: "Animals Rescued", icon: <PawPrint size={24} /> },
    ],
  },
  {
    year: "2025",
    icon: <Network size={28} />,
    title: "Towards Integrated Development",
    details: [
      "New model combining education, healthcare, livelihood, and environment into one sustainable community framework.",
    ],
  },
];

const coreValues = [
  // ... (Your coreValues data remains unchanged)
  {
    title: "Compassion",
    description:
      "We serve with empathy, kindness, and a genuine commitment to uplifting those in need.",
  },
  {
    title: "Integrity",
    description:
      "We uphold transparency, honesty, and accountability in all our actions and decisions.",
  },
  {
    title: "Inclusivity",
    description:
      "We embrace diversity and work to ensure equity and dignity for all.",
  },
  {
    title: "Empowerment",
    description: "We believe in enabling individuals to become self-reliant.",
  },
  {
    title: "Service",
    description:
      "We prioritize the well-being of others through dedicated initiatives.",
  },
  {
    title: "Sustainability",
    description:
      "We commit to long-term impact by building solutions that are locally grounded.",
  },
];

const teamMembers = [
  // ... (Your teamMembers data remains unchanged)
  { name: "George Tomes", image: "/images/team/3.webp" },
  { name: "Aradhana Singh", image: "/images/team/1.webp" },
  { name: "Arjun", image: "/images/team/2.webp" },
  { name: "Mohini", image: "/images/team/4.webp" },
];

const AboutUsPage = () => {
  return (
    <div className="bg-brand-background dark:bg-slate-900 text-brand-text dark:text-gray-200 py-12 md:py-20">
      <div className="container mx-auto px-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
            About MGM Foundation
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Dedicated to sharing the eternal message of God's love, compassion,
            and salvation with all people.
          </p>
        </motion.div>

        {/* Our Foundation Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center mb-24"
        >
          <motion.div variants={fadeInUp}>
            <img
              className="rounded-lg shadow-2xl w-full h-auto object-cover max-h-[600px]"
              alt="Diverse group of people smiling and interacting"
              src="/images/14.jpg"
            />
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="prose dark:prose-invert lg:prose-lg max-w-none"
          >
            <h2 className="text-3xl font-semibold text-brand-blue dark:text-brand-gold mb-4">
              Our Foundation
            </h2>
            <p align="justify">
              The Monotheist Gospel Mission Trust is a registered public
              charitable organization dedicated to community development,
              education, and social upliftment. Through its grassroots
              engagement and people-centered approach, the Trust seeks to foster
              empowerment, promote ethical values, and build a more equitable
              society.
            </p>
          </motion.div>
        </motion.section>

        {/* ✨ UPDATED: Our Journey Timeline Section ✨ */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="mb-24"
        >
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-2">
              From a patch of land under a simple shamiana to a registered
              public trust impacting thousands of lives — our story is one of
              persistence, compassion, and community power.
            </p>
            <p className="text-md text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Each milestone below is more than a date; it’s a step forward in
              our mission to create a world where no one is left behind.
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            {/* The vertical line */}
            <div className="absolute left-6 md:left-1/2 w-0.5 h-full bg-brand-blue/30 dark:bg-brand-gold/30 transform -translate-x-1/2"></div>

            {journey.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative mb-12"
              >
                <div className="flex items-center">
                  {/* Icon dot on the timeline */}
                  <div className="absolute left-6 md:left-1/2 w-12 h-12 bg-white dark:bg-slate-800 border-2 border-brand-blue/50 dark:border-brand-gold/50 rounded-full transform -translate-x-1/2 z-10 flex items-center justify-center text-brand-blue dark:text-brand-gold">
                    {item.icon}
                  </div>

                  {/* Content Card */}
                  <div
                    className={`w-full p-6 ml-16 md:ml-0 rounded-lg shadow-lg bg-white dark:bg-slate-800 ${
                      index % 2 === 0
                        ? "md:ml-auto md:mr-16"
                        : "md:mr-auto md:ml-16"
                    } md:w-[calc(50%-4rem)]`}
                  >
                    <span className="font-bold text-lg text-brand-blue dark:text-brand-gold">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mt-1 mb-3">
                      {item.title}
                    </h3>

                    {/* Conditional Rendering for Card Content */}
                    {item.type === "impact" ? (
                      <div className="grid grid-cols-2 gap-4 mt-2">
                        {item.details.map((impactItem, i) => (
                          <div
                            key={i}
                            className="text-center p-3 rounded-lg bg-slate-100 dark:bg-slate-700/50"
                          >
                            <div className="mx-auto h-8 w-8 text-brand-blue dark:text-brand-gold flex items-center justify-center">
                              {impactItem.icon}
                            </div>
                            <p className="text-xl font-bold text-brand-blue-dark dark:text-brand-gold-light">
                              {impactItem.stat}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {impactItem.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="space-y-2 list-disc list-inside text-gray-600 dark:text-gray-400">
                        {item.details.map((detail, i) => (
                          <li key={i}>{detail}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Vision & Mission Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-24 p-8 bg-gradient-to-br from-brand-blue-light/20 to-brand-gold-light/20 dark:from-brand-blue-dark/30 dark:to-brand-gold/30 rounded-xl shadow-lg"
        >
          <div className="grid md:grid-cols-2 gap-8 text-center">
            <motion.div variants={fadeInUp}>
              <Eye className="mx-auto h-12 w-12 text-brand-blue dark:text-brand-gold mb-4" />
              <h3 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mb-2">
                Our Vision
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                To create a compassionate and inclusive society where every
                individual has the opportunity to live with dignity and thrive.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Target className="mx-auto h-12 w-12 text-brand-blue dark:text-brand-gold mb-4" />
              <h3 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mb-2">
                Our Mission
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                To uplift lives by delivering meaningful programs in education,
                healthcare, and social welfare, empowering communities to drive
                sustainable change.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Core Values Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-12"
          >
            Our Core Values
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center"
              >
                <h4 className="text-xl font-semibold text-brand-blue dark:text-brand-gold mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-center">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-8"
          >
            Members of the Trust
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-12"
          >
            Our dedicated team of members and volunteers are the heart of our
            mission. Their unwavering commitment and servant hearts drive our
            efforts to make a positive impact.
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-gold"
                  alt={member.name}
                  src={member.image}
                />
                <h4 className="text-xl font-semibold text-brand-blue dark:text-brand-gold">
                  {member.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutUsPage;
