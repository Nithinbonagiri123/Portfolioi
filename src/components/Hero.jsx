import { Suspense, lazy } from 'react';
import { fireConfetti } from '../utils/confetti';
import { Climber, CloudBlob } from './Mountains';

// Lazy-load the 3D scene so the hero text paints first and the Three.js bundle
// is fetched in parallel rather than blocking the initial render.
const Mountain3D = lazy(() => import('./Mountain3D'));

export default function Hero() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Sun glow — pulses */}
      <div
        className="sun-glow absolute pointer-events-none"
        style={{
          left: '50%',
          top: '62%',
          width: '110vw',
          height: '110vw',
          maxWidth: '1400px',
          maxHeight: '1400px',
          background:
            'radial-gradient(circle, rgba(232, 200, 154, 0.55) 0%, rgba(212, 165, 116, 0.18) 30%, transparent 60%)',
        }}
      />

      {/* Drifting clouds — back layer (high altitude, slow & wide) */}
      <div className="absolute pointer-events-none" style={{ top: '14%', left: 0, right: 0, height: '90px', color: '#1a2030' }}>
        <CloudBlob variant={2} className="cloud-2 absolute" style={{ width: '380px', height: '90px', top: 0 }} />
      </div>
      <div className="absolute pointer-events-none" style={{ top: '24%', left: 0, right: 0, height: '70px', color: '#141a28' }}>
        <CloudBlob variant={3} className="cloud-3 absolute" style={{ width: '260px', height: '70px', top: 0, opacity: 0.7 }} />
      </div>

      {/* Twinkle stars (high atmosphere) */}
      <Star x="12%" y="8%"  delay={0} />
      <Star x="78%" y="12%" delay={1.2} />
      <Star x="42%" y="6%"  delay={0.6} />
      <Star x="62%" y="18%" delay={2.1} />
      <Star x="22%" y="22%" delay={1.7} />
      <Star x="88%" y="6%"  delay={0.3} />

      {/* 3D low-poly mountain — Three.js, anchored to bottom of hero */}
      <div className="absolute left-0 right-0 bottom-0 pointer-events-none" style={{ height: '70%', zIndex: 1 }}>
        <Suspense fallback={null}>
          <Mountain3D />
        </Suspense>
        {/* Climber on a peak — overlay in HTML space */}
        <Climber
          className="absolute"
          style={{ width: '52px', height: '70px', left: '54%', bottom: '38%', zIndex: 2 }}
        />
      </div>

      {/* Drifting cloud — front layer (low altitude, fast) */}
      <div className="absolute pointer-events-none" style={{ bottom: '24%', left: 0, right: 0, height: '60px', color: 'rgba(212, 165, 116, 0.25)' }}>
        <CloudBlob variant={1} className="cloud-1 absolute" style={{ width: '320px', height: '60px', top: 0 }} />
      </div>

      {/* Hero content */}
      <div className="relative px-6 sm:px-12 pt-12 sm:pt-16 pb-32" style={{ zIndex: 4 }}>
        <div className="grid grid-cols-12 gap-6 mb-12">
          <div className="col-span-12 sm:col-span-6 mono text-[11px] tracking-[0.3em] uppercase" style={{ color: 'var(--gold)' }}>
            <span className="opacity-60">001 /</span> Engineered at altitude
          </div>
          <div className="col-span-12 sm:col-span-6 sm:text-right mono text-[11px] tracking-[0.3em] uppercase opacity-60">
            Available · Spring 2026
          </div>
        </div>

        <h1 className="display hero-title text-[18vw] sm:text-[15vw] leading-[0.85] mb-12">
          <span className="block" style={{ color: 'var(--cream)' }}>FULL STACK</span>
          <span
            className="block italic"
            style={{
              background: 'linear-gradient(90deg, var(--gold-light) 0%, var(--gold) 40%, var(--gold-deep) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            at altitude
            <span
              onClick={(e) => fireConfetti(e.clientX, e.clientY)}
              className="interactive inline-block ml-4 not-italic"
              style={{ color: 'var(--gold)', WebkitTextFillColor: 'var(--gold)' }}
              title="click me"
            >
              ✦
            </span>
          </span>
        </h1>

        <div className="grid grid-cols-12 gap-6 mt-20 sm:mt-32">
          <div className="col-span-12 lg:col-span-5">
            <p className="serif text-2xl sm:text-3xl leading-[1.2]" style={{ color: 'var(--cream)' }}>
              Production web apps,
              <span className="italic" style={{ color: 'var(--gold-light)' }}> shipped on AWS</span>
              {' '}— from the architecture down to the deploy.
            </p>
          </div>
          <div
            className="col-span-12 lg:col-span-4 lg:col-start-8 flex flex-col gap-3 mono text-xs leading-relaxed"
            style={{ color: 'var(--silver)' }}
          >
            <p className="opacity-90">
              Three years building enterprise CRMs, hybrid cloud security, and SMB cloud
              engagements. Currently leading the build of Abbey Blue's CRM in Dublin.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <a href="#contact" className="btn btn-primary">Get in touch →</a>
              <a href="#work" className="btn">Selected work ↓</a>
            </div>
          </div>
        </div>
      </div>

      {/* Altitude indicator (decorative — bottom-right) */}
      <div
        className="absolute bottom-6 right-6 sm:right-12 mono text-[10px] tracking-[0.25em] uppercase pointer-events-none hidden sm:block"
        style={{ color: 'var(--gold-light)', zIndex: 5 }}
      >
        <div className="flex items-center gap-2 opacity-80">
          <span className="inline-block w-8 h-px" style={{ background: 'var(--gold)' }} />
          <span>53.34°N · 6.26°W</span>
        </div>
        <div className="opacity-60 mt-1">Altitude · ∞</div>
      </div>
    </section>
  );
}

function Star({ x, y, delay = 0 }) {
  return (
    <span
      className="star absolute pointer-events-none"
      style={{
        left: x,
        top: y,
        width: '3px',
        height: '3px',
        background: 'var(--cream)',
        borderRadius: '50%',
        boxShadow: '0 0 6px rgba(232, 200, 154, 0.8)',
        animationDelay: `${delay}s`,
      }}
    />
  );
}
