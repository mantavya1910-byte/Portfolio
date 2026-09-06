import { Spotlight } from './components/Spotlight';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Timeline } from './components/Timeline';
import { Projects } from './components/Projects';
import { InterestsGrid } from './components/InterestsGrid';
import { BuilderProfile } from './components/BuilderProfile';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#000000] text-[#f4f4f5] selection:bg-blue-500/20 selection:text-blue-200">
      {/* Background Ambient Spotlight & Constellation Particles */}
      <Spotlight />
      <ParticleCanvas />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-20">
        <Hero />
        <Timeline />
        <Projects />
        <InterestsGrid />
        <BuilderProfile />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
