import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Highlights from './components/sections/Highlights';
import About from './components/sections/About';
import Team from './components/sections/Team';
import Activities from './components/sections/Activities';
import Achievements from './components/sections/Achievements';
import Events from './components/sections/Events';
import JoinUs from './components/sections/JoinUs';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <Highlights />
        <About />
        <Team />
        <Activities />
        <Achievements />
        <Events />
        <JoinUs />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
