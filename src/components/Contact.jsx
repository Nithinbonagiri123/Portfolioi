import { Reveal } from './Reveal';
import { MountainRange, Climber, CloudBlob } from './Mountains';

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden" style={{ minHeight: '90vh' }}>
      {/* Sun glow — pulses */}
      <div
        className="sun-glow absolute pointer-events-none"
        style={{
          left: '50%',
          top: '70%',
          width: '90vw',
          height: '90vw',
          maxWidth: '1200px',
          maxHeight: '1200px',
          background: 'radial-gradient(circle, rgba(232, 200, 154, 0.45) 0%, rgba(212, 165, 116, 0.12) 30%, transparent 60%)',
        }}
      />

      {/* Drifting clouds */}
      <div className="absolute pointer-events-none" style={{ top: '12%', left: 0, right: 0, height: '80px', color: '#1a2030' }}>
        <CloudBlob variant={2} className="cloud-2 absolute" style={{ width: '420px', height: '80px', top: 0, opacity: 0.7 }} />
      </div>
      <div className="absolute pointer-events-none" style={{ top: '40%', left: 0, right: 0, height: '70px', color: 'rgba(212, 165, 116, 0.2)' }}>
        <CloudBlob variant={1} className="cloud-1 absolute" style={{ width: '320px', height: '70px', top: 0 }} />
      </div>

      {/* Mountain range — anchored to bottom */}
      <div className="absolute left-0 right-0 bottom-0 pointer-events-none" style={{ height: '50%' }}>
        <MountainRange className="absolute inset-0 w-full h-full" />
        {/* Two climbers — different peaks */}
        <Climber
          className="absolute"
          style={{ width: '50px', height: '70px', left: '28%', bottom: '48%' }}
        />
        <Climber
          className="absolute"
          style={{ width: '38px', height: '54px', left: '68%', bottom: '40%', opacity: 0.7 }}
        />
      </div>

      {/* Twinkling stars */}
      <Star x="14%"  y="6%"  delay={0.2} />
      <Star x="84%"  y="10%" delay={1.4} />
      <Star x="46%"  y="4%"  delay={0.7} />

      <div className="relative px-6 sm:px-12 py-24 sm:py-32 grid grid-cols-12 gap-6" style={{ zIndex: 4 }}>
        <div className="col-span-12 lg:col-span-5">
          <div className="mono text-[11px] tracking-[0.3em] uppercase mb-8" style={{ color: 'var(--gold)' }}>
            <span className="opacity-60">007 /</span> Contact
          </div>
          <Reveal>
            <h2 className="display section-title text-6xl sm:text-7xl lg:text-8xl leading-[0.9] mb-12">
              Let's
              <br/>
              <span className="italic" style={{ color: 'var(--gold-light)' }}>build</span> your
              <br/>
              project.
            </h2>
          </Reveal>
          <p className="mono text-sm leading-[1.8] max-w-md" style={{ color: 'var(--silver)' }}>
            Currently taking on senior full-stack roles and focused freelance engagements. Based in Dublin · Stamp 1G · no sponsorship required.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 mt-12 lg:mt-24 flex flex-col gap-px" style={{ background: 'var(--line)' }}>
          <Channel
            label="Email"
            value="bonagirinithin2002@gmail.com"
            href="mailto:bonagirinithin2002@gmail.com"
            highlight
          />
          <Channel
            label="Phone"
            value="+353 87 002 5959"
            href="tel:+353870025959"
          />
          <Channel
            label="LinkedIn"
            value="/in/nithinbonagiri"
            href="https://www.linkedin.com/in/nithinbonagiri"
            external
          />
          <Channel
            label="GitHub"
            value="@Nithinbonagiri123"
            href="https://github.com/Nithinbonagiri123"
            external
          />
        </div>
      </div>
    </section>
  );
}

function Star({ x, y, delay = 0 }) {
  return (
    <span
      className="star absolute pointer-events-none"
      style={{
        left: x, top: y,
        width: '3px', height: '3px',
        background: 'var(--cream)',
        borderRadius: '50%',
        boxShadow: '0 0 6px rgba(232, 200, 154, 0.8)',
        animationDelay: `${delay}s`,
      }}
    />
  );
}

function Channel({ label, value, href, external, highlight }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="interactive group flex items-center justify-between gap-6 px-6 sm:px-8 py-7"
      style={{ background: 'var(--bg)' }}
    >
      <div>
        <div className="mono text-[10px] tracking-[0.3em] uppercase opacity-60 mb-2">{label}</div>
        <div
          className="serif text-xl sm:text-2xl break-all"
          style={{ color: highlight ? 'var(--gold-light)' : 'var(--cream)' }}
        >
          {value}
        </div>
      </div>
      <span
        className="mono text-xl flex-shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        style={{ color: 'var(--gold)' }}
      >
        ↗
      </span>
    </a>
  );
}
