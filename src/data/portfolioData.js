import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';

export const portfolioData = {
  name: "Abhinandhana",
  role: "Frontend Developer & Tech Enthusiast",
  intro: "I build pixel-perfect, responsive, and high-performance web applications with a focus on user experience and modern design aesthetics.",
  socials: [
    { icon: FaGithub, url: "https://github.com/", name: "GitHub" },
    { icon: FaLinkedin, url: "https://linkedin.com/", name: "LinkedIn" },
    { icon: FaTwitter, url: "https://twitter.com/", name: "Twitter" },
    { icon: FaEnvelope, url: "mailto:hello@example.com", name: "Email" },
  ],
  education: [
    {
      course: "Bachelor of Technology in Computer Science",
      school: "Example University of Technology",
      year: "2020 - 2024",
      description: "Specialized in Web Technologies and Artificial Intelligence. Graduated with honors."
    },
    {
      course: "Higher Secondary Education",
      school: "City High School",
      year: "2018 - 2020",
      description: "Focused on Physics, Chemistry, and Mathematics."
    }
  ],
  projects: [
    {
      title: "LeadFlow CRM",
      description: "A comprehensive lead management system with real-time analytics and dynamic dashboard.",
      tech: ["React", "Tailwind", "Node.js", "MongoDB"],
      github: "https://github.com/",
      demo: "https://demo.com/",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60"
    },
    {
      title: "Jewelry E-commerce",
      description: "Full-featured online store with secure authentication and real-time cart notifications.",
      tech: ["React", "Context API", "Tailwind", "Supabase"],
      github: "https://github.com/",
      demo: "https://demo.com/",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop&q=60"
    },
    {
      title: "Techzora Brand Portal",
      description: "A dynamic branding portal with context-aware assets and service filtering.",
      tech: ["Vite", "React", "Framer Motion"],
      github: "https://github.com/",
      demo: "https://demo.com/",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60"
    }
  ],
  contact: {
    email: "aadithyan@example.com",
    phone: "+91 98765 43210",
    location: "Kerala, India"
  }
};
