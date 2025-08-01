import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import { Users, BookOpen, Heart, Globe, Music, Coffee } from "lucide-react";

const ministries = [
  {
    icon: <Users className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "📚 Education for All",
    image: "/images/3.jpg",
    description:
      "We work to bridge learning gaps by supporting underprivileged children through tuition centers, school enrollment drives, and access to learning resources.",
  },
  {
    icon: (
      <BookOpen className="h-10 w-10 text-brand-blue dark:text-brand-gold" />
    ),
    title: "🏥 Community Health & Wellness",
    description:
      "Through health camps, awareness programs, and elder care initiatives, we aim to improve access to basic healthcare and preventive education.",
    image: "/images/4.jpg",
  },
  {
    icon: <Heart className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "🧵 Skill Development & Livelihoods",
    image: "/images/4.jpg",
    description:
      "We empower youth and women with training in vocational skills, digital literacy, and entrepreneurship—helping them build independent, sustainable futures.",
  },
  {
    icon: <Globe className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "🏘️ Urban Slum Development",
    description:
      "We support marginalized families living in slum areas with housing assistance, sanitation efforts, and infrastructure advocacy.",
    image: "/images/3.jpg",
  },
  {
    icon: <Music className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "👵 Care for the Elderly",
    image: "/images/4.jpg",
    description:
      "We provide emotional, medical, and social support to senior citizens, many of whom are abandoned or neglected, ensuring they age with dignity.",
  },
  {
    icon: <Coffee className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "🌱 Environment & Sustainability",
    image: "/images/4.jpg",
    description:
      "We promote clean living, tree plantations, and community-led waste management efforts—because social change must include environmental care.",
    image: "/images/13.jpg",
  },
  {
    icon: <Coffee className="h-10 w-10 text-brand-blue dark:text-brand-gold" />,
    title: "🐾 Animal Welfare",
    description:
      "We extend our compassion to voiceless beings by caring for stray animals, supporting rescue and rehabilitation, and promoting awareness around kindness and responsible pet care.",
    image: "/images/13.jpg",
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
            At Monotheist Gospel Mission Trust, we are committed to addressing
            the real and urgent needs of our communities. Our work spans a wide
            range of social issues, all driven by the belief that every human
            being deserves dignity, opportunity, and support.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ministries.map((ministry, index) => (
            <motion.custom
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="h-full"
            >
              <Card className="flex flex-col h-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt={ministry.title}
                    src={ministry.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 left-4 p-3 bg-white/80 dark:bg-slate-700/80 rounded-full shadow-md">
                    {ministry.icon}
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-2xl text-brand-blue-dark dark:text-brand-gold group-hover:text-primary transition-colors">
                    {ministry.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-gray-600 dark:text-gray-300 mb-3">
                    {ministry.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.custom>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MinistriesPage;
