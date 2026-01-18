import React from "react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import {
  Gift,
  ShieldCheck,
  HeartHandshake,
  Users,
  Heart,
  Target,
  CheckCircle,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Link } from "react-router-dom";

// Data for the "Ways to Help" section
const waysToHelp = [
  {
    icon: <Users size={32} />,
    title: "Volunteer With Us",
    description: "Share your time and talents to make a direct impact.",
    points: [
      "Teach children or train youth in vocational skills.",
      "Assist at health camps, elderly care centers, or animal shelters.",
      "Join environment clean-up drives or plantation events.",
    ],
    buttonText: "Sign Up to Volunteer",
    link: "/contact",
  },
  {
    icon: <Heart size={32} />,
    title: "Donate",
    description:
      "Every contribution helps us reach more people, provide better care, and run more programs.",
    points: [
      "₹1,500 — Sponsor a child’s monthly education.",
      "₹3,000 — Support an elder’s food and medical needs for a month.",
      "₹5,000 — Fund skill training for one woman.",
    ],
    buttonText: "Make a Donation",
    link: "#donate-form", // Anchor link to the form section
  },
  {
    icon: <HeartHandshake size={32} />,
    title: "Partner With Us",
    description: "CSR and corporate collaborations can multiply our impact.",
    points: [
      "Fund specific causes or events.",
      "Provide resources, expertise, or manpower.",
      "Join long-term sustainability projects.",
    ],
    buttonText: "Become a Partner",
    link: "/contact",
  },
  {
    icon: <Target size={32} />,
    title: "Fundraise for a Cause",
    description:
      "Host an event, run a marathon, or create an online campaign to raise funds for a specific project you care about.",
    points: [],
    buttonText: "Start Fundraising",
    link: "/contact",
  },
];

// Data for the "Why Support Matters" section
const whySupportMatters = [
  {
    icon: <ShieldCheck />,
    text: "Every rupee is accounted for and used directly in programs.",
  },
  {
    icon: <Gift />,
    text: "We provide regular updates and impact reports to our donors and partners.",
  },
  {
    icon: <Heart />,
    text: "You become part of a movement that puts dignity, equality, and compassion first.",
  },
];

const DonatePage = () => {
  const { toast } = useToast();

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const handleDonation = async (amount) => {
    // Open Razorpay Checkout
    const options = {
      key: "rzp_test_S33YVVLotH9A1R", // Replace with your Razorpay key_id
      amount: "50000", // Amount is in currency subunits.
      currency: "INR",
      name: "Acme Corp",
      description: "Test Transaction",
      order_id: "order_IluGWxBm9U8zJ8", // This is the order_id created in the backend
      callback_url: "http://localhost:3000/payment-success", // Your success URL
      prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#F37254",
      },
    };

    const rzp = new Razorpay(options);
    rzp.open();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const amount = e.target.amount.value;
    if (amount && parseFloat(amount) > 0) {
      handleDonation(parseFloat(amount));
    } else {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount.",
        variant: "destructive",
      });
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <div className="bg-gradient-to-br from-brand-blue-light via-brand-background to-brand-gold-light dark:from-slate-800 dark:via-slate-900 dark:to-brand-blue-dark py-12 md:py-20">
      <div className="container mx-auto px-6">
        {/* --- Header Section --- */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <HeartHandshake className="mx-auto h-16 w-16 text-brand-blue dark:text-brand-gold mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-brand-blue-dark dark:text-white mb-4">
            Get Involved
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Your support can change lives. Every program we run is powered by
            people like you. Whether you give your time, skills, or resources,
            you become part of a community working for real, lasting change.
          </p>
        </motion.div>

        {/* --- Ways You Can Help Section --- */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-blue-dark dark:text-brand-gold-light mb-12">
            Ways You Can Help
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {waysToHelp.map((item, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <Card className="flex flex-col h-full bg-white dark:bg-slate-800 duration-300 rounded-lg group">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-brand-blue/10 dark:bg-brand-gold/10 rounded-full text-brand-blue dark:text-brand-gold">
                      {item.icon}
                    </div>
                    <CardTitle className="text-2xl text-brand-blue-dark dark:text-brand-gold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow">
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {item.description}
                    </p>
                    {item.points.length > 0 && (
                      <ul className="space-y-2 mb-6 text-gray-700 dark:text-gray-300">
                        {item.points.map((point, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto pt-4">
                      <Button
                        asChild
                        size="lg"
                        className="w-full bg-brand-blue hover:bg-brand-blue-dark dark:bg-brand-gold dark:hover:bg-brand-gold-dark dark:text-brand-blue-dark font-semibold"
                      >
                        <a href={item.link}>{item.buttonText}</a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- Why Your Support Matters Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark dark:text-brand-gold-light mb-8">
            Why Your Support Matters
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {whySupportMatters.map((item, index) => (
              <div
                key={index}
                className="bg-white/50 dark:bg-slate-800/50 p-6 rounded-lg shadow-md"
              >
                <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold mb-4">
                  {item.icon}
                </div>
                <p className="text-gray-700 dark:text-gray-300">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* --- Donation Form Section --- */}
        <motion.div
          id="donate-form"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="scroll-mt-20"
        >
          <Card className="bg-white dark:bg-slate-800 shadow-xl p-6 md:p-8">
            <CardHeader>
              <CardTitle className="text-3xl text-brand-blue-dark dark:text-brand-gold">
                Make a Secure Donation
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-400">
                Choose a preset amount or enter a custom one. Your support is
                deeply appreciated.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                  {[1500, 3000, 5000].map((amount) => (
                    <Button
                      key={amount}
                      type="button"
                      variant="outline"
                      className="text-lg py-6 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white dark:border-brand-gold dark:text-brand-gold dark:hover:bg-brand-gold dark:hover:text-brand-blue-dark"
                      onClick={() =>
                        (document.getElementById("customAmount").value = amount)
                      }
                    >
                      ₹{amount}
                    </Button>
                  ))}
                </div>
                <div>
                  <Label
                    htmlFor="customAmount"
                    className="text-lg font-medium text-gray-700 dark:text-gray-300"
                  >
                    Or Enter Custom Amount (₹)
                  </Label>
                  <Input
                    id="customAmount"
                    name="amount"
                    type="number"
                    placeholder="e.g., 2000"
                    className="mt-2 text-lg p-3 bg-gray-50 dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:ring-brand-gold focus:border-brand-gold"
                    min="1"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-lg py-3 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold"
                >
                  Donate Securely
                  <Gift className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-xs text-center text-gray-500 dark:text-gray-400 flex items-center justify-center">
                  <ShieldCheck size={14} className="mr-1 text-green-600" />{" "}
                  Secure payment processing.
                </p>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* --- Final CTA Text --- */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-xl font-semibold text-brand-blue-dark dark:text-brand-gold-light">
            📩 Join us today — because change begins with you.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default DonatePage;
