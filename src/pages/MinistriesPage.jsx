import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ChurchCard from "@/components/ui/churchCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  HeartPulse,
  Sprout,
  Wrench,
  PawPrint,
  BadgeCheck,
  Gift,
} from "lucide-react";

const causesData = [
  {
    icon: (
      <BookOpen className="h-10 w-10 text-brand-blue dark:text-brand-gold" />
    ),
    title: "Education for All",
    image: "/images/cause/6.webp",
    whatWeDo:
      "We bridge learning gaps for children and youth in underserved areas through free classes, literacy drives, and career guidance.",
    impact:
      "Hundreds of children have gained the confidence and skills to pursue higher education or vocational careers.",
    whyItMatters:
      "Education is not charity—it’s a right, and the foundation for breaking the cycle of poverty.",
  },
  {
    icon: (
      <HeartPulse className="h-10 w-10 text-brand-blue dark:text-brand-gold" />
    ),
    title: "Health & Wellness",
    image: "/images/cause/1.webp",
    // No imagePosition is set, so it will default to 'object-center'
    whatWeDo:
      "We organize medical camps, preventive care workshops, and health awareness drives, ensuring access to basic healthcare for all.",
    impact:
      "350+ health camps benefiting thousands in slum communities and rural pockets.",
    whyItMatters:
      "Healthy individuals are the building blocks of healthy communities.",
  },
  {
    icon: <Wrench className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "Skill Development & Livelihoods",
    image: "/images/cause/27.webp",
    whatWeDo:
      "We provide vocational training for youth and women, from tailoring and handicrafts to computer skills and small business mentoring.",
    impact:
      "Over 200 women and young adults have secured sustainable livelihoods.",
    whyItMatters:
      "Empowering people with skills creates independence and dignity.",
  },
  {
    icon: <Users className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "Elder Care & Dignity",
    image: "/images/cause/21.webp",
    whatWeDo:
      "We offer shelter, meals, healthcare, and companionship to abandoned and neglected elders.",
    impact: "300+ elders supported with dignity, love, and care.",
    whyItMatters: "A society is measured by how it treats its most vulnerable.",
  },
  {
    icon: (
      <PawPrint className="h-10 w-10 text-brand-blue dark:text-brand-gold" />
    ),
    title: "Animal Welfare",
    imagePosition: "object-[0%_35%]", // Focus on faces at the top
    image: "/images/cause/4.webp",
    // No imagePosition is set, so it will default to 'object-center'
    whatWeDo:
      "We rescue and rehabilitate stray, abandoned, and injured animals, extending our compassion to all voiceless beings.",
    impact: "100+ animals treated, rehomed, or cared for.",
    whyItMatters: "Compassion extends to all living beings.",
  },
  {
    icon: <Sprout className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "Environment & Sustainability",
    image: "/images/cause/2.webp",
    imagePosition: "object-[0%_20%]", // Manually set to focus on the bottom of the image
    whatWeDo:
      "We run clean-up drives, tree plantations, and awareness campaigns for environmental protection.",
    impact:
      "Hundreds of trees planted and multiple community clean-up drives conducted.",
    whyItMatters:
      "A clean, green environment benefits both people and wildlife.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const MinistriesPage = () => {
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
            Our Causes
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            At MGM Trust, we focus on practical, people-driven solutions that
            address the root causes of poverty, neglect, and social inequality.
            Each program is designed to be inclusive, sustainable, and
            community-led so that real change lasts.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {causesData.map((cause, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="h-full"
            >
              <Card className="flex flex-col h-full bg-white dark:bg-slate-800 border-2 transition-all duration-300 ease-in-out transform overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    // ✨ UPDATED LINE ✨
                    // Dynamically sets the object-position class based on the 'imagePosition' property.
                    // Defaults to 'object-center' if no position is specified.
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                      cause.imagePosition ?? "object-center"
                    }`}
                    alt={cause.title}
                    src={cause.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4 p-3 bg-white/90 dark:bg-slate-900/80 backdrop-blur-sm rounded-full shadow-md">
                    {cause.icon}
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-2xl text-brand-blue-dark dark:text-brand-gold group-hover:text-primary transition-colors">
                    {cause.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col p-6">
                  {/* What We Do */}
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {cause.whatWeDo}
                  </p>

                  {/* Impact Section */}
                  <div className="my-4 p-3 bg-brand-gold-light/20 dark:bg-brand-gold/10 rounded-lg flex items-start space-x-3">
                    <BadgeCheck className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-sm text-brand-blue-dark dark:text-gray-200">
                        Our Impact
                      </h4>
                      <p className="font-medium text-brand-blue dark:text-brand-gold-light text-base">
                        {cause.impact}
                      </p>
                    </div>
                  </div>

                  {/* Why It Matters Section */}
                  <div className="mt-auto pt-4 border-t border-gray-200 dark:border-slate-700">
                    <p className="text-sm italic text-gray-500 dark:text-gray-400">
                      "{cause.whyItMatters}"
                    </p>
                  </div>

                  <Button
                    asChild
                    variant="default"
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold mt-4"
                  >
                    <Link
                      to="/donate#donate-form"
                      className="flex items-center justify-center"
                    >
                      <Gift className="h-5 w-5 mr-2" /> Donate
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8">
          <ChurchCard link="/church" image="/images/church/church.jpg" />
        </div>
      </div>
    </div>
  );
};

export default MinistriesPage;
