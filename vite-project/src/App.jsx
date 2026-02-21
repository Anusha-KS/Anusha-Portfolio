import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative w-full overflow-hidden text-white font-poppins selection:bg-cyan-400 selection:text-black">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10 pt-24">
        <Hero />
        <About />
        <Skills />
        {/* <Projects /> */}
        <Contact />
      </main>

      {/* Background Particles Simulation */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-[120px] opacity-30 animate-pulse"></div>
        <div className="absolute top-[60%] right-[10%] w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[150px] opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-[40%] left-[60%] w-80 h-80 bg-pink-500 rounded-full mix-blend-screen filter blur-[130px] opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
}

export default App;
