import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

/* ── 3D Tilt Card Component ──────────────────── */
const TiltCard = ({ children, className }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      <div style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </motion.div>
  );
};

const Work = () => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  return (
    <section id="work" className="section-padding relative overflow-hidden">
      {/* Smooth top/bottom fade */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#06060e] to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#06060e] to-transparent pointer-events-none z-0" />
      {/* Decorative orbs */}
      <div className="absolute top-40 left-1/4 w-96 h-96 bg-[#ec4899]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#8b5cf6]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center space-x-4 mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Some Things I've Built
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-[#ec4899]/30 to-transparent" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{ perspective: "1200px" }}
        >
          {portfolioData.projects.map((project, index) => (
            <motion.div key={index} variants={cardVariants}>
              <TiltCard
                className="glow-border glass rounded-2xl overflow-hidden group flex flex-col h-full cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060e] via-[#06060e]/30 to-transparent opacity-70 group-hover:opacity-40 transition-all duration-500" />
                  
                  {/* Floating action icons */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                    >
                      <FaGithub size={14} />
                    </a>
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                    >
                      <FaExternalLinkAlt size={12} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#a78bfa] group-hover:to-[#ec4899] transition-all duration-500">
                    {project.title}
                  </h3>
                  <p className="text-accent/60 text-sm mb-5 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t, idx) => (
                      <span 
                        key={idx} 
                        className="text-[11px] font-mono text-[#a78bfa] bg-[#8b5cf6]/10 border border-[#8b5cf6]/15 px-2.5 py-1 rounded-full transition-colors duration-300 group-hover:bg-[#8b5cf6]/20 group-hover:border-[#8b5cf6]/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
