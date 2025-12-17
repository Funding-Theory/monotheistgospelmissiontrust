import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Church } from "lucide-react";
// Assuming you have a standard Button component, otherwise use standard html button with brand classes
import { Button } from "@/components/ui/button";

const ChurchCard = ({
  name = "Baptist Trinity Church",
  description = "A welcoming community dedicated to worship, fellowship, and service. Join us for our weekly services and community outreach programs.",
  image = null, // e.g., "https://images.unsplash.com/photo-1548625361-bd8a466d900b?auto=format&fit=crop&q=80&w=800"
  link = "/church-details",
  index = 0, // for staggered animations
}) => {
  // Animation variant consistent with other sections
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: index * 0.1 },
  };

  return (
    <motion.div
      variants={fadeInUp}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="group flex flex-col md:flex-row bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700/50">
        {/* --- Left Side: Image Container --- */}
        <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
          {/* Image with zoom effect on hover */}
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-[15rem] object-cover object-top transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            // Stylish Placeholder
            <div className="w-full h-full bg-gray-100 dark:bg-slate-700 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 transition-transform duration-700 group-hover:scale-105">
              <Church size={48} className="mb-2 opacity-50" />
              <span className="text-sm font-medium">No photo available</span>
            </div>
          )}
          {/* Subtle gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* --- Right Side: Content Area --- */}
        <div className="flex flex-col justify-between p-6 md:p-8 w-full md:w-3/5">
          <div>
            <h3 className="text-2xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-3 group-hover:text-brand-blue transition-colors">
              {name}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3 md:line-clamp-none">
              {description}
            </p>
          </div>

          {/* Button Section */}
          <div className="mt-6 flex justify-start md:justify-end">
            <Button
              asChild
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold shadow-sm hover:shadow-md transition-all gap-2"
            >
              <Link to={link}>
                Visit Church <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChurchCard;
