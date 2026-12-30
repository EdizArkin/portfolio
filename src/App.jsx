import React, { useState } from 'react';
import Sky from './components/Sky';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Academic from './components/Academic';
import TechStack from './components/TechStack';
import Footer from './components/Footer';

function App() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <Sky paused={paused} />
      <Navbar />
      <main>
        <Hero paused={paused} onTogglePause={() => setPaused(!paused)} />
        <div className="shade shade-start">
          <Projects />
          <Experience />
          <Academic />
          <TechStack />
        </div>
      </main>
      <div className="shade pt-8">
        <Footer />
      </div>
    </>
  );
}

export default App;
