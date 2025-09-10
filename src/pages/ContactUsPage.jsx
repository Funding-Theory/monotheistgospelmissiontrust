import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock, ChevronDown } from "lucide-react"; // ChevronDown added for custom dropdown
import { useToast } from "@/components/ui/use-toast";

const ContactUsPage = () => {
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for form submission logic
    toast({
      title: "Message Sent!",
      description:
        "Thank you for contacting us. We will get back to you shortly.",
    });
    e.target.reset();
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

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
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            We’d love to hear from you! Whether you want to volunteer, partner,
            donate, or simply learn more about our work, our team is here to
            help.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left Column: Contact Details */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg h-full">
              <h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold mb-6">
                Contact Information
              </h2>
              <div className="space-y-6 text-gray-700 dark:text-gray-300">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Address</h3>
                    <p>
                      The MGM, 53/A, Timarpur, RBTB Hospital,
                      <br /> Post: GTB NAGAR, PS: Mukherjee Nagar,
                      <br /> District: North West Delhi, DELHI – 110009.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Phone</h3>
                    <a
                      href="tel:+919891881278"
                      className="block hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors"
                    >
                      +91 9891881278
                    </a>
                    <a
                      href="tel:+917996998282"
                      className="block hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors"
                    >
                      +91 7996998282
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <a
                      href="mailto:monotheistgospelmissiontrust@gmail.com"
                      className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors break-all"
                    >
                      monotheistgospelmissiontrust@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-brand-blue dark:text-brand-gold mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg">Office Hours</h3>
                    <p>Monday to Saturday: 9:00 AM – 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg mt-8">
              <h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold mb-4">
                Find Us On The Map
              </h2>
              <div className="aspect-w-16 aspect-h-9 rounded-md overflow-hidden border-2 border-brand-blue/30 dark:border-brand-gold/30">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.5799674018626!2d77.1974896!3d28.7022088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfdf9cdfdfc59%3A0xeebd1b969e3180b7!2sBAPTIST%20TRINITY%20CHURCH!5e0!3m2!1sen!2sin!4v1746816219469!5m2!1sen!2sin"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Map Location"
                ></iframe>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-lg shadow-lg"
          >
            <h2 className="text-2xl font-semibold text-brand-blue-dark dark:text-brand-gold mb-6">
              Quick Contact Form
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Name
                </Label>
                <Input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                />
              </div>
              <div>
                <Label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Email
                </Label>
                <Input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                />
              </div>
              <div>
                <Label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Phone
                </Label>
                <Input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                />
              </div>
              {/* ✨ UPDATED: Native HTML Select Dropdown ✨ */}
              <div>
                <Label
                  htmlFor="reason"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Reason for Contacting
                </Label>
                <div className="relative">
                  <select
                    id="reason"
                    name="reason"
                    required
                    className="w-full appearance-none bg-gray-50 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-gray-300 text-sm rounded-lg focus:ring-brand-gold focus:border-brand-gold block p-2.5 pr-8"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Please select an option
                    </option>
                    <option value="Volunteer">Volunteer</option>
                    <option value="Donate">Donate</option>
                    <option value="Partner">Partner</option>
                    <option value="General Query">General Query</option>
                  </select>
                  <ChevronDown className="h-5 w-5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
                </div>
              </div>
              <div>
                <Label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Your Message
                </Label>
                <Textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  className="w-full bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                />
              </div>
              <div>
                <Button
                  type="submit"
                  className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold py-3 text-lg"
                >
                  Send Message <Send className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
