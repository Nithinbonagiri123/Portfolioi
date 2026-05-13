export default function Footer() {
  return (
    <footer className="px-6 sm:px-12 py-10 border-t" style={{ borderColor: 'var(--line)' }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mono text-[10px] tracking-[0.3em] uppercase" style={{ color: 'var(--silver)' }}>
        <div>© 2026 Nithin Bonagiri · Built with React + Framer · Dublin · 53.34°N</div>
        <div style={{ color: 'var(--gold-light)' }}>★ Click the ✦ in the hero ★</div>
      </div>
    </footer>
  );
}
