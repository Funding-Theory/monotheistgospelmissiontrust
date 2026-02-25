import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const Footer = () => {
  const { toast } = useToast();
  const currentYear = new Date().getFullYear();
  const logoUrl = "images/logo.png";

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
        variant: "default",
      });
      e.target.reset();
    } else {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-brand-blue-dark to-slate-900 text-gray-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <img
                src={logoUrl}
                alt="MGM Foundation Logo"
                className="h-10 w-10 mr-2 rounded-full"
              />
              <h3 className="text-xl font-bold text-brand-gold">
                MGM Foundation
              </h3>
            </div>
            <p className="text-sm text-gray-300">
              Spreading love, faith, and hope to communities near and far. Join
              us in our mission.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-brand-gold">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="hover:text-brand-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/ministries"
                  className="hover:text-brand-gold transition-colors"
                >
                  Ministries
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="hover:text-brand-gold transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  to="/donate"
                  className="hover:text-brand-gold transition-colors"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-brand-gold">
              Connect With Us
            </h4>
            <div className="flex space-x-4 mb-4">
              <a
                href="https://www.facebook.com/share/17jw3yBKRg/"
                className="hover:text-brand-gold transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://www.instagram.com/mgmission_?brid=133ekIogxhOsnoFE5P0poA#"
                className="hover:text-brand-gold transition-colors"
              >
                <Instagram size={24} />
              </a>
              {/* <a
                href="https://youtube.com/@btc-family25"
                className="hover:text-brand-gold transition-colors"
              >
                <Youtube size={24} />
              </a> */}
            </div>
            <div className="space-y-2 text-sm">
              <p className="flex items-center">
                <Mail size={18} className="mr-2 text-brand-gold" />
                <a
                  href="mailto:monotheistgospelmissiontrust@gmail.com"
                  className="hover:underline"
                >
                  monotheistgospelmissiontrust@gmail.com
                </a>
              </p>

              <p className="flex items-center">
                <Phone size={18} className="mr-2 text-brand-gold" />
                <a href="tel:+919485010488" className="hover:underline">
                  +91 94850 10488
                </a>
              </p>
            </div>
          </div>

          {/* <div>
            <h4 className="text-lg font-semibold mb-4 text-brand-gold">
              Newsletter
            </h4>
            <p className="text-sm mb-3 text-gray-300">
              Stay updated with our latest news and events.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-2"
            >
              <Input
                type="email"
                name="email"
                placeholder="Your email address"
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-brand-gold focus:border-brand-gold"
              />
              <Button
                type="submit"
                variant="default"
                className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold"
              >
                Subscribe
              </Button>
            </form>
          </div> */}
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} MGM Foundation. All Rights Reserved.</p>
          <p>Designed by Animesh Kumar Singh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
