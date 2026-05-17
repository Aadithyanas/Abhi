import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const [focusedField, setFocusedField] = useState(null);

  const contactItems = [
    { icon: FaEnvelope, label: 'Email', value: portfolioData.contact.email, color: '#8b5cf6' },
    { icon: FaPhoneAlt, label: 'Phone', value: portfolioData.contact.phone, color: '#ec4899' },
    { icon: FaMapMarkerAlt, label: 'Location', value: portfolioData.contact.location, color: '#f59e0b' },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  return (
    <section id="contact" className="section-padding mb-20 relative overflow-hidden">
      {/* Smooth top fade */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#06060e] to-transparent pointer-events-none z-0" />
      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8b5cf6]/10 rounded-full blur-[150px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#ec4899]/8 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="flex items-center space-x-4 mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Get In Touch
          </h2>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-[#f59e0b]/30 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Let's Talk<span className="shimmer-text">!</span>
            </h3>
            <p className="text-accent/60 leading-relaxed mb-10 max-w-md text-lg">
              I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-5"
            >
              {contactItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex items-center space-x-4 group cursor-pointer"
                >
                  <div
                    className="w-14 h-14 rounded-2xl glass flex items-center justify-center transition-all duration-500 group-hover:shadow-lg group-hover:scale-110"
                    style={{
                      '--tw-shadow-color': `${item.color}33`,
                    }}
                  >
                    <item.icon className="text-lg" style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-accent/40 text-xs font-mono uppercase tracking-wider">{item.label}</p>
                    <p className="text-white font-medium mt-0.5">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="relative"
          >
            {/* Gradient border wrapper */}
            <div className="p-[1px] rounded-3xl bg-gradient-to-br from-[#8b5cf6]/30 via-transparent to-[#ec4899]/30">
              <div className="glass p-8 md:p-10 rounded-3xl relative overflow-hidden">
                {/* Internal glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#8b5cf6]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <form className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-accent/40 text-[11px] font-mono uppercase tracking-widest ml-1">Your Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full bg-white/[0.03] border rounded-xl px-5 py-3.5 text-white placeholder-white/20 outline-none transition-all duration-500 ${
                          focusedField === 'name'
                            ? 'border-[#8b5cf6]/50 shadow-[0_0_20px_rgba(139,92,246,0.15)]'
                            : 'border-white/5 hover:border-white/15'
                        }`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-accent/40 text-[11px] font-mono uppercase tracking-widest ml-1">Email</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com"
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full bg-white/[0.03] border rounded-xl px-5 py-3.5 text-white placeholder-white/20 outline-none transition-all duration-500 ${
                          focusedField === 'email'
                            ? 'border-[#ec4899]/50 shadow-[0_0_20px_rgba(236,72,153,0.15)]'
                            : 'border-white/5 hover:border-white/15'
                        }`}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-accent/40 text-[11px] font-mono uppercase tracking-widest ml-1">Message</label>
                    <textarea 
                      rows="5"
                      placeholder="Tell me about your project..."
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full bg-white/[0.03] border rounded-xl px-5 py-3.5 text-white placeholder-white/20 outline-none transition-all duration-500 resize-none ${
                        focusedField === 'message'
                          ? 'border-[#f59e0b]/50 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                          : 'border-white/5 hover:border-white/15'
                      }`}
                    ></textarea>
                  </div>
                  <button 
                    type="button"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#8b5cf6] via-[#ec4899] to-[#f59e0b] text-white font-bold text-lg hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
