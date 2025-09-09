import React from "react";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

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

const coreValues = [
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
      "We embrace diversity and work to ensure equity and dignity for all, irrespective of background or circumstance.",
  },
  {
    title: "Empowerment",
    description:
      "We believe in enabling individuals and communities to become self-reliant and confident decision-makers.",
  },
  {
    title: "Service",
    description:
      "We prioritize the well-being of others through dedicated, community-centric initiatives.",
  },
  {
    title: "Excellence",
    description:
      "We pursue quality, innovation, and continuous improvement in every program we deliver.",
  },
  {
    title: "Sustainability",
    description:
      "We commit to long-term impact by building solutions that are locally grounded and environmentally conscious.",
  },
];

const teamMembers = [
  { name: "George Tomes", image: "/images/team/3.webp" },
  { name: "Aradhana Singh", image: "/images/team/1.webp" },
  { name: "Arjun", image: "/images/team/2.webp" },
  { name: "Mohini", image: "/images/team/4.webp" },
];

const AboutUsPage = () => {
  return (
    <div className="bg-brand-background dark:bg-slate-900 text-brand-text dark:text-gray-200 py-12 md:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-4">
            About MGM Foundation
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Dedicated to sharing the eternal message of God's love, compassion,
            and salvation with all people.
          </p>
        </motion.div>

        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          <motion.div variants={fadeInUp}>
            <img
              class="rounded-lg shadow-2xl w-full h-auto object-cover max-h-[600px]"
              alt="Diverse group of people smiling and interacting"
              src="/images/14.jpg"
            />
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="prose dark:prose-invert lg:prose-xl max-w-none"
          >
            <h2 className="text-3xl font-semibold text-brand-blue dark:text-brand-gold mb-4">
              Our Foundation
            </h2>
            <p align="justify">
              The Monotheist Gospel Mission Trust is a registered public
              charitable organization dedicated to community development,
              education, and social upliftment. With a strong commitment to
              human dignity, compassion, and inclusive growth, the Trust
              undertakes initiatives aimed at improving the quality of life for
              underserved and marginalized communities. The organization is
              actively involved in running educational programs, skill-building
              workshops, healthcare outreach, care taking of the elderly, slum
              developments and various welfare activities. Through its
              grassroots engagement and people-centered approach, the Trust
              seeks to foster empowerment, promote ethical values, and build a
              more equitable society. With a deep sense of responsibility
              towards societal transformation, the Trust operates with
              transparency, accountability, and a vision for sustainable impact
              across diverse regions.
            </p>
          </motion.div>
        </motion.section>

        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-16 p-8 bg-gradient-to-br from-brand-blue-light/20 to-brand-gold-light/20 dark:from-brand-blue-dark/30 dark:to-brand-gold/30 rounded-xl shadow-lg"
        >
          <div className="grid md:grid-cols-2 gap-8 text-center">
            <motion.div variants={fadeInUp}>
              <Eye className="mx-auto h-12 w-12 text-brand-blue dark:text-brand-gold mb-4" />
              <h3 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mb-2">
                Our Vision
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                To create a compassionate and inclusive society where every
                individual has the opportunity to live with dignity, access
                essential services, and thrive through education, care, and
                community support.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Target className="mx-auto h-12 w-12 text-brand-blue dark:text-brand-gold mb-4" />
              <h3 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold-light mb-2">
                Our Mission
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                We strive to uplift lives by delivering meaningful programs in
                education, healthcare, skill development, and social welfare.
                With a focus on underserved communities, we aim to empower
                individuals, nurture ethical values, and drive sustainable,
                grassroots-driven change.
              </p>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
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
                <div className="mb-4">{value.icon}</div>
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
            Members of the trust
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
                  class="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-brand-gold"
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
