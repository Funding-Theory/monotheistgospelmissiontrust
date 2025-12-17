import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const navLinks = [
  { to: "/", text: "Home" },
  { to: "/about", text: "About Us" },
  { to: "/causes", text: "Our Causes" },
  { to: "/join-us", text: "Join Us" },
  { to: "/gallery", text: "Gallery" },
  { to: "/contact", text: "Contact Us" },
  // { to: "/church", text: "Church" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const logoUrl =
    "https://storage.googleapis.com/hostinger-horizons-assets-prod/19b5f498-e815-4b6a-b9fa-8c54618bf6c7/fc42fb70f4682fbee6ecbe22757b07c0.png";

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 hover:bg-secondary hover:text-secondary-foreground ${
      isActive
        ? "text-primary bg-primary/10"
        : "text-white hover:text-brand-gold-light"
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300 hover:bg-secondary hover:text-secondary-foreground ${
      isActive
        ? "text-primary bg-primary/10"
        : "text-white hover:text-brand-gold-light"
    }`;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 50, delay: 0.2 }}
      className="bg-gradient-to-r from-brand-blue to-brand-blue-dark shadow-lg sticky top-0 z-50 glassmorphism"
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img
                className="h-12 w-auto mr-3 rounded-full animate-pulseGlow"
                src={logoUrl}
                alt="MGM Foundation Logo"
              />
              <span
                className="text-xl font-bold text-white tracking-tight hidden lg:block"
                style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}
              >
                MGM Foundation
              </span>
              <span
                className="text-lg font-bold text-white tracking-tight block lg:hidden md:hidden"
                style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}
              >
                MGMT
              </span>
              <span
                className="text-lg font-bold text-white tracking-tight hidden md:block lg:hidden"
                style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}
              >
                Monotheist Gospel Mission
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={navLinkClass}
                  target={link.to === "/church" ? "_blank" : "_self"}
                  rel={link.to === "/church" ? "noopener noreferrer" : ""}
                >
                  {link.text}
                </NavLink>
              ))}
              <Button
                asChild
                variant="default"
                className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold ml-2"
              >
                <Link to="/donate" className="flex items-center">
                  <Gift className="h-5 w-5 mr-2" /> Donate
                </Link>
              </Button>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              onClick={toggleMenu}
              className="text-white hover:text-brand-gold"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-brand-blue-dark/95 backdrop-blur-sm"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={mobileNavLinkClass}
                onClick={toggleMenu}
                target={link.to === "/church" ? "_blank" : "_self"}
                rel={link.to === "/church" ? "noopener noreferrer" : ""}
              >
                {link.text}
              </NavLink>
            ))}
            <Button
              asChild
              variant="default"
              className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold"
            >
              <Link
                to="/donate"
                onClick={toggleMenu}
                className="flex items-center justify-center"
              >
                <Gift className="h-5 w-5 mr-2" /> Donate
              </Link>
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
