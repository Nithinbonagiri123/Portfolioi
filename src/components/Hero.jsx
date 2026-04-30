import DraggableSticker from './DraggableSticker';
import { fireConfetti } from '../utils/confetti';

export default function Hero() {
  const handleEasterEgg = (e) => fireConfetti(e.clientX, e.clientY);

  return (
    <section className="px-4 sm:px-12 py-12 sm:py-24 relative">
      <div className="hidden lg:block">
        <DraggableSticker initialX={1100} initialY={100} color="var(--neon-teal)" rotation={-8}>
          ↓ DRAG ME ↓
        </DraggableSticker>
        <DraggableSticker initialX={1180} initialY={300} color="var(--neon-pink)" rotation={6}>
          HIRE ME
        </DraggableSticker>
        <DraggableSticker initialX={1080} initialY={460} color="var(--neon-yellow)" rotation={-4}>
          ★ DUBLIN ★
        </DraggableSticker>
      </div>

      <div className="mono text-sm mb-6" style={{ color: 'var(--neon-teal)' }}>
        [ 01 / INTRO ]
      </div>

      <h1
        className="display hero-title text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.85] mb-8"
        style={{ color: 'var(--paper)' }}
      >
        FULL<br />
        STACK<br />
        <span
          style={{
            background: 'linear-gradient(90deg, var(--neon-purple), var(--neon-pink), var(--neon-orange))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          ENGINEER
        </span>
        <span
          onClick={handleEasterEgg}
          className="interactive inline-block ml-4"
          title="click me"
          style={{ color: 'var(--neon-yellow)' }}
        >
          ★
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-16">
        <div className="brutal-light p-6" style={{ background: 'var(--neon-purple)' }}>
          <div className="mono text-xs mb-2" style={{ color: 'var(--paper)', opacity: 0.85 }}>STATUS</div>
          <div className="display text-2xl mb-1">AVAILABLE</div>
          <div className="mono text-sm" style={{ opacity: 0.85 }}>For full stack &amp; cloud roles</div>
        </div>

        <div className="brutal-light p-6" style={{ background: 'var(--neon-teal)', color: 'var(--ink)' }}>
          <div className="mono text-xs mb-2" style={{ opacity: 0.7 }}>LOCATION</div>
          <div className="display text-2xl mb-1">DUBLIN, IE</div>
          <div className="mono text-sm">Stamp 1G · No sponsorship</div>
        </div>

        <div className="brutal-light p-6" style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
          <div className="mono text-xs mb-2" style={{ opacity: 0.7 }}>BUILDING</div>
          <div className="display text-xl leading-tight mb-1">PRODUCTION WEB APPS ON AWS</div>
          <div className="mono text-sm">React · Node.js · Terraform</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mt-12">
        <a
          href="mailto:bonagirinithin2002@gmail.com"
          className="interactive brutal display text-lg px-8 py-4"
          style={{ background: 'var(--neon-pink)', color: 'var(--paper)' }}
        >
          GET IN TOUCH →
        </a>
        <a
          href="Nithin_Bonagiri_CV.pdf"
          className="interactive brutal-light mono font-bold px-8 py-4"
          style={{ background: 'transparent', color: 'var(--paper)' }}
        >
          DOWNLOAD CV ↓
        </a>
        <a
          href="https://github.com/Nithinbonagiri123"
          target="_blank"
          rel="noopener noreferrer"
          className="interactive brutal-light mono font-bold px-8 py-4"
          style={{ background: 'transparent', color: 'var(--paper)' }}
        >
          GITHUB ↗
        </a>
      </div>
    </section>
  );
}
