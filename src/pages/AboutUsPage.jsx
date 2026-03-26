import React, { useState } from "react";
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

// ✨ JOURNEY DATA ✨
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
    type: "impact",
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
  {
    name: "George Tomes",
    image: "/images/team/3.webp",
    designation: "Founder",
    bio: "Founder, advocate, and social activist, Pastor George Tomes has been serving the community for over two decades. Known for his heart of gold, he has dedicated his life to helping the old, the unsupported, and the forgotten. His love for children and his passion for justice make him not just a leader but a true servant of humanity.",
  },
  {
    name: "Vejay George",
    image: "/images/team/5.webp",
    designation: "Vice President",
    bio: "Vejay George brings over two decades of experience dedicated to faith-led social service and community development. With a background in management and social work, he has been actively associated with Caritas India and the Archdiocese of Delhi, where he has served as a Professional Social Coordinator and Consultant. He played a significant role in coordinating large-scale humanitarian responses, including the establishment and management of COVID care facilities in collaboration with the Government of NCT of Delhi. Guided by faith, compassion, and a commitment to human dignity, he continues to work for the empowerment and well-being of the poor, the vulnerable, and the marginalized through sustainable, community-centered initiatives.",
  },
  {
    name: "Aradhana Singh",
    image: "/images/team/1.webp",
    designation: "Secretary",
    bio: "Aradhana represents the voice and vision of today’s youth in service. Passionate about organising and empowering others, she brings focus, dedication, and a caring touch to her work. Her blend of leadership and humility inspires teamwork, purpose, and faith-driven action within the community.",
  },
  {
    name: "Arjun",
    image: "/images/team/2.webp",
    designation: "Joint Secretary",
    bio: "A young and dynamic voice among today’s generation, Arjun stands for faith, action, and purpose. With a genuine desire to serve and learn, he bridges the gap between tradition and modern life. His energy, creativity, and empathy reflect a heart set on making a difference.",
  },
  {
    name: "Mohini",
    image: "/images/team/4.webp",
    designation: "Treasurer",
    bio: "Mohini brings warmth, faith, and an open heart to everything she does. Deeply connected with the community, she encourages others—especially the youth—to live with compassion and courage. Her steady presence and cheerful spirit make her a source of strength and positivity wherever she goes.",
  },
];

const projects = [
  {
    title: "Project Umeed",
    focus: "Education",
    duration: "2008 – Present",
    description:
      "Focused on providing educational support to children and youth from underserved communities, Project Umeed works to break cycles of deprivation through learning, mentorship, and continuity.",
  },
  {
    title: "Project Age Aasra",
    focus: "Elderly Care",
    duration: "2008 – Present",
    description:
      "Dedicated to the well-being of senior citizens, Age Aasra provides care, companionship, healthcare support, and dignity-driven engagement for elderly members of society.",
  },
  {
    title: "Project Alvida",
    focus: "Dignified Last Rites",
    duration: "2008 – 2017",
    description:
      "Project Alvida ensured respectful funeral services for destitute and abandoned individuals, affirming dignity and humanity even in death.",
  },
  {
    title: "Project Mahila Sevika",
    focus: "Women & Girls",
    duration: "2008 – 2022",
    description:
      "Empowering women and girls through awareness, education, and community engagement, Mahila Shakti focused on strengthening agency, resilience, and social participation.",
  },
  {
    title: "Project Deaddiction",
    focus: "Youth Rehabilitation",
    duration: "2012 – Present",
    description:
      "This initiative supports teenagers affected by substance abuse, providing counseling, rehabilitation guidance, and pathways toward recovery and reintegration.",
  },
  {
    title: "Project AA",
    focus: "In association with Alcoholics Anonymous",
    duration: "2012 – Present",
    description:
      "Conducted in collaboration with Alcoholics Anonymous, this program offers structured peer support and recovery pathways for individuals battling alcohol dependency.",
  },
];

