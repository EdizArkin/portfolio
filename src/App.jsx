import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Academic from './components/Academic';
import TechStack from './components/TechStack';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="sky" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <div className="bg-night/[.94]">
          <Projects />
          <Experience />
          <Academic />
          <TechStack />
        </div>
      </main>
      <div className="bg-night/[.94] pt-8">
        <Footer />
      </div>
    </>
  );
}

export default App;
