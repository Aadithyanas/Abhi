import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Education from '../components/Education';
import Work from '../components/Work';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="bg-primary min-h-screen relative">
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