const AboutUsPage = () => {
  // --- ADDED STATE FOR CARD EXPANSION ---
  const [expandedIndex, setExpandedIndex] = useState(null);

  const handleToggle = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null); // Collapse
    } else {
      setExpandedIndex(index); // Expand
    }
  };

  return (
    <div className="bg-brand-background dark:bg-slate-900 text-brand-text dark:text-gray-200 py-12 md:py-20">
      <div className="container mx-auto px-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-6">
            About MGM Foundation
          </h1>

          <div className="max-w-3xl mx-auto space-y-6 text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">

            <p>
              Dedicated to sharing the eternal message of God's love, compassion, and salvation with all people.
              The <span className="font-semibold text-brand-blue-dark dark:text-brand-gold-light">
                Monotheist Gospel Mission (MGM) Trust
              </span> was founded on a simple yet powerful conviction — that true faith is expressed through service to humanity.
            </p>

            <p>
              With over a decade of experience in social work and community outreach, our leadership envisioned an
              organization where spiritual nourishment and social welfare go hand in hand.
            </p>

            <p>
              Today, MGM Foundation stands as a pillar of hope for the marginalized, combining the compassion of
              <span className="font-semibold text-brand-blue-dark dark:text-brand-gold-light"> Baptist Trinity Church </span> with structured social initiatives that uplift communities and transform lives.
            </p>

          </div>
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
              src="/images/banner/1.webp"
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

        {/* Founder's legacy Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <motion.div
            variants={fadeInUp}
            className="prose dark:prose-invert lg:prose-md max-w-none"
          >
            <h2 className="text-3xl font-semibold text-brand-blue dark:text-brand-gold mb-4">
              Founder's Legacy and Continuity of Vision Founder's Vision
            </h2>

            <motion.div variants={fadeInUp} className="lg:hidden">
              <img
                className="rounded-lg shadow-2xl w-full h-auto object-cover"
                alt="Diverse group of people smiling and interacting"
                src="/images/aboutus/1.webp"
              />
            </motion.div>

            <p align="justify">
              <b>Rev. Mr. V. P. Scott</b> <br />
              <i>
                The Monotheist Gospel Mission Trust was conceived not as an
                institution, but as a{" "}
                <b>
                  moral commitment to serve with dignity, justice, and
                  accountability.
                </b>
              </i>
              <br />
              <br />
              In 2008, <b>Rev. Mr. V. P. Scott</b> articulated a vision that was
              both simple and uncompromising: faith must translate into action,
              and service must begin with those whom society has rendered
              invisible. For him, charity was never an end in itself. True
              service, he believed, required presence, respect, and
              consistency—standing with communities rather than operating above
              them. <br />
              The Mission began humbly, under a temporary shamiana in a
              neglected part of Old Delhi, without infrastructure or
              institutional support. Yet, these modest beginnings were
              deliberate. Mr. Scott believed that humility in origin safeguards
              integrity in growth. Early interventions focused on slum
              development, education and awareness for children, youth, and
              women, and compassionate engagement with the elderly and
              abandoned. These were not sporadic acts of goodwill, but the
              foundation of a value-driven approach to social transformation.
              <br />
              Mr. Scott consistently emphasized that growth should never dilute
              conscience. Accountability to people mattered more than
              recognition from institutions. Documentation, transparency, and
              continuity were seen not as administrative requirements, but as
              ethical obligations. Until his passing in 2020, he remained deeply
              invested in ensuring that the Mission would outlive individuals
              and personalities, sustained instead by principle and purpose.{" "}
              <br />
              His vision was clear:{" "}
              <b>
                serve without discrimination, grow without losing humility, and
                remain answerable to the very people the Mission exists to
                serve.
              </b>
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} className="hidden lg:block">
            <img
              className="rounded-lg shadow-2xl w-full h-auto object-cover"
              alt="Diverse group of people smiling and interacting"
              src="/images/aboutus/1.webp"
            />
          </motion.div>
        </motion.section>

        {/* Managing Trustee’s Note Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <motion.div variants={fadeInUp} className="hidden lg:block">
            <img
              className="rounded-lg shadow-2xl w-full h-auto object-cover max-h-[600px]"
              alt="Community service and leadership in action"
              src="/images/aboutus/2.webp"
            />
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="prose dark:prose-invert lg:prose-md max-w-none"
          >
            <h2 className="text-3xl font-semibold text-brand-blue dark:text-brand-gold mb-4">
              Managing Trustee’s Note
            </h2>

            <motion.div variants={fadeInUp} className="lg:hidden">
              <img
                className="rounded-lg shadow-2xl w-full h-auto object-cover max-h-[600px]"
                alt="Community service and leadership in action"
                src="/images/aboutus/2.webp"
              />
            </motion.div>

            <p align="justify">
              <b>Rev. George Tomes</b>
              <br />
              <i>
                Stewardship is not about changing a vision—it is about
                protecting it from erosion.
              </i>
              <br />
              <br />
              When <b>Rev. George Tomes</b> assumed responsibility for the
              Monotheist Gospel Mission Trust, the task before him was not
              reinvention, but continuity. Entrusted with the founder’s thought
              and mandate, his role was to ensure that what began with
              conviction would endure through structure, discipline, and
              thoughtful governance.
              <br />
              Drawing from the Mission’s humble beginnings, Rev. Tomes focused
              on institutionalizing its founding values. Formal registration,
              permanent infrastructure, transparent documentation, and
              structured program implementation were introduced—not to alter the
              Mission’s direction, but to safeguard its original intent. Growth
              was approached as a responsibility, not an ambition.
              <br />
              Under his management, MGM expanded its reach while remaining
              anchored to the same communities and concerns that defined its
              early years. Education, healthcare, community development, and
              care for the elderly continued to receive focused attention,
              delivered with the same ethos of dignity-driven service.
              <br />
              This continuity was most visible during the COVID-19 pandemic,
              when MGM ensured uninterrupted food, medical support, and human
              care for the vulnerable—acting precisely in the spirit in which
              the Mission was founded.
              <br />
              Today, Rev. Tomes’ leadership reflects a quiet but firm
              commitment:{" "}
              <b>
                to serve exactly what the founder served, to stand exactly where
                the Mission began, and to ensure that growth never comes at the
                cost of conscience.
              </b>
              <br />
              The Mission moves forward—but its compass remains unchanged.
            </p>
          </motion.div>
        </motion.section>

        {/* Our Work Section */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-24"
        >
          <motion.div variants={fadeInUp} className="mb-12 text-center">
            <h2 className="text-3xl font-semibold text-brand-blue dark:text-brand-gold mb-4">
              Our Work
            </h2>
            <p className="max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
              Our initiatives are rooted in long-term engagement with
              communities, addressing education, health, dignity,
              rehabilitation, and care across different stages of life.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={fadeInUp}
                custom={index}
                className="rounded-xl border border-grey-200 p-6 bg-white dark:bg-gray-900"
              >
                <h3 className="text-xl font-semibold text-brand-blue dark:text-brand-gold mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-500">{project.focus}</p>

                <p className="text-sm text-gray-500 mb-3">{project.duration}</p>

                <p className="text-gray-700 dark:text-gray-300" align="justify">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Journey Timeline Section */}
        {/* ✨ IMPROVED: Our Journey Timeline Section ✨ */}
        <div className="mb-24 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-6">
              Our Journey
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              From a patch of land under a simple shamiana to a registered
              public trust impacting thousands of lives.
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto px-4">
            {/* The Central Gradient Line (Hidden on mobile, visible on lg) */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-blue via-brand-blue-light to-brand-gold dark:from-brand-blue-dark dark:to-brand-gold transform lg:-translate-x-1/2 rounded-full opacity-30 lg:opacity-100"></div>

            <div className="space-y-12 lg:space-y-0">
              {journey.map((item, index) => {
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, type: "spring", bounce: 0.3 }}
                    className={`relative flex items-center lg:justify-between ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"
                      }`}
                  >
                    {/* SPACER for Desktop Alignment */}
                    <div className="hidden lg:block"></div>

                    {/* CENTRAL NODE (Icon) */}
                    <div className="absolute left-8 lg:left-1/2 transform -translate-x-1/2 z-20 flex items-center justify-center">
                      <div className="relative flex items-center justify-center">
                        {/* Solid Circle */}
                        <div className="relative w-12 h-12 bg-white dark:bg-slate-900 border-4 border-brand-blue dark:border-brand-gold rounded-full flex items-center justify-center text-brand-blue dark:text-brand-gold shadow-lg">
                          {React.cloneElement(item.icon, { size: 20 })}
                        </div>
                      </div>
                    </div>

                    {/* CONTENT CARD */}
                    <div className="w-full lg:w-5/12 pl-20 lg:pl-0">
                      <div
                        className={`relative group p-6 bg-white dark:bg-slate-800 rounded-xl transition-all duration-300 transform shadow-md
                          ${isEven
                            ? "border-r-4 border-brand-blue dark:border-brand-gold" // Even (Left Side): Border on Right
                            : "border-l-4 border-brand-blue dark:border-brand-gold" // Odd (Right Side): Border on Left
                          }`}
                      >
                        {/* Large Background Year (Watermark style) */}
                        <span className="absolute top-2 right-4 text-6xl font-black text-gray-100 dark:text-gray-700/30 -z-0 select-none opacity-50">
                          {item.year}
                        </span>

                        <div className="relative z-10">
                          <span className="inline-block px-3 py-1 mb-3 text-xs font-bold tracking-wider text-white uppercase bg-brand-blue dark:bg-brand-gold rounded-full">
                            {item.year}
                          </span>

                          <h3 className="text-xl font-bold text-brand-blue-dark dark:text-gray-100 mb-3">
                            {item.title}
                          </h3>

                          {item.type === "impact" ? (
                            <div className="grid grid-cols-2 gap-3 mt-4">
                              {item.details.map((impactItem, i) => (
                                <div
                                  key={i}
                                  className="flex flex-col items-center justify-center p-2 bg-slate-50 dark:bg-slate-700 rounded-lg text-center"
                                >
                                  <span className="text-brand-blue dark:text-brand-gold mb-1">
                                    {React.cloneElement(impactItem.icon, {
                                      size: 18,
                                    })}
                                  </span>
                                  <span className="font-bold text-gray-800 dark:text-gray-200">
                                    {impactItem.stat}
                                  </span>
                                  <span className="text-[10px] uppercase text-gray-500">
                                    {impactItem.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <ul className="space-y-2">
                              {item.details.map((detail, i) => (
                                <li
                                  key={i}
                                  className="flex items-start text-sm text-gray-600 dark:text-gray-300"
                                >
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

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
                className="p-6 bg-white dark:bg-slate-800 rounded-lg border-2 duration-300 flex flex-col items-center"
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

        {/* --- TEAM SECTION WITH EXPANDABLE CARDS --- */}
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {teamMembers.map((member, index) => {
              const isExpanded = expandedIndex === index;

              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  // Logic: If expanded, remove 'group' so hover effects don't interfere
                  className={`relative w-full overflow-hidden rounded-xl shadow-lg transition-all duration-300 ${isExpanded ? "h-[400px]" : "h-[400px] group cursor-default"
                    }`}
                >
                  {/* Background Image */}
                  <img
                    className={`h-full w-full object-cover transition-transform duration-500 ${
                      // Only zoom on hover if NOT expanded
                      !isExpanded ? "group-hover:scale-110" : "scale-100"
                      }`}
                    src={member.image}
                    alt={member.name}
                  />

                  {/* Overlay Card (Blue Box) */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 px-5 py-4 text-left transition-all duration-500 ease-in-out bg-gradient-to-r from-brand-blue to-brand-blue-dark 
                    ${isExpanded
                        ? "h-full overflow-y-auto bg-gradient-to-r from-brand-blue to-brand-blue-dark" // Expanded: Full height + Scroll
                        : "h-24 group-hover:h-3/5 overflow-hidden" // Default: Partial height
                      }`}
                  >
                    {/* Header (Name & Role) */}
                    <div className="mb-2 shrink-0">
                      <h4 className="text-lg font-bold text-white">
                        {member.name}
                      </h4>
                      <p className="text-sm font-medium text-sky-100">
                        {member.designation || "Member / Volunteer"}
                      </p>
                    </div>

                    {/* Bio Content */}
                    <div
                      className={`transition-opacity duration-500 ${isExpanded
                        ? "opacity-100" // Always visible if expanded
                        : "opacity-0 group-hover:opacity-100 delay-100" // Fade in on hover
                        }`}
                    >
                      <p
                        className={`mb-4 text-sm text-white ${
                          // If expanded, show full text. If not, clamp it.
                          isExpanded ? "" : "line-clamp-3"
                          }`}
                      >
                        {member.bio}
                      </p>

                      {/* Interactive Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggle(index);
                        }}
                        className="cursor-pointer text-sm font-semibold text-white underline decoration-sky-200 underline-offset-4 hover:text-sky-100 focus:outline-none"
                      >
                        {isExpanded ? "Show Less" : "Read More"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutUsPage;
