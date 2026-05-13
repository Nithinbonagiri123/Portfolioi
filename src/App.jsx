import SmoothScroll from './components/SmoothScroll';
import Cursor from './components/Cursor';
import Atmosphere from './components/Atmosphere';
import BrowserTabs from './components/BrowserTabs';
import Marquee from './components/Marquee';
import Nav from './components/Nav';
import Hero from './components/Hero';
import AboutSticky from './components/AboutSticky';
import Work from './components/Work';
import Approach from './components/Approach';
import Stack from './components/Stack';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const TOP_TICKER = [
  'Engineered at altitude',
  'Available · Dublin, IE',
  'React · Node.js · AWS',
  'Stamp 1G · No sponsorship',
  'Open to senior roles',
];

const CLIENT_TICKER = [
  'Abbey Blue Group',
  'Confidence built across 8 SMB clients',
  'Logistics · Retail · Digital',
  'Hybrid cloud security · Zero-trust',
  'Three years shipping production AWS',
];

export default function App() {
  return (
    <>
      <Atmosphere />
      <SmoothScroll />
      <Cursor />

      <div className="relative" style={{ zIndex: 2 }}>
        <BrowserTabs />
        <Marquee items={TOP_TICKER} divider="✦" tone="gold" />
        <Nav />
        <Hero />
        <AboutSticky />
        <Marquee items={CLIENT_TICKER} divider="◆" tone="cream" />
        <Work />
        <Approach />
        <Stack />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
