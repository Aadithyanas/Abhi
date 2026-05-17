import React from 'react';
import { motion } from 'framer-motion';
import { FaChevronUp } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-10 overflow-hidden">
      {/* Top gradient divider */}
   

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#8b5cf6]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 flex flex-col items-center relative z-10">
        {/* Logo */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold gradient-text mb-8"
        >
          AD.
        </motion.p>

        {/* Socials */}
        <div className="flex space-x-4 mb-10">
          {portfolioData.socials.map((social, idx) => (
            <motion.a 
              key={idx}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="w-11 h-11 rounded-full glass flex items-center justify-center text-accent/50 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-110 transition-all duration-500"
            >
              <social.icon size={18} />
            </motion.a>
          ))}
        </div>

        <p className="text-accent/30 text-sm font-mono text-center mb-10">
          Designed & Built by {portfolioData.name} © {new Date().getFullYear()}
        </p>

        {/* Back to top */}
        <motion.button 
          onClick={scrollToTop}
          whileHover={{ y: -3, scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#ec4899] flex items-center justify-center text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]"
          title="Back to Top"
        >
          <FaChevronUp />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
