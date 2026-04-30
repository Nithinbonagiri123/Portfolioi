import TiltCard from './TiltCard';

export default function Stats() {
  return (
    <section className="px-4 sm:px-12 py-12 sm:py-16">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <TiltCard className="brutal-light p-8" style={{ background: 'var(--neon-orange)', color: 'var(--ink)' }}>
          <div className="display stat-big text-7xl leading-none">3+</div>
          <div className="mono text-sm font-bold mt-3">YEARS SHIPPING CODE</div>
        </TiltCard>
        <TiltCard className="brutal-light p-8" style={{ background: 'var(--neon-yellow)', color: 'var(--ink)' }}>
          <div className="display stat-big text-7xl leading-none">30–40</div>
          <div className="mono text-sm font-bold mt-3">DAILY USERS @ ABBEY BLUE</div>
        </TiltCard>
        <TiltCard className="brutal-light p-8" style={{ background: 'var(--neon-teal)', color: 'var(--ink)' }}>
          <div className="display stat-big text-7xl leading-none">8–9</div>
          <div className="mono text-sm font-bold mt-3">FREELANCE SMB CLIENTS</div>
        </TiltCard>
      </div>
    </section>
  );
}
