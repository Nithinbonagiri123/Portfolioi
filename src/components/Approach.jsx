import { Reveal } from './Reveal';

export default function Approach() {
  return (
    <section id="process" className="section-sand px-6 sm:px-12 py-24 sm:py-32 relative overflow-hidden">
      <div className="mono text-[11px] tracking-[0.3em] uppercase mb-6" style={{ color: 'var(--gold-deep)' }}>
        <span className="opacity-60">004 /</span> The process
      </div>
      <Reveal>
        <h2 className="display section-title text-6xl sm:text-7xl lg:text-8xl mb-16 max-w-4xl leading-[0.9]">
          Built with
          <span className="italic" style={{ color: 'var(--gold-deep)' }}> precision,</span>
          <br/>
          shipped
          <span className="italic" style={{ color: 'var(--gold-deep)' }}> on time.</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <Card
          icon={<RouteIcon />}
          kicker="01 / Architecture-first"
          title="Engineering at altitude"
          body="Every project starts with the system, not the screen. Cloud topology, identity, data flow, and observability are scoped before a single component is built — so what ships scales without rework."
        />
        <Card
          icon={<ShipIcon />}
          kicker="02 / Built to ship"
          title="End-to-end ownership"
          body="Frontend, backend, infrastructure, deploy. I work where the seams used to be — which means fewer hand-offs, fewer regressions, and a single person accountable from architecture to production."
        />
      </div>

      {/* Decorative summit silhouette */}
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        className="absolute left-0 right-0 bottom-0 w-full pointer-events-none"
        style={{ height: '120px', opacity: 0.5 }}
      >
        <path d="M0,200 L0,140 L180,80 L320,160 L500,40 L680,140 L860,60 L1020,150 L1200,90 L1200,200 Z" fill="rgba(10,14,24,0.2)" />
      </svg>
    </section>
  );
}

function Card({ icon, kicker, title, body }) {
  return (
    <Reveal>
      <article className="surface p-8 sm:p-10 h-full corner-bracket tl tr bl br">
        <div className="mb-8" style={{ color: 'var(--gold-light)' }}>{icon}</div>
        <div className="mono text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: 'var(--gold-light)' }}>{kicker}</div>
        <h3 className="display text-3xl sm:text-4xl mb-5">{title}</h3>
        <p className="mono text-sm leading-[1.75] opacity-80">{body}</p>
      </article>
    </Reveal>
  );
}

function RouteIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="10" cy="38" r="4" />
      <circle cx="38" cy="10" r="4" />
      <path d="M10 34 C 10 22, 30 26, 30 14" strokeDasharray="3 3" />
      <path d="M30 14 L 34 10 M 30 14 L 34 14" />
    </svg>
  );
}

function ShipIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M24 6 L 24 30" />
      <path d="M14 30 L 34 30 L 30 38 L 18 38 Z" />
      <path d="M24 10 L 32 16 L 24 16" />
      <path d="M24 10 L 16 16 L 24 16" />
    </svg>
  );
}
