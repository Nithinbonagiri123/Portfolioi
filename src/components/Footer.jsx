export default function Footer() {
  return (
    <footer className="px-4 sm:px-12 py-10 border-t-2" style={{ borderColor: 'var(--paper)' }}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="mono text-xs">© 2026 NITHIN BONAGIRI · BUILT WITH REACT + FRAMER</div>
        <div className="mono text-xs" style={{ color: 'var(--neon-yellow)' }}>
          ★ PSST — TRY CLICKING THE STAR IN THE HERO ★
        </div>
      </div>
    </footer>
  );
}
