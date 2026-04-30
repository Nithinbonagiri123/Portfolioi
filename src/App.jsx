import Cursor from './components/Cursor';
import MeshBackground from './components/MeshBackground';
import Marquee from './components/Marquee';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Work from './components/Work';
import Stack from './components/Stack';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const TOP_MARQUEE =
  '★ FULL STACK ENGINEER ★ AVAILABLE FOR HIRE ★ DUBLIN, IRELAND ★ REACT · NODE.JS · AWS ★ STAMP 1G ★ FULL STACK ENGINEER ★ AVAILABLE FOR HIRE ★ DUBLIN, IRELAND ★ REACT · NODE.JS · AWS ★ STAMP 1G ★';

const BOTTOM_MARQUEE =
  '☆ AVAILABLE FOR HIRE ☆ DUBLIN ☆ FULL STACK ☆ AWS ☆ NEXT.JS ☆ NODE.JS ☆ TERRAFORM ☆ AVAILABLE FOR HIRE ☆ DUBLIN ☆ FULL STACK ☆ AWS ☆ NEXT.JS ☆ NODE.JS ☆ TERRAFORM ☆';

export default function App() {
  return (
    <>
      <MeshBackground />
      <Cursor />

      <div className="relative" style={{ zIndex: 2 }}>
        <Marquee
          text={TOP_MARQUEE}
          background="var(--neon-yellow)"
          color="var(--ink)"
          borderColor="var(--ink)"
        />

        <Nav />
        <Hero />
        <Stats />
        <Work />
        <Stack />
        <About />
        <Contact />
        <Footer />

        <Marquee
          text={BOTTOM_MARQUEE}
          background="var(--neon-pink)"
          color="var(--paper)"
          borderColor="var(--ink)"
          borderTop
        />
      </div>
    </>
  );
}
