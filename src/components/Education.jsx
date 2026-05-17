import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, rotateX: -5 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.7,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  return (
    <section id="education" className="section-padding relative overflow-hidden">
      {/* Smooth top/bottom fade */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#06060e] to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#06060e] to-transparent pointer-events-none z-0" />
      {/* Decorative orb */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-[#8b5cf6]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-60 h-60 bg-[#ec4899]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center space-x-4 mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Education
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-[#8b5cf6]/30 to-transparent" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {portfolioData.education.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="card-3d glow-border glass p-8 rounded-2xl relative group transition-all duration-500"
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-gradient-to-b from-[#8b5cf6] via-[#ec4899] to-[#f59e0b] opacity-0 group-hover:opacity-100 transition-all duration-500" />
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#a78bfa] group-hover:to-[#ec4899] transition-all duration-500">
                    {item.course}
                  </h3>
                  <p className="text-[#a78bfa] font-medium mt-1">{item.school}</p>
                </div>
                <span className="text-accent/40 font-mono text-sm mt-2 md:mt-0 bg-[#8b5cf6]/10 px-3 py-1 rounded-full">
                  {item.year}
                </span>
              </div>
              
              <p className="text-accent/70 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
